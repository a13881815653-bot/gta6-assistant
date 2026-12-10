(function () {
  'use strict';

  const storageKey = 'hb_vehicle_ranking_scroll_v1';
  let active = null;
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
    node.addEventListener('click', action);
    return node;
  }

  function storePosition() {
    if (!active) return;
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

  function open(vehicles, scoreFor, navigateToDetail) {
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
    header.append(back, title);
    const summary = element('div', 'hb-rank-summary',
      '共 ' + ranked.length + ' 辆 · 已评分 ' + scoredCount + ' 辆 · 综合评分降序');
    const columns = element('div', 'hb-rank-columns');
    columns.append(element('span', '', '排名'), element('span', '', '载具'), element('span', '', '评分'));
    const list = element('div', 'hb-rank-list');
    list.setAttribute('role', 'list');
    list.setAttribute('aria-label', '全部载具评分');
    const fragment = document.createDocumentFragment();
    let rank = 0;
    let lastScore = null;
    ranked.forEach((row, index) => {
      if (index === scoredCount && scoredCount !== ranked.length) {
        fragment.appendChild(element('div', 'hb-rank-unrated',
          '暂无综合评分 · ' + (ranked.length - scoredCount) + ' 辆'));
      }
      if (row.score !== null && row.score !== lastScore) rank = index + 1;
      lastScore = row.score;
      const rowButton = button('hb-rank-row', null, () => {
        close(false);
        navigateToDetail(row.item.id);
      });
      rowButton.setAttribute('data-vehicle-id', row.item.id);
      rowButton.setAttribute('data-score', row.score === null ? '' : String(row.score));
      const number = element('span', 'hb-rank-number',
        row.score === null ? '—' : String(rank));
      if (rank <= 3 && row.score !== null) number.classList.add('hb-rank-leading');
      const description = element('span', 'hb-rank-description');
      description.append(
        element('span', 'hb-rank-name', row.item.name),
        element('span', 'hb-rank-meta', [row.item.nameEn, row.item.type].filter(Boolean).join(' · '))
      );
      const score = element('span', 'hb-rank-score', row.score === null ? '—' : row.score.toFixed(1));
      rowButton.append(number, description, score);
      const item = element('div', 'hb-rank-list-item');
      item.setAttribute('role', 'listitem');
      item.appendChild(rowButton);
      fragment.appendChild(item);
    });
    list.appendChild(fragment);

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
    panel.append(header, summary, columns, list, actions);
    root.appendChild(panel);
    document.body.appendChild(root);
    active = {root, list, previousFocus, saveTimer: null};
    list.scrollTop = savedScroll;
    list.addEventListener('scroll', () => {
      if (!active || active.list !== list) return;
      clearTimeout(active.saveTimer);
      active.saveTimer = setTimeout(storePosition, 120);
    }, {passive: true});
    document.addEventListener('keydown', handleKey);
    back.focus({preventScroll: true});
  }

  window.addEventListener('pagehide', storePosition);
  window.addEventListener('hashchange', () => close(false));
  window.__hbVehicleRanking = {open, close};
})();
