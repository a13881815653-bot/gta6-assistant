(function () {
  'use strict';

  const storageKey = 'hb_vehicle_ranking_scroll_v1';
  let active = null;
  let returnContext = null;
  let resumeTimer = null;
  let savedScroll = 0;
  try {
    savedScroll = Math.max(0, Number(localStorage.getItem(storageKey)) || 0);
  } catch (_) {}

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function button(className, text, action) {
    const node = element('button', className, text);
    node.type = 'button';
    node.addEventListener('click', event => {
      event.stopPropagation();
      active?.playSound();
      action(event);
    });
    return node;
  }

  function storePosition() {
    if (!active || active.query) return;
    savedScroll = active.list.scrollTop;
    try {
      localStorage.setItem(storageKey, String(savedScroll));
    } catch (_) {}
  }

  function close(restoreFocus = true) {
    if (!active) return;
    const panel = active;
    storePosition();
    clearTimeout(panel.saveTimer);
    panel.photoObserver?.disconnect();
    active = null;
    panel.root.remove();
    document.removeEventListener('keydown', handleKey);
    if (restoreFocus && panel.previousFocus instanceof HTMLElement) {
      panel.previousFocus.focus({preventScroll: true});
    }
  }

  function handleKey(event) {
    if (!active) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      active.playSound();
      close();
    } else if (event.key === 'Tab') {
      const buttons = active.root.querySelectorAll('button');
      const first = buttons[0];
      const last = buttons[buttons.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  }

  function photoPath(source) {
    const artwork = /^art:(\d+):(.+)$/.exec(source || '');
    return artwork
      ? '/photo-packs/p' + artwork[1].padStart(2, '0') + '/' + artwork[2] + '.webp'
      : source;
  }

  async function loadPhoto(image) {
    if (!image.isConnected || image.dataset.loaded) return;
    image.dataset.loaded = 'true';
    const path = photoPath(image.dataset.source);
    if (!path) return;
    try {
      const source = typeof window.resolveGuidePhoto === 'function'
        ? await window.resolveGuidePhoto(path)
        : path;
      if (!source) throw new Error("Image unavailable");
      if (image.isConnected) image.src = source;
    } catch (_) {
      image.closest('.hb-rank-photo')?.classList.add('hb-rank-photo-missing');
    }
  }

  function observePhotos(list) {
    const images = list.querySelectorAll('.hb-rank-photo img[data-source]');
    if (typeof IntersectionObserver !== 'function') {
      images.forEach(loadPhoto);
      return null;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        loadPhoto(entry.target);
      });
    }, {root: list, rootMargin: '180px 0px'});
    images.forEach(image => observer.observe(image));
    return observer;
  }

  function resume() {
    clearTimeout(resumeTimer);
    if (!returnContext || location.hash !== returnContext.catalogHash) return;
    // Let the native catalog page become visible before restoring the dialog.
    resumeTimer = setTimeout(() => {
      if (!returnContext || location.hash !== returnContext.catalogHash || active) return;
      const context = returnContext;
      returnContext = null;
      open(...context.args);
    }, 80);
  }

  function canReturn() {
    const query = location.hash.split('?')[1] || '';
    return !!returnContext && new URLSearchParams(query).get('fromRanking') === '1';
  }

  function returnToRanking() {
    if (!canReturn()) return;
    returnContext.playSound();
    returnContext.navigateBack();
  }

  function normalizeSearch(value) {
    return String(value || '').normalize('NFKC').toLowerCase();
  }

  function open(vehicles, scoreFor, navigateToDetail, navigateBack, playSound, restored = {}) {
    if (active) return;
    const ranked = vehicles.map((item, order) => {
      const result = scoreFor(item);
      return {item, order, score: Number.isFinite(result?.number) ? result.number : null};
    }).sort((a, b) => (b.score ?? -Infinity) - (a.score ?? -Infinity) || a.order - b.order);

    const scoredCount = ranked.filter(row => row.score !== null).length;
    const previousFocus = document.activeElement;
    const root = element('section', 'hb-vehicle-ranking');
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-labelledby', 'hb-rank-title');
    const page = Array.from(document.querySelectorAll('.hb-page-theme')).at(-1);
    if (page) {
      const theme = getComputedStyle(page);
      for (const name of ['--game-page-fill', '--game-background', '--page-heading',
        '--game-primary', '--game-secondary', '--game-line', '--game-surface',
        '--game-text-accent', '--body-font', '--accent-font']) {
        const value = theme.getPropertyValue(name).trim();
        if (value) root.style.setProperty(name, value);
      }
    }

    const panel = element('div', 'hb-rank-panel');
    const header = element('header', 'hb-rank-header');
    const back = button('hb-rank-back', '‹', () => close());
    back.setAttribute('aria-label', '返回载具图鉴');
    const title = element('h1', 'hb-rank-title', '载具评分排行榜');
    title.id = 'hb-rank-title';
    const searchToggle = button('hb-rank-search-toggle', '搜索', () => {
      const opening = searchBar.hidden;
      searchBar.hidden = !opening;
      searchToggle.setAttribute('aria-expanded', String(opening));
      if (opening) searchInput.focus({preventScroll: true});
      else {
        searchInput.value = '';
        applySearch();
        searchToggle.focus({preventScroll: true});
      }
    });
    searchToggle.setAttribute('aria-label', '搜索载具');
    searchToggle.setAttribute('aria-expanded', 'false');
    header.append(back, title, searchToggle);
    const searchBar = element('div', 'hb-rank-search-bar');
    searchBar.hidden = true;
    const searchInput = element('input', 'hb-rank-search-input');
    searchInput.type = 'search';
    searchInput.placeholder = '搜索中英文名称、车型';
    searchInput.setAttribute('aria-label', '搜索中英文名称、车型');
    searchInput.addEventListener('click', event => {
      event.stopPropagation();
      playSound();
    });
    const clearSearch = button('hb-rank-search-clear', '清除', () => {
      searchInput.value = '';
      applySearch();
      searchInput.focus({preventScroll: true});
    });
    searchBar.append(searchInput, clearSearch);
    const baseSummary = '共 ' + ranked.length + ' 辆 · 已评分 ' + scoredCount + ' 辆 · 综合评分降序';
    const summary = element('div', 'hb-rank-summary', baseSummary);
    summary.setAttribute('aria-live', 'polite');
    const columns = element('div', 'hb-rank-columns');
    columns.append(element('span', '', '排名'), element('span', '', '载具'), element('span', '', '评分'));
    const list = element('div', 'hb-rank-list');
    list.setAttribute('role', 'list');
    list.setAttribute('aria-label', '全部载具评分');
    const fragment = document.createDocumentFragment();
    const searchableRows = [];
    const unratedHeading = element('div', 'hb-rank-unrated',
      '暂无综合评分 · ' + (ranked.length - scoredCount) + ' 辆');
    let rank = 0;
    let lastScore = null;
    ranked.forEach((row, index) => {
      if (index === scoredCount && scoredCount !== ranked.length) {
        fragment.appendChild(unratedHeading);
      }
      if (row.score !== null && row.score !== lastScore) rank = index + 1;
      lastScore = row.score;
      const rowButton = button('hb-rank-row', null, () => {
        returnContext = {
          args: [vehicles, scoreFor, navigateToDetail, navigateBack, playSound, {
            query: searchInput.value,
            searchOpen: !searchBar.hidden,
            scrollTop: list.scrollTop
          }],
          catalogHash: location.hash,
          navigateBack,
          playSound
        };
        close(false);
        navigateToDetail(row.item.id, resume);
      });
      rowButton.setAttribute('data-vehicle-id', row.item.id);
      rowButton.setAttribute('data-score', row.score === null ? '' : String(row.score));
      const number = element('span', 'hb-rank-number',
        row.score === null ? '—' : String(rank));
      if (rank <= 3 && row.score !== null) number.classList.add('hb-rank-leading');
      const photo = element('span', 'hb-rank-photo');
      const image = element('img', 'hb-rank-image');
      image.alt = '';
      image.loading = 'lazy';
      image.decoding = 'async';
      if (row.item.image) image.dataset.source = row.item.image;
      else photo.classList.add('hb-rank-photo-missing');
      image.addEventListener('error', () => photo.classList.add('hb-rank-photo-missing'));
      photo.append(image, element('span', 'hb-rank-photo-placeholder', '暂无图片'));
      const description = element('span', 'hb-rank-description');
      description.append(
        element('span', 'hb-rank-name', row.item.name),
        element('span', 'hb-rank-meta', [row.item.nameEn, row.item.type].filter(Boolean).join(' · '))
      );
      const score = element('span', 'hb-rank-score', row.score === null ? '—' : row.score.toFixed(1));
      rowButton.append(number, photo, description, score);
      const item = element('div', 'hb-rank-list-item');
      item.setAttribute('role', 'listitem');
      item.appendChild(rowButton);
      const terms = [row.item.name, row.item.nameEn, row.item.type,
        ...(row.item.aliases || [])].filter(Boolean).join(' ');
      searchableRows.push({element: item, text: normalizeSearch(terms), scored: row.score !== null});
      fragment.appendChild(item);
    });
    const empty = element('div', 'hb-rank-empty', '没有找到匹配的载具');
    empty.hidden = true;
    fragment.appendChild(empty);
    list.appendChild(fragment);

    function applySearch(restoreScroll) {
      const query = normalizeSearch(searchInput.value).trim();
      const previousQuery = active.query;
      if (!previousQuery && query && restoreScroll === undefined) storePosition();
      const terms = query.split(/\s+/).filter(Boolean);
      let matches = 0;
      let unrated = 0;
      for (const row of searchableRows) {
        const matched = terms.every(term => row.text.includes(term));
        row.element.hidden = !matched;
        if (matched) {
          matches++;
          if (!row.scored) unrated++;
        }
      }
      active.query = query;
      unratedHeading.hidden = unrated === 0;
      unratedHeading.textContent = '暂无综合评分 · ' + unrated + ' 辆';
      empty.hidden = matches !== 0;
      summary.textContent = query ? '找到 ' + matches + ' / ' + ranked.length + ' 辆 · 保留总榜排名' : baseSummary;
      if (restoreScroll !== undefined) list.scrollTop = restoreScroll;
      else if (query) list.scrollTop = 0;
      else if (previousQuery) list.scrollTop = savedScroll;
    }
    searchInput.addEventListener('input', () => applySearch());

    const actions = element('footer', 'hb-rank-actions');
    const top = button('hb-rank-jump', '↑ 回到顶部', () => {
      list.scrollTop = 0;
      storePosition();
    });
    const bottom = button('hb-rank-jump', '↓ 直达底部', () => {
      list.scrollTop = list.scrollHeight;
      storePosition();
    });
    actions.append(top, bottom);
    panel.append(header, searchBar, summary, columns, list, actions);
    root.appendChild(panel);
    document.body.appendChild(root);
    active = {root, list, previousFocus, query: '', playSound, saveTimer: null, photoObserver: null};
    if (restored.searchOpen) {
      searchBar.hidden = false;
      searchToggle.setAttribute('aria-expanded', 'true');
    }
    searchInput.value = restored.query || '';
    applySearch(restored.scrollTop ?? savedScroll);
    active.photoObserver = observePhotos(list);
    list.addEventListener('scroll', () => {
      if (!active || active.list !== list) return;
      clearTimeout(active.saveTimer);
      active.saveTimer = setTimeout(storePosition, 120);
    }, {passive: true});
    document.addEventListener('keydown', handleKey);
    back.focus({preventScroll: true});
  }

  window.addEventListener('pagehide', storePosition);
  window.addEventListener('hashchange', () => {
    close(false);
    if (location.hash.startsWith('#/pages/home/home')) {
      returnContext = null;
      clearTimeout(resumeTimer);
    } else {
      resume();
    }
  });
  window.__hbVehicleRanking = {
    open,
    close,
    canReturn,
    returnToRanking,
    resume
  };
})();
