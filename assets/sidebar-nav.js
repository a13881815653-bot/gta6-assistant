(function(){
  'use strict';
  const key='hb-side-nav-collapsed:v1', root=document.documentElement;
  let collapsed=true;

  root.classList.toggle('hb-rail-collapsed',collapsed);
  function init(){
    if(document.getElementById('hb-rail-toggle'))return;
    const button=document.createElement('button');
    button.id='hb-rail-toggle';button.type='button';
    button.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.3" y="4" width="17.4" height="16" rx="2"/><path d="M8.5 4v16"/><path class="hb-rail-arrow" d="m15.5 9-3 3 3 3"/></svg>';
    const arrow=button.querySelector('.hb-rail-arrow');
    function sync(){
      root.classList.toggle('hb-rail-collapsed',collapsed);
      button.setAttribute('aria-expanded',String(!collapsed));
      const label=collapsed?'展开侧边导航':'收起侧边导航';
      button.setAttribute('aria-label',label);button.title=label;
      arrow.setAttribute('d',collapsed?'m12.5 9 3 3-3 3':'m15.5 9-3 3 3 3');
    }
    button.addEventListener('click',()=>{
      collapsed=!collapsed;sync();


    });
    const rail=document.createElement('nav');rail.id='hb-native-rail';rail.setAttribute('aria-label','主导航');
    const items=[['首页','首页','pages/home/home','⌂'],['载具','载具图鉴','pages/catalog/catalog?section=vehicles','▰'],['武器','武器图鉴','pages/catalog/catalog?section=weapons','◎'],['地图','地图','pages/atlas/atlas','⌖'],['更多','更多','','•••']];
    const list=document.createElement('div');list.className='hb-native-tabs';
    items.forEach(([label,aria,path,symbol],i)=>{
      const tab=document.createElement('button');tab.type='button';tab.dataset.route=path;tab.setAttribute('aria-label',aria);
      const icon=document.createElement('span');icon.textContent=symbol;const text=document.createElement('span');text.textContent=label;tab.append(icon,text);
      tab.onclick=()=>{
        const docks=[...document.querySelectorAll('.hb-floating-dock .dock')].filter(x=>x.getBoundingClientRect().width>0);
        const dock=docks[docks.length-1];const target=dock?.querySelector(i===4?'.more-trigger': '[data-path="'+path+'"]');
        if(path){location.hash='/'+path;}else{try{const pages=getCurrentPages(),page=pages[pages.length-1],component=page.selectComponent?.('#local-dock')||page.getTabBar?.();if(component?.toggleMore)component.toggleMore();else target?.dispatchEvent(new CustomEvent('tap',{bubbles:true,composed:true}));}catch(_){target?.click();}}
        if(i!==4){collapsed=true;sync();}
        setTimeout(update,100);
      };list.appendChild(tab);
    });
    function update(){
      const headers=[...document.querySelectorAll('.app-nav')].filter(x=>x.getBoundingClientRect().height>0&&x.getBoundingClientRect().bottom>0&&getComputedStyle(x).visibility!=='hidden');
      const header=headers[headers.length-1];
      const atlas=[...document.querySelectorAll('.atlas-viewport')].filter(x=>x.getBoundingClientRect().width>0).pop();
      const bottom=atlas?atlas.getBoundingClientRect().top:header?header.getBoundingClientRect().bottom:76;
      root.style.setProperty('--hb-nav-bottom',Math.max(0,bottom)+'px');
      const docks=[...document.querySelectorAll('.hb-floating-dock .dock')].filter(x=>x.getBoundingClientRect().width>0);
      const dock=docks[docks.length-1];
      list.querySelectorAll('button').forEach((tab,i)=>{
        const original=dock?.querySelector(i===4?'.more-trigger':'[data-path="'+tab.dataset.route+'"]');
        tab.classList.toggle('current',!!original?.classList.contains('current')||(!original&&!!tab.dataset.route&&location.hash.includes(tab.dataset.route)));
        const src=original?.querySelector('tiga-image')?.getAttribute('src');
        if(src&&!tab.querySelector('img')){const img=document.createElement('img');img.src=src;img.alt='';tab.firstChild.replaceWith(img);}
      });
    }
    document.addEventListener('pointerdown',event=>{if(!collapsed&&!rail.contains(event.target)){collapsed=true;sync()}},true);
    rail.append(button,list);document.body.appendChild(rail);root.classList.add('hb-native-rail-ready');sync();update();
    window.addEventListener('hashchange',()=>setTimeout(update,200));
    setInterval(()=>{if(!rail.isConnected)document.body.appendChild(rail);update()},500);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
