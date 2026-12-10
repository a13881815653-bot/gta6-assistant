(function(){
  'use strict';
  const key='hb-side-nav-collapsed:v1', root=document.documentElement;
  let collapsed=false;
  try{collapsed=localStorage.getItem(key)==='1'}catch(_){}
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
      try{localStorage.setItem(key,collapsed?'1':'0')}catch(_){}
      // Recalculate map viewport dimensions after the rail changes.
      requestAnimationFrame(()=>{
        window.dispatchEvent(new Event('resize'));
        // Runtime selector queries are asynchronous; wait for the new layout.
        [100,350,700].forEach(delay=>setTimeout(()=>{
          try{const pages=window.getCurrentPages?.(),page=pages?.[pages.length-1];
            if(page&&typeof page.measure==='function'&&String(page.route||'').includes('atlas/'))page.measure();
          }catch(_){}
        },delay));
      });
    });
    document.body.appendChild(button);sync();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
