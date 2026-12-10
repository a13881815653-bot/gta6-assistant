"use strict";(window.mor_modules=window.mor_modules||[]).push([[399],{tM2Y:function(k,f,r){r.r(f),r.d(f,{$templates:function(){return oe},defaultRender:function(){return se},isComplexComponents:function(){return ce}});var e=r("mXGw"),a=r("20uZ"),E=r("oCiq"),C=r("RAy4"),Z=r("KbjF"),P=r("hmPl"),J=r("2pVW"),B=r("HRO2"),w=r("aMrw"),M=r("P2AI"),V=r("eMCs"),O=r.n(V),L=r("vRpg"),G=r.n(L),U=r("rRSO"),W=r.n(U),Y=r("v1RS"),u=r.n(Y),p=r("Me5i"),S=r.n(p),ie=r("54ue"),ne=r.n(ie),A=r("g9YK"),x={};x.styleTagTransform=ne(),x.setAttributes=u(),x.insert=W().bind(null,"head"),x.domAPI=G(),x.insertStyleElement=S();var Ae=O()(A.Z,x),De=A.Z&&A.Z.locals?A.Z.locals:void 0,oe={},K=a.Z.createTemplateManager(),Fe=a.Z.axmlApi(K);K.addAll(r("O/0o").w4);function se(t){var le=t.navStyle,ge=t.backgroundColor,de=t.backgroundFill,pe=t.lightBackground,he=t.fontStyle,c=t.releaseNotes,X=t.timelinePreview,N=t.backgroundStops,me=t.homeTab,l=t.$id,D=t.entryDetailId,ae=t.navBack,H=t.navHome,Q=t.alwaysShowBack,q=t.sheetOpen,$=t.filterOpen,fe=t.catalogPinned,_=t.onlySaved,te=t.title,g=t.filterGroups,ue=t.searchOpen,ve=t.sortOpen,z=t.expanded,je=t.group,Re=t.section,Te=t.entry,i=t.index,Ie=t.item,Je=t.detail,F=t.catalogStatus,be=t.loaded,m=t.listPhase,ye=t.hint,ee=t.query,we=t.autoFocus,re=t.shop,j=t.characterRole,v=t.sectionId,b=t.filterCount,xe=t.total,ke=t.gridOpened,R=t.activeFilterGroup,T=t.selectedFilters,Me=t.option,I=t.cards,Ee=t.acquiredById,Ze=t.picking,Se=t.ripple,ze=t.isGarage,Ce=t.sortPicked,Pe=t.sorts,Be=t.sortIndex,Oe=t.showAppendDots;return e.createElement("tiga-page",null,e.createElement("tiga-view",{class:"hb-page-theme",style:a.Z.createStyle(le+"--game-background:"+ge+";--game-page-fill:"+de+";"+(pe?"--page-heading:#13131b;--nav-icon-invert:0;--game-surface:rgba(45,47,68,.92);":"")+he+(c&&!X?"overflow:hidden;":""))}),X?!1:e.createElement("tiga-view",{class:"app-nav-space"+(" 11c35508b36047369d94504196d7474a"+(typeof i!="undefined"?i:"")+(" comp-id-"+l))},e.createElement("tiga-view",{class:"app-nav "+((N==null?void 0:N.length)>1?"gradient-nav":""),"aria-role":"navigation"},e.createElement("tiga-view",{class:"app-nav-row"},me?e.createElement("tiga-button",{class:"app-nav-back"+(" 2beb41ee814a4bb7963983da0477725e"+(typeof i!="undefined"?i:"")+(" comp-id-"+l)),"hover-class":"nav-pressed","aria-label":"\u8BBE\u7F6E"},e.createElement("tiga-image",{src:"./icons/gear.svg",mode:"aspectFit"}),a.Z.registEvents([{name:"tap",event:"openSettings",catch:!1}],t,"2beb41ee814a4bb7963983da0477725e"+(typeof i!="undefined"?i:""))):D||ae||H||Q||q||$?e.createElement("tiga-button",{class:"app-nav-back"+(" 00adf2ae402c47878e179ac9b7fdd88a"+(typeof i!="undefined"?i:"")+(" comp-id-"+l)),"hover-class":"nav-pressed","aria-label":a.Z.toJsonString(D?"\u8FD4\u56DE":(H||Q)&&!ae&&!q&&!$?"\u8FD4\u56DE\u9996\u9875":"\u8FD4\u56DE",!1)},H&&!D&&!Q&&!q&&!$?e.createElement("tiga-image",{src:"./icons/tab-home.png",mode:"aspectFit"}):e.createElement("tiga-view",{class:"app-nav-chevron"}),a.Z.registEvents([{name:"tap",event:D?"backToEntry":"navReturn",catch:!1}],t,"00adf2ae402c47878e179ac9b7fdd88a"+(typeof i!="undefined"?i:""))):!1,e.createElement("tiga-text",{class:"app-nav-title"},a.Z.getString(fe?_?"\u6211\u7684\u8F66\u5E93":te:"GTA6\u638C\u4E0A\u52A9\u624B")))),a.Z.registEvents([{name:"capture:touchstart",event:g&&(ue||ve||z)?"dismissCatalogTools":"",catch:!1}],t,"11c35508b36047369d94504196d7474a"+(typeof i!="undefined"?i:""))),c&&!X?e.createElement("tiga-view",{class:"release-layer"},e.createElement("tiga-view",{class:"release-dialog","aria-role":"dialog","aria-label":a.Z.toJsonString("V"+(c==null?void 0:c.edition)+" \u7248\u672C\u66F4\u65B0\u516C\u544A",!1)},e.createElement("tiga-text",{class:"release-title"},"V"+a.Z.getString(c==null?void 0:c.edition)+" \u7248\u672C\u66F4\u65B0\u516C\u544A"),e.createElement("tiga-scroll-view",{"scroll-y":!0,class:"release-body"},c!=null&&c.intro?e.createElement("tiga-view",{class:"release-entry release-intro"},a.Z.getString(c==null?void 0:c.intro)):!1,a.Z.getForValue(c==null?void 0:c.groups).map(function(o,h){return e.createElement("tiga-view",{class:"release-group",key:a.Z.toJsonString(o==null?void 0:o.title,!1)},e.createElement("tiga-text",{class:"release-heading"},a.Z.getString(o==null?void 0:o.title)),o!=null&&o.sections?e.createElement(a.Z.Block,null,a.Z.getForValue(o==null?void 0:o.sections).map(function(n,d){return e.createElement("tiga-view",{class:"release-section",key:a.Z.toJsonString(n==null?void 0:n.title,!1)},e.createElement("tiga-text",{class:"release-topic"},a.Z.getString(n==null?void 0:n.title)),a.Z.getForValue(n==null?void 0:n.entries).map(function(s,y){return e.createElement("tiga-view",{class:"release-entry",key:a.Z.toJsonString(s,!1)},a.Z.getString(s))}))})):e.createElement(a.Z.Block,null,a.Z.getForValue(o==null?void 0:o.items).map(function(n,d){return e.createElement("tiga-view",{class:"release-entry",key:a.Z.toJsonString(d,!1)},e.createElement("tiga-text",{class:"release-topic"},a.Z.getString(n==null?void 0:n[0])),a.Z.getString(n==null?void 0:n[1]),a.Z.getForValue(n==null?void 0:n[2]).map(function(s,y){return e.createElement("tiga-view",{class:"release-entry",key:a.Z.toJsonString(y,!1)},"\xB7",e.createElement("tiga-text",{class:"release-topic"},a.Z.getString(s==null?void 0:s[0])),a.Z.getString(s==null?void 0:s[1]))}))})))})),e.createElement("tiga-button",{class:"btn release-close"+(" 199faaa604c94e109441b0839ed16b11"+(typeof i!="undefined"?i:"")+(" comp-id-"+l))},"\u6211\u77E5\u9053\u4E86",a.Z.registEvents([{name:"tap",event:"closeReleaseNotes",catch:!1}],t,"199faaa604c94e109441b0839ed16b11"+(typeof i!="undefined"?i:""))))):!1,F==="failed"?e.createElement(a.Z.Block,null,F?e.createElement("tiga-view",{class:"page"},F==="loading"?e.createElement("tiga-text",{class:"sub"},"\u6B63\u5728\u52A0\u8F7D\u56FE\u9274\u6570\u636E\u2026"):e.createElement("tiga-button",{class:"btn"+(" a33d2aae68914388808419d7a48bdee1"+(typeof i!="undefined"?i:"")+(" comp-id-"+l))},"\u52A0\u8F7D\u5931\u8D25\uFF0C\u70B9\u6B64\u91CD\u8BD5",a.Z.registEvents([{name:"tap",event:"retryCatalog",catch:!1}],t,"a33d2aae68914388808419d7a48bdee1"+(typeof i!="undefined"?i:"")))):!1):!1,F!=="failed"?e.createElement(a.Z.Block,null,e.createElement("tiga-view",{class:"dock-page"+(" ef935ee4e88142c89c52acee7a4c4811"+(typeof i!="undefined"?i:"")+(" comp-id-"+l))},be!==null||m==="loading"?e.createElement("tiga-view",{"aria-hidden":a.Z.toJsonString(m==="loading",!1),class:"page list-"+m},e.createElement("tiga-view",{class:"search intro-unit"},e.createElement("tiga-view",{class:"glass","aria-hidden":"true"}),e.createElement("tiga-input",{placeholder:a.Z.toJsonString(_?"\u641C\u7D22\u6211\u7684\u8F66\u5E93":ye,!1),"placeholder-class":"search-placeholder","aria-label":a.Z.toJsonString("\u641C\u7D22"+(_?"\u6211\u7684\u8F66\u5E93":te),!1),value:a.Z.toJsonString(ee,!1),focus:a.Z.toJsonString(we,!1),"confirm-type":"search",class:" 4181a3a07f4344b1871b30ff6e6c969e"+(typeof i!="undefined"?i:"")+(" comp-id-"+l)},a.Z.registEvents([{name:"input",event:"input",catch:!1}],t,"4181a3a07f4344b1871b30ff6e6c969e"+(typeof i!="undefined"?i:""))),ee?e.createElement("tiga-button",{class:"clear"+(" e6c3e9ad64be403e994573ab118a5f8c"+(typeof i!="undefined"?i:"")+(" comp-id-"+l)),"aria-label":"\u6E05\u7A7A\u641C\u7D22"},"\xD7",a.Z.registEvents([{name:"tap",event:"clearQuery",catch:!1}],t,"e6c3e9ad64be403e994573ab118a5f8c"+(typeof i!="undefined"?i:""))):!1,m!=="ready"?e.createElement("tiga-view",{class:"intro-mask","aria-hidden":"true"}):!1),e.createElement("tiga-view",{class:"filter-anchor"},e.createElement("tiga-view",{class:"between section-title intro-unit"},e.createElement("tiga-text",{class:"h2"},a.Z.getString(re||"\u641C\u7D22\u7ED3\u679C")),e.createElement("tiga-view",{class:"catalog-actions"},re?e.createElement(a.Z.Block,null,j?e.createElement("tiga-button",{class:"ownership-toggle role-toggle ownership-"+(j==="\u9732\u897F\u5A05"?2:0)+(" 406d9f440ba34cf4abb7e088a7f0773d"+(typeof i!="undefined"?i:"")+(" comp-id-"+l)),"hover-class":"none","aria-label":a.Z.toJsonString("\u5F53\u524D\u89D2\u8272\u4E3A"+j+"\uFF0C\u70B9\u51FB\u5207\u6362\u89D2\u8272",!1)},e.createElement("tiga-view",{class:"ownership-track equipment-track intro-unit"},e.createElement("tiga-text",null,a.Z.getString(j)),e.createElement("tiga-view",{class:"ownership-thumb"}),m!=="ready"?e.createElement("tiga-view",{class:"intro-mask","aria-hidden":"true"}):!1),a.Z.registEvents([{name:"tap",event:"toggleCharacterRole",catch:!1}],t,"406d9f440ba34cf4abb7e088a7f0773d"+(typeof i!="undefined"?i:""))):!1):!1,v?!1:e.createElement(a.Z.Block,null,e.createElement("tiga-button",{class:"intro-unit catalog-filter-trigger "+(b?"active":"")+(" 46a331fe42344b3781fc2a7a6fac8ce4"+(typeof i!="undefined"?i:"")+(" comp-id-"+l)),"mark:catalogtool":"filter","hover-class":"none","aria-expanded":a.Z.toJsonString(z,!1),"aria-label":a.Z.toJsonString((z?"\u6536\u8D77\u7B5B\u9009":"\u5C55\u5F00\u7B5B\u9009")+(b?"\uFF0C\u5DF2\u9009"+b+"\u9879":""),!1)},e.createElement("tiga-image",{src:"./icons/settings.svg",mode:"aspectFit","aria-hidden":"true"}),b?e.createElement("tiga-text",{class:"filter-count"},a.Z.getString(b)):!1,m!=="ready"?e.createElement("tiga-view",{class:"intro-mask","aria-hidden":"true"}):!1,a.Z.registEvents([{name:"tap",event:"toggle",catch:!1}],t,"46a331fe42344b3781fc2a7a6fac8ce4"+(typeof i!="undefined"?i:"")))),e.createElement("tiga-text",{class:"sub"},a.Z.getString(xe)+" \u6761")),m!=="ready"?e.createElement("tiga-view",{class:"intro-mask","aria-hidden":"true"}):!1),!v&&z?e.createElement("tiga-view",{class:"filter-stage expanded","mark:catalogtool":"filter"},e.createElement("tiga-view",{class:"filter-grid","aria-hidden":a.Z.toJsonString(!z,!1)},ke?e.createElement("tiga-view",{class:"filter-columns "+(v==="cheats"?"cheat-filters":"")},v!=="cheats"&&(g==null?void 0:g.length)>1?e.createElement("tiga-view",{class:"filter-sections"},a.Z.getForValue(g).map(function(o,h){return e.createElement("tiga-button",{class:"filter-section "+(R===h?"active":"")+(" 1aa64ffe7d25497fb7377b31ec7ec55e"+(typeof h!="undefined"?h:"")+(" comp-id-"+l)),"data-index":a.Z.toJsonString(h,!0),"aria-pressed":a.Z.toJsonString(R===h,!1),key:a.Z.toJsonString(o==null?void 0:o.id,!1)},a.Z.getString(o==null?void 0:o.title),a.Z.registEvents([{name:"tap",event:"switchFilterGroup",catch:!1}],t,"1aa64ffe7d25497fb7377b31ec7ec55e"+(typeof h!="undefined"?h:"")))})):!1,a.Z.getForValue([R]).map(function(o,h){return e.createElement("tiga-view",{class:"filter-options",key:a.Z.toJsonString(o,!1)},a.Z.getForValue(g).map(function(n,d){return(g==null?void 0:g.length)===1||v==="cheats"||R===d?e.createElement("tiga-view",{class:"filter-option-group",key:a.Z.toJsonString(n==null?void 0:n.id,!1)},(g==null?void 0:g.length)>1?e.createElement("tiga-view",{class:"between filter-group-heading"},e.createElement("tiga-text",null,a.Z.getString(n==null?void 0:n.title)),b&&(v!=="cheats"||d===0)?e.createElement("tiga-button",{class:"link"+(" 128f8a898c784beaa7949e3973601398"+(typeof d!="undefined"?d:"")+(" comp-id-"+l)),"data-id":"all"},"\u6E05\u9664\u7B5B\u9009",a.Z.registEvents([{name:"tap",event:"filter",catch:!1}],t,"128f8a898c784beaa7949e3973601398"+(typeof d!="undefined"?d:""))):!1):!1,e.createElement("tiga-view",{class:"filter-cells"},a.Z.getForValue(n==null?void 0:n.options).map(function(s,y){return e.createElement("tiga-button",{class:"chip "+(T!=null&&T[s==null?void 0:s.id]?"active":"")+(" 013fe7c26f2544a9adca543fcced2ca2"+(typeof y!="undefined"?y:"")+(" comp-id-"+l)),"data-id":a.Z.toJsonString(s==null?void 0:s.id,!0),"aria-pressed":a.Z.toJsonString(!!T[s.id],!1),key:a.Z.toJsonString(s==null?void 0:s.id,!1)},a.Z.getString(s==null?void 0:s.label),a.Z.registEvents([{name:"tap",event:"filter",catch:!1}],t,"013fe7c26f2544a9adca543fcced2ca2"+(typeof y!="undefined"?y:"")))}),(g==null?void 0:g.length)===1&&b?e.createElement("tiga-button",{class:"chip"+(" a764f11f48374a32bfe57216e5be0835"+(typeof d!="undefined"?d:"")+(" comp-id-"+l)),"data-id":"all"},"\u6E05\u9664\u7B5B\u9009",a.Z.registEvents([{name:"tap",event:"filter",catch:!1}],t,"a764f11f48374a32bfe57216e5be0835"+(typeof d!="undefined"?d:""))):!1)):!1}))})):!1)):!1),I!=null&&I.length?e.createElement("tiga-view",{class:"cards "+(v==="cheats"?"cheat-list":"")},a.Z.getForValue(I).map(function(o,h){return K.renderTemplate("catalog-card",{item:o,acquiredById:Ee,picking:Ze,ripple:Se,listPhase:m,isGarage:ze,onlySaved:t.onlySaved,lostById:t.lostById,sort:Ce&&Pe[Be]},t.$reactComp)})):e.createElement("tiga-view",{class:"panel empty intro-unit"},e.createElement("tiga-text",{class:"empty-title"},"\u6CA1\u6709\u5339\u914D\u7684\u6761\u76EE"),ee?e.createElement("tiga-button",{class:"btn"+(" c7a3ea381db5469887770e7a3b0d2578"+(typeof i!="undefined"?i:"")+(" comp-id-"+l))},"\u6E05\u7A7A\u641C\u7D22",a.Z.registEvents([{name:"tap",event:"clearQuery",catch:!1}],t,"c7a3ea381db5469887770e7a3b0d2578"+(typeof i!="undefined"?i:""))):!1,m!=="ready"?e.createElement("tiga-view",{class:"intro-mask","aria-hidden":"true"}):!1),e.createElement("tiga-view",{class:"catalog-end","aria-hidden":"true"}),Oe?e.createElement("tiga-view",{class:"catalog-loading loading-dots","aria-label":"\u6B63\u5728\u52A0\u8F7D\u66F4\u591A\u6761\u76EE"},e.createElement("tiga-view",null),e.createElement("tiga-view",null),e.createElement("tiga-view",null)):!1):!1,a.Z.registEvents([{name:"capture:touchstart",event:"touchCatalogPage",catch:!1},{name:"capture:tap",event:"collapseDock",catch:!1}],t,"ef935ee4e88142c89c52acee7a4c4811"+(typeof i!="undefined"?i:"")))):!1,e.createElement("tiga-view",{class:"hb-floating-dock"},e.createElement(E.Z,{id:"local-dock",ref:a.Z.ref("$morSaveRef",t),morTagId:"local-dock",morTagName:"floating-dock"})))}var ce=!0},umk1:function(k,f,r){r.r(f),r.d(f,{default:function(){return Y}});var e=r("6Ydh"),a=r("DajF"),E=r("MM43"),C=r("4kMG"),Z=r("8mQb"),P=r("bmIf"),J=r("tTth"),B=r("8j+p"),w=r("mXGw"),M=r("20uZ"),V=r("tM2Y"),O=r("q9yc"),L=r("PSgV");L(Object.assign(Object.assign({},O),{data:Object.assign(Object.assign({},O.data),{searchPage:!0})}));var G=M.Z.Page(V,M.Z.mergeConfig(r("v9Xe"),r("gF4b")));function U(u,p,S){return p=(0,Z.Z)(p),(0,E.Z)(u,(0,C.Z)()?Reflect.construct(p,S||[],(0,Z.Z)(u).constructor):p.apply(u,S))}var W=function(u){function p(){return(0,e.Z)(this,p),U(this,p,arguments)}return(0,P.Z)(p,u),(0,a.Z)(p,[{key:"render",value:function(){return w.createElement("tiga-page-host",{"show-back":"false","show-header":"true"},w.createElement(G,null))}}])}(w.Component),Y=W},g9YK:function(k,f,r){var e=r("Ba9y"),a=r.n(e),E=r("Ai0b"),C=r.n(E),Z=r("uXIW"),P=r.n(Z),J=new URL(r("EeJs"),r.b),B=C()(a()),w=P()(J);B.push([k.id,`[id^="pages/catalog/search"] .card{position:relative;grid-column:span 3;width:100%;min-width:0;overflow:hidden;padding:0;border:0;border-radius:0.375rem;text-align:left;background:var(--game-surface)}
[id^="pages/catalog/search"] .entry-card{display:flex;flex-direction:column}
[id^="pages/catalog/search"] .entry-card.glass-card{border-radius:0.375rem;color:var(--body-font,#fff);--game-secondary:#e4e4e4;--game-text-accent:#ffa3ec;--game-ink:#30273c;background:transparent;box-shadow:0 0.09375rem 0.25rem rgba(0,0,0,.16)}
[id^="pages/catalog/search"] .glass-card .entry-picture{background:var(--catalog-photo-glass);box-shadow:inset 0 1px 0 rgba(255,255,255,.36)}
[id^="pages/catalog/search"] .glass-card .entry-picture,[id^="pages/catalog/search"] .intro-picture.glass-intro-picture{aspect-ratio:var(--glass-picture-ratio,8 / 3)}
[id^="pages/catalog/search"] .entry-card.lifestyle-card{display:block}
[id^="pages/catalog/search"] .lifestyle-card .entry-picture{aspect-ratio:auto}
[id^="pages/catalog/search"] .lifestyle-card .entry-picture::before{content:"";display:block;padding-top:56.25%}
[id^="pages/catalog/search"] .lifestyle-card .entry-names{height:2.4375rem}
[id^="pages/catalog/search"] .lifestyle-card .entry-body{container-type:inline-size}
[id^="pages/catalog/search"] .lifestyle-card .entry-meta{height:0.90625rem;line-height:0.90625rem;white-space:nowrap;font-size:min(0.65625rem,calc((100cqw - 1px) / var(--meta-units)));overflow:hidden}
[id^="pages/catalog/search"] .glass-card .entry-body{flex:1;background:var(--catalog-card-fill);box-shadow:inset 0 0.03125rem 0 rgba(255,255,255,.18)}
[id^="pages/catalog/search"] .entry-card,[id^="pages/catalog/search"] .collectible-face{line-height:1.35}
[id^="pages/catalog/search"] .entry-name-row{display:flex;align-items:center;gap:0.1875rem;min-width:0}
[id^="pages/catalog/search"] .entry-name-row .acquired-badge{margin-left:auto}
[id^="pages/catalog/search"] .acquired-badge{flex:none;border-radius:31.21875rem;padding:0.0625rem 0.25rem;background:var(--game-text-accent);color:var(--game-ink);font-size:0.53125rem;font-weight:600;line-height:1.2;white-space:nowrap}
[id^="pages/catalog/search"] .entry-picture{position:relative;width:100%;aspect-ratio:16 / 9;overflow:hidden;background:rgba(0,0,0,.16)}
[id^="pages/catalog/search"] .thumb{position:absolute;inset:0;width:100%;height:100%}
[id^="pages/catalog/search"] .fallback{display:flex;align-items:center;justify-content:center}[id^="pages/catalog/search"] .fallback .icon{width:2rem;height:2rem}
[id^="pages/catalog/search"] .entry-category{position:absolute;top:0.25rem;left:0.25rem;max-width:90%;padding:0.09375rem 0.28125rem;border-radius:0.1875rem;background:rgba(25,27,45,.82);color:var(--body-font,#fff);font-size:0.59375rem}
[id^="pages/catalog/search"] .entry-body{width:100%;padding:0.4375rem 0.4375rem 0.5rem}
[id^="pages/catalog/search"] .entry-names{padding-bottom:0.3125rem;border-bottom:0.03125rem solid rgba(224,227,255,.16)}
[id^="pages/catalog/search"] .entry-names.compact-weapon-names{padding-bottom:0;border-bottom:0}
[id^="pages/catalog/search"] .entry-name,[id^="pages/catalog/search"] .entry-en,[id^="pages/catalog/search"] .face-name,[id^="pages/catalog/search"] .face-en{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
[id^="pages/catalog/search"] .entry-name{font-size:0.875rem;font-weight:700;line-height:1.3}
[id^="pages/catalog/search"] .entry-en{margin-top:0.09375rem;font-size:0.65625rem;line-height:1.3;color:var(--body-font,var(--game-secondary))}
[id^="pages/catalog/search"] .weapon-footer{display:grid;grid-template-columns:4em minmax(0,1fr);gap:0.375rem;margin-top:0.3125rem;font-size:0.625rem}
[id^="pages/catalog/search"] .weapon-footer .weapon-mag{display:flex;flex-direction:column;align-items:flex-start;justify-content:space-between;font-size:0.71875rem;font-weight:600;white-space:nowrap}
[id^="pages/catalog/search"] .weapon-mag-value{font-size:0.8125rem;font-weight:700;white-space:nowrap;font-variant-numeric:tabular-nums}
[id^="pages/catalog/search"] .weapon-bars{padding-left:0.375rem;border-left:0.03125rem solid rgba(224,227,255,.16)}
[id^="pages/catalog/search"] .weapon-bar,[id^="pages/catalog/search"] .weapon-mag-label,[id^="pages/catalog/search"] .weapon-fit{color:var(--body-font,var(--game-secondary));font-size:0.59375rem;font-weight:400;line-height:1.45}
[id^="pages/catalog/search"] .weapon-bar{display:grid;grid-template-columns:3em minmax(0,1fr) 2.2em;align-items:center;gap:0.15625rem}
[id^="pages/catalog/search"] .weapon-value{text-align:right;color:var(--body-font,#fff);font-variant-numeric:tabular-nums}
[id^="pages/catalog/search"] .weapon-footer .metric-active{color:var(--accent-font,var(--game-text-accent))}
[id^="pages/catalog/search"] .rating-track{flex:1;height:0.25rem;overflow:hidden;border-radius:0.25rem;background:rgba(224,227,255,.16)}
[id^="pages/catalog/search"] .rating-track tiga-view{height:100%;border-radius:inherit;background:linear-gradient(100deg,#ffc995,var(--game-text-accent))}
[id^="pages/catalog/search"] .vehicle-slot{--glass-picture-ratio:auto;--photo-zoom:1.35}
[id^="pages/catalog/search"] .vehicle-slot>.entry-card,[id^="pages/catalog/search"] .entry-card.vehicle-slot{display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:repeat(2,1fr)}
[id^="pages/catalog/search"] .vehicle-slot .intro-picture{height:50%}
[id^="pages/catalog/search"] .weapon-slot{--glass-picture-ratio:2 / 1}
[id^="pages/catalog/search"] .weapon-slot .entry-picture{display:flex;flex-direction:column}
[id^="pages/catalog/search"] .weapon-slot .entry-category{position:static;order:-1;align-self:flex-start;margin:0.25rem 0.25rem 0.125rem}
[id^="pages/catalog/search"] .weapon-slot .thumb{position:relative;flex:1;min-height:0;height:auto;overflow:hidden}
[id^="pages/catalog/search"] .entry-stats{display:grid;grid-template-columns:1fr 1fr;gap:0.3125rem;margin-top:0.3125rem;font-size:0.71875rem;font-weight:600}
[id^="pages/catalog/search"] .vehicle-body{padding-bottom:0.21875rem}
[id^="pages/catalog/search"] .vehicle-footer{height:1.875rem;margin-top:0.25rem;white-space:nowrap}
[id^="pages/catalog/search"] .vehicle-card-ratings{grid-template-columns:repeat(3,minmax(0,1fr));gap:0.125rem;text-align:center}
[id^="pages/catalog/search"] .vehicle-card-ratings>view+view{border-left:0.03125rem solid rgba(224,227,255,.16)}
[id^="pages/catalog/search"] .vehicle-footer .stat-label{font-size:0.59375rem;line-height:0.6875rem;margin-bottom:0.0625rem;color:var(--accent-font,var(--game-text-accent))}
[id^="pages/catalog/search"] .vehicle-rating-number{display:block;font-size:0.9375rem;font-weight:700;line-height:1.2;font-variant-numeric:tabular-nums}
[id^="pages/catalog/search"] .stat-label{display:block;margin-bottom:0.125rem;font-size:0.625rem;font-weight:400;color:var(--body-font,var(--game-secondary))}

[id^="pages/catalog/search"] .catalog-skeleton{position:relative;overflow:hidden;pointer-events:none;--preview-ratio:16 / 9}
[id^="pages/catalog/search"] .skeleton-weapons{--preview-ratio:2 / 1}[id^="pages/catalog/search"] .skeleton-characters{--preview-ratio:16 / 9}
[id^="pages/catalog/search"] .skeleton-vehicles .skeleton-card{display:grid;grid-template-rows:repeat(2,1fr);height:10.4375rem}
[id^="pages/catalog/search"] .skeleton-vehicles .skeleton-photo{aspect-ratio:auto}
[id^="pages/catalog/search"] .skeleton-kicker,[id^="pages/catalog/search"] .skeleton-title,[id^="pages/catalog/search"] .skeleton-tools>view,[id^="pages/catalog/search"] .skeleton-group,[id^="pages/catalog/search"] .skeleton-card{border-radius:0.25rem;background:var(--game-surface)}
[id^="pages/catalog/search"] .skeleton-kicker{width:3rem;height:0.75rem}[id^="pages/catalog/search"] .skeleton-title{width:6.875rem;height:1.875rem;margin:0.25rem 0 1rem}
[id^="pages/catalog/search"] .skeleton-cheat-hint{width:16em;height:0.625rem;margin-bottom:0.375rem;border-radius:0.1875rem;background:var(--game-surface);font-size:0.6875rem}
[id^="pages/catalog/search"] .skeleton-tools{height:1.9375rem;display:flex;align-items:center;justify-content:space-between}[id^="pages/catalog/search"] .skeleton-tools>view{width:3rem;height:0.875rem;border-radius:0.625rem}
[id^="pages/catalog/search"] .skeleton-group{width:100%;height:1.625rem;margin-top:0.3125rem}
[id^="pages/catalog/search"] .skeleton-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0.5rem;margin-top:0.375rem}
[id^="pages/catalog/search"] .skeleton-card{overflow:hidden;border-radius:0.375rem}
[id^="pages/catalog/search"] .skeleton-photo{width:100%;aspect-ratio:var(--preview-ratio);background:rgba(224,227,255,.12)}
[id^="pages/catalog/search"] .skeleton-names{height:1.71875rem;margin:0.4375rem;background:linear-gradient(var(--game-line),var(--game-line)) left top / 62% 0.5625rem no-repeat,linear-gradient(var(--game-line),var(--game-line)) left bottom / 43% 0.375rem no-repeat}
[id^="pages/catalog/search"] .skeleton-row .skeleton-grid{grid-template-columns:1fr}
[id^="pages/catalog/search"] .skeleton-row .skeleton-card{display:flex;align-items:center;padding:0.4375rem 0.5625rem}
[id^="pages/catalog/search"] .skeleton-row .skeleton-photo{width:4.625rem;aspect-ratio:1}
[id^="pages/catalog/search"] .skeleton-row .skeleton-names{flex:1}
[id^="pages/catalog/search"] .catalog-skeleton::after{content:"";position:absolute;inset:0;background:linear-gradient(105deg,transparent 43%,rgba(255,246,255,.07) 50%,transparent 57%);animation:catalog-preview-sweep 1.5s linear infinite}
@keyframes catalog-preview-sweep{from{transform:translateX(-100%)}to{transform:translateX(100%)}}
@media (prefers-reduced-motion:reduce){[id^="pages/catalog/search"] .catalog-skeleton::after{display:none}}

[id^="pages/catalog/search"] .tile-ripple{position:absolute;z-index:2;border-radius:50%;pointer-events:none;background:rgba(255,225,245,.36);opacity:0;animation:tile-wave 460ms ease-out}
@keyframes tile-wave{from{transform:translate(-50%,-50%) scale(0);opacity:1}to{transform:translate(-50%,-50%) scale(1);opacity:0}}
@media (prefers-reduced-motion:reduce){[id^="pages/catalog/search"] .tile-ripple{animation:none}}

[id^="pages/catalog/search"] .compare-choice{position:relative;overflow:hidden}
[id^="pages/catalog/search"] .card-ripple-clip{position:absolute;inset:0;z-index:2;overflow:hidden;border-radius:0.375rem;pointer-events:none}
[id^="pages/catalog/search"] .filters,[id^="pages/catalog/search"] .directory{margin-top:0.75rem}[id^="pages/catalog/search"] .directory .chips{margin-top:0.375rem}
[id^="pages/catalog/search"] .catalog-actions{display:flex;align-items:center;gap:0.75rem}
[id^="pages/catalog/search"] .catalog-page{--catalog-toolbar-height:1.9375rem}
[id^="pages/catalog/search"] .intro-kicker{width:max-content}
[id^="pages/catalog/search"] .intro-kicker,[id^="pages/catalog/search"] .catalog-title,[id^="pages/catalog/search"] .garage-entry,[id^="pages/catalog/search"] .catalog-sort-trigger,[id^="pages/catalog/search"] .catalog-filter-trigger,[id^="pages/catalog/search"] .catalog-groups-trigger,[id^="pages/catalog/search"] .section-title.intro-unit,[id^="pages/catalog/search"] .empty.intro-unit,[id^="pages/catalog/search"] .search.intro-unit{position:relative}
[id^="pages/catalog/search"] .catalog-toolbar,[id^="pages/catalog/search"] .section-title{--intro-delay:60ms}
[id^="pages/catalog/search"] .empty.intro-unit{--intro-delay:120ms}
[id^="pages/catalog/search"] .list-loading{pointer-events:none}
[id^="pages/catalog/search"] .list-loading{animation:catalog-intro-sweep 1.5s linear infinite}
[id^="pages/catalog/search"] .catalog-heading,[id^="pages/catalog/search"] .catalog-sticky,[id^="pages/catalog/search"] .catalog-toolbar,[id^="pages/catalog/search"] .catalog-search-slot,[id^="pages/catalog/search"] .catalog-search,[id^="pages/catalog/search"] .ownership-toggle,[id^="pages/catalog/search"] .catalog-groups,[id^="pages/catalog/search"] .catalog-groups>view,[id^="pages/catalog/search"] .cards,[id^="pages/catalog/search"] .card-slot,[id^="pages/catalog/search"] .filter-anchor,[id^="pages/catalog/search"] .catalog-actions,[id^="pages/catalog/search"] .intro-unit,[id^="pages/catalog/search"] .intro-mask{background-position:inherit}
[id^="pages/catalog/search"] .intro-mask{
  position:absolute;inset:0;z-index:1;border-radius:inherit;pointer-events:none;
  opacity:0;background-color:var(--game-surface);-webkit-clip-path:inset(0 round 0.1875rem);clip-path:inset(0 round 0.1875rem)
}
[id^="pages/catalog/search"] .list-loading .intro-mask{opacity:1}
[id^="pages/catalog/search"] .card-slot{position:relative;min-width:0;grid-column:span 3;display:flex}
[id^="pages/catalog/search"] .card-slot.face-slot{grid-column:span 2;align-self:start}
[id^="pages/catalog/search"] .card-slot.cheat-slot,[id^="pages/catalog/search"] .card-slot.safe-slot{grid-column:1 / -1;--picture-side:4.625rem}
[id^="pages/catalog/search"] .card-slot>.intro-mask{-webkit-clip-path:inset(0 round 0.375rem);clip-path:inset(0 round 0.375rem)}
[id^="pages/catalog/search"] .list-loading .card-slot>.card{visibility:hidden}
[id^="pages/catalog/search"] .list-revealing .card-intro>.card{animation:catalog-intro-in 320ms cubic-bezier(.22,.68,.3,1) var(--intro-delay) both}
[id^="pages/catalog/search"] .list-revealing .card-intro>.intro-mask{animation:catalog-intro-out 320ms ease-out var(--intro-delay) both}
[id^="pages/catalog/search"] .intro-picture{width:100%;aspect-ratio:16 / 9;background-color:rgba(224,227,255,.12)}
[id^="pages/catalog/search"] .character-slot .entry-picture,[id^="pages/catalog/search"] .character-slot .intro-picture{aspect-ratio:16 / 9}
[id^="pages/catalog/search"] .intro-lines{height:1.71875rem;margin:0.4375rem;background:linear-gradient(var(--game-line),var(--game-line)) left top / 62% 0.5625rem no-repeat,
  linear-gradient(var(--game-line),var(--game-line)) left bottom / 43% 0.375rem no-repeat;opacity:.55}
[id^="pages/catalog/search"] .safe-slot>.intro-mask,[id^="pages/catalog/search"] .cheat-slot>.intro-mask{display:flex;align-items:center;padding:0.4375rem 0.5625rem;gap:0.5rem}
[id^="pages/catalog/search"] .safe-slot .intro-picture,[id^="pages/catalog/search"] .cheat-slot .intro-picture{width:var(--picture-side);height:var(--picture-side);border-radius:0.25rem}
[id^="pages/catalog/search"] .cheat-slot .intro-picture{width:2.875rem;height:2.875rem;margin:0 0.875rem;border-radius:50%}
[id^="pages/catalog/search"] .safe-slot .intro-lines,[id^="pages/catalog/search"] .cheat-slot .intro-lines{flex:1;margin:0}
[id^="pages/catalog/search"] .catalog-toolbar button>.intro-mask{inset:calc(50% - 0.4375rem) calc(50% - 0.4375rem);border-radius:50%;clip-path:circle()}
[id^="pages/catalog/search"] .list-loading .intro-mask::after{
  content:"";position:fixed;inset:0;background:linear-gradient(105deg,transparent 42%,rgba(255,246,255,.15) 50%,transparent 58%) no-repeat;
  background-size:300% 100%;background-position:inherit
}
[id^="pages/catalog/search"] .list-loading .intro-unit>view,[id^="pages/catalog/search"] .list-loading .intro-unit>text,[id^="pages/catalog/search"] .list-loading .intro-unit>image,[id^="pages/catalog/search"] .list-loading .intro-unit>guide-photo,[id^="pages/catalog/search"] .list-loading .intro-unit>button,[id^="pages/catalog/search"] .list-loading .intro-unit>input{visibility:hidden}
[id^="pages/catalog/search"] .list-loading .intro-unit>.intro-mask{visibility:visible}
[id^="pages/catalog/search"] .list-revealing .intro-unit>view,[id^="pages/catalog/search"] .list-revealing .intro-unit>text,[id^="pages/catalog/search"] .list-revealing .intro-unit>image,[id^="pages/catalog/search"] .list-revealing .intro-unit>guide-photo,[id^="pages/catalog/search"] .list-revealing .intro-unit>button,[id^="pages/catalog/search"] .list-revealing .intro-unit>input{
  animation:catalog-intro-in 320ms ease-out var(--intro-delay,0ms) both
}
[id^="pages/catalog/search"] .list-revealing .intro-unit>.intro-mask{animation:catalog-intro-out 320ms ease-out var(--intro-delay,0ms) both}
@keyframes catalog-intro-sweep{from{background-position:100% 50%}to{background-position:0% 50%}}
@keyframes catalog-intro-in{from{opacity:0}to{opacity:1}}
@keyframes catalog-intro-out{from{opacity:1}to{opacity:0;visibility:hidden}}
@media (prefers-reduced-motion:reduce){
  [id^="pages/catalog/search"] .list-loading,[id^="pages/catalog/search"] .list-revealing{animation:none}
  [id^="pages/catalog/search"] .list-revealing .intro-unit{--intro-delay:0ms}
  [id^="pages/catalog/search"] .list-revealing .intro-unit>view,[id^="pages/catalog/search"] .list-revealing .intro-unit>text,[id^="pages/catalog/search"] .list-revealing .intro-unit>image,[id^="pages/catalog/search"] .list-revealing .intro-unit>guide-photo,[id^="pages/catalog/search"] .list-revealing .intro-unit>button,[id^="pages/catalog/search"] .list-revealing .intro-unit>input,[id^="pages/catalog/search"] .list-revealing .card-intro>.card{animation:none}
  [id^="pages/catalog/search"] .intro-mask::after,[id^="pages/catalog/search"] .list-revealing .intro-mask{display:none}
}
[id^="pages/catalog/search"] .between.catalog-toolbar{--trigger-size:max(1.875rem,34px);gap:0.0625rem}
[id^="pages/catalog/search"] .catalog-search-slot{position:relative;flex:1;min-width:0;min-height:var(--catalog-toolbar-height);display:flex;align-items:center}
[id^="pages/catalog/search"] .ownership-toggle{position:relative;display:flex;flex:none;width:50px;align-self:stretch;align-items:center;margin-right:0.125rem}
[id^="pages/catalog/search"] .ownership-toggle.owned-filter{width:45px}
[id^="pages/catalog/search"] .owned-filter .ownership-track{justify-content:center;padding:0 0 0 14px}
[id^="pages/catalog/search"] .owned-filter.ownership-2 .ownership-track{justify-content:center;padding:0 14px 0 0;font-size:9px}
[id^="pages/catalog/search"] .ownership-track.equipment-track{font-size:8px}
[id^="pages/catalog/search"] .ownership-toggle.role-toggle{width:35px}[id^="pages/catalog/search"] .role-toggle.ownership-2{width:43px}
[id^="pages/catalog/search"] .ownership-track{position:relative;display:flex;align-items:center;justify-content:flex-end;width:100%;height:16px;padding:0 3px;border-radius:8px;background:var(--game-surface);color:var(--body-font,#fff);font-size:10px;line-height:1;white-space:nowrap}
[id^="pages/catalog/search"] .ownership-2 .ownership-track{justify-content:flex-start;background:var(--game-text-accent);color:var(--game-background)}
[id^="pages/catalog/search"] .ownership-thumb{position:absolute;top:2px;left:2px;width:12px;height:12px;border-radius:50%;background:#fff;transition:left .16s}
[id^="pages/catalog/search"] .ownership-2 .ownership-thumb{left:calc(100% - 14px)}
[id^="pages/catalog/search"] .catalog-heading{padding-bottom:0.375rem}
[id^="pages/catalog/search"] .cheats-heading{flex-wrap:wrap;row-gap:0}
[id^="pages/catalog/search"] .cheat-favorite-hint{width:100%;font-size:0.6875rem;line-height:1rem}
[id^="pages/catalog/search"] .catalog-title{display:flex;align-items:baseline;gap:0.375rem;flex-wrap:wrap}
[id^="pages/catalog/search"] .catalog-title .heading{margin:0.25rem 0 0.125rem}
[id^="pages/catalog/search"] .filter-anchor.catalog-sticky{position:sticky;top:var(--nav-total);z-index:20;margin-top:0}
[id^="pages/catalog/search"] .catalog-total{white-space:nowrap}
[id^="pages/catalog/search"] .filters + .cards,[id^="pages/catalog/search"] .filters + .empty{margin-top:0.5625rem}
[id^="pages/catalog/search"] .catalog-search{position:absolute;right:0;top:0;height:100%;width:var(--trigger-size);overflow:hidden;transition:width 260ms cubic-bezier(.2,.75,.25,1)}
[id^="pages/catalog/search"] .catalog-search.open{width:100%}
[id^="pages/catalog/search"] .catalog-search.open::before{content:"";position:absolute;left:0;right:0;top:50%;height:1.625rem;transform:translateY(-50%);border-radius:999px;background:var(--game-surface);box-shadow:inset 0 0 0 0.03125rem var(--game-line);pointer-events:none}
[id^="pages/catalog/search"] .catalog-search-field{position:absolute;inset:0 var(--trigger-size) 0 0;display:flex;align-items:center;padding-left:0.5625rem;container-type:inline-size}
[id^="pages/catalog/search"] .catalog-search-field tiga-input{flex:1;min-width:0;width:0;height:1.25rem;font-size:0.75rem;line-height:1.25rem;color:var(--body-font,#fff)}
[id^="pages/catalog/search"] .catalog-search-placeholder{color:#b9bac7}
[id^="pages/catalog/search"] .catalog-search-field .empty-query{font-size:min(0.75rem,calc((100cqw - 2px) / var(--hint-length)))}
[id^="pages/catalog/search"] .catalog-search-field .clear{font-size:0.8125rem}
[id^="pages/catalog/search"] .catalog-search-trigger{position:absolute;right:0;top:0;display:flex;align-items:center;justify-content:center;width:var(--trigger-size);height:100%;border:0;background:transparent}
[id^="pages/catalog/search"] .catalog-sort-trigger,[id^="pages/catalog/search"] .catalog-filter-trigger,[id^="pages/catalog/search"] .catalog-groups-trigger{flex:none;align-self:stretch;display:flex;align-items:center;justify-content:center;gap:0.1875rem;min-width:var(--trigger-size,2rem);padding:0 0.25rem;border:0;background:transparent}
[id^="pages/catalog/search"] .catalog-groups-trigger{justify-content:flex-end;padding-right:0.5rem}
[id^="pages/catalog/search"] .catalog-groups-trigger tiga-image{width:1rem;height:0.875rem}
[id^="pages/catalog/search"] .catalog-sort-trigger tiga-image,[id^="pages/catalog/search"] .catalog-filter-trigger tiga-image{width:1.25rem;height:1.25rem;filter:grayscale(1) brightness(1.15)}
[id^="pages/catalog/search"] .catalog-sort-trigger.active tiga-image,[id^="pages/catalog/search"] .catalog-filter-trigger.active tiga-image{filter:none}
[id^="pages/catalog/search"] .filter-stage.catalog-sort{padding:0.5rem;overflow-y:auto}
[id^="pages/catalog/search"] .sort-scope{display:flex;align-items:center;gap:0.375rem}
[id^="pages/catalog/search"] .sort-scope .labeled-switch{width:62px;font-weight:400}
[id^="pages/catalog/search"] .sort-scope .labeled-switch.on::before{transform:translateX(46px)}
[id^="pages/catalog/search"] .filter-count{display:flex;align-items:center;justify-content:center;width:1.125rem;height:1.125rem;border-radius:50%;background:var(--game-text-accent);color:var(--body-font,#fff);font-size:0.65625rem;font-weight:700;line-height:1}
[id^="pages/catalog/search"] .filter-anchor{position:relative}
[id^="pages/catalog/search"] .filter-anchor .catalog-toolbar,[id^="pages/catalog/search"] .filter-anchor .section-title{position:relative;z-index:9}
[id^="pages/catalog/search"] .filter-stage{position:absolute;top:100%;left:0;right:0;z-index:10;overflow:hidden;max-height:0;border-radius:0.5625rem;background:rgba(42,42,46,.70);box-shadow:0 0.3125rem 1rem rgba(0,0,0,.32);transition:max-height 260ms cubic-bezier(.22,.72,.24,1)}
[id^="pages/catalog/search"] .filter-stage.expanded{max-height:46vh;margin-top:0.375rem;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}
[id^="pages/catalog/search"] .filter-stage .chip{flex:none;width:auto}
[id^="pages/catalog/search"] .filter-grid{max-height:46vh;overflow-y:auto;visibility:hidden;opacity:0;transform:translateY(-0.25rem);transition:opacity 180ms ease,transform 240ms ease}
[id^="pages/catalog/search"] .expanded .filter-grid{visibility:visible;opacity:1;transform:none}
[id^="pages/catalog/search"] .filter-columns{display:flex;border:0.03125rem solid var(--game-line);border-radius:inherit;overflow:hidden}
[id^="pages/catalog/search"] .filter-sections,[id^="pages/catalog/search"] .filter-options{max-height:min(42vh,16.875rem);overflow-y:auto}
[id^="pages/catalog/search"] .filter-sections{flex:none;width:30%;background:rgba(0,0,0,.12)}
[id^="pages/catalog/search"] .filter-section,[id^="pages/catalog/search"] .filter-cells .chip{font-size:0.75rem}
[id^="pages/catalog/search"] .filter-section{width:100%;border-radius:0;text-align:left;padding:0.5625rem 0.4375rem}
[id^="pages/catalog/search"] .filter-section.active{background:rgba(255,255,255,.08);color:var(--accent-font,var(--game-text-accent));box-shadow:inset 0.15625rem 0 var(--game-text-accent);font-weight:700}
[id^="pages/catalog/search"] .filter-options{flex:1;min-width:0;padding:0.5rem}
[id^="pages/catalog/search"] .cheat-filters .filter-options{max-height:42vh}
[id^="pages/catalog/search"] .filter-option-group + .filter-option-group{margin-top:0.625rem}
[id^="pages/catalog/search"] .filter-cells .chip{max-width:100%;padding:0.1875rem 0.4375rem;border-radius:0.25rem;white-space:normal;overflow-wrap:anywhere}
[id^="pages/catalog/search"] .filter-cells .chip.active{background:linear-gradient(to bottom right,#fff 66.67%,#ffd6e8 100%)}
[id^="pages/catalog/search"] .filter-group-heading{margin-bottom:0.25rem;color:var(--accent-font,var(--game-text-accent));font-size:0.75rem;font-weight:700}
[id^="pages/catalog/search"] .filter-group-heading .link{padding:0;font-weight:400}
[id^="pages/catalog/search"] .filter-cells{display:flex;align-items:center;flex-wrap:wrap;gap:0.3125rem}
@media (prefers-reduced-motion:reduce){[id^="pages/catalog/search"] .filter-stage,[id^="pages/catalog/search"] .filter-grid,[id^="pages/catalog/search"] .catalog-search{transition:none}}
[id^="pages/catalog/search"] .cards{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:0.5rem}
[id^="pages/catalog/search"] .catalog-end{height:1px;pointer-events:none}
[id^="pages/catalog/search"] .catalog-loading{position:fixed;z-index:5;bottom:calc(4.5rem + env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);display:flex;gap:5px;align-items:center;pointer-events:none}
@keyframes catalog-card-in{from{transform:translateY(24px);opacity:0}to{transform:translateY(0);opacity:1}}
@media (prefers-reduced-motion:reduce){[id^="pages/catalog/search"] .card{animation:none!important}}
[id^="pages/catalog/search"] .cheat-list{gap:0.375rem}
[id^="pages/catalog/search"] .card.cheat-row,[id^="pages/catalog/search"] .card.safe-row{--picture-side:4.625rem;grid-column:1 / -1;display:grid;grid-template-columns:var(--picture-side) minmax(0,1fr);align-items:start;gap:0.1875rem 0.5rem;padding:0.4375rem 0.5625rem}
[id^="pages/catalog/search"] .cheat-picture{height:var(--picture-side);align-self:center;display:flex;align-items:center;justify-content:center}
[id^="pages/catalog/search"] .cheat-category{position:absolute;top:0.4375rem;left:0.5625rem;padding:0.09375rem 0.125rem 0.03125rem;border-radius:0.125rem;background:rgba(25,27,45,.82);color:var(--accent-font,var(--game-text-accent));font-size:0.59375rem;line-height:1.2;white-space:nowrap}
[id^="pages/catalog/search"] .cheat-icon{display:block;width:2.875rem;height:2.875rem}
[id^="pages/catalog/search"] .cheat-vehicle .cheat-icon{overflow:hidden;border-radius:50%}
[id^="pages/catalog/search"] .cheat-info{display:flex;flex-direction:column;min-width:0;gap:0.125rem}
[id^="pages/catalog/search"] .cheat-title{display:flex;align-items:center;gap:0.1875rem}
[id^="pages/catalog/search"] .cheat-heart{position:relative;flex:none;display:flex;align-items:center;justify-content:center;width:1.75rem;height:1.75rem;margin:0;padding:0;border:0;background:transparent;color:var(--body-font,#fff);font-size:1.1875rem;line-height:1}
[id^="pages/catalog/search"] .cheat-heart::after{border:0}
[id^="pages/catalog/search"] .cheat-heart.hearted{color:var(--accent-font,var(--game-text-accent))}
[id^="pages/catalog/search"] .cheat-heart-icon{width:1.1875rem;height:1.1875rem;background:currentColor;--hearts:url(`+w+`);-webkit-mask:var(--hearts) left center/200% 100% no-repeat;mask:var(--hearts) left center/200% 100% no-repeat}
[id^="pages/catalog/search"] .hearted .cheat-heart-icon{-webkit-mask-position:right center;mask-position:right center}
[id^="pages/catalog/search"] .cheat-heart.burst .cheat-heart-icon{animation:cheat-heart-pop 300ms ease-out}
[id^="pages/catalog/search"] .cheat-heart.burst::before{content:"";position:absolute;width:0.125rem;height:0.125rem;border-radius:50%;box-shadow:0 -0.5625rem,0.5rem -0.28125rem,0.5rem 0.28125rem,0 0.5625rem,-0.5rem 0.28125rem,-0.5rem -0.28125rem;animation:cheat-heart-burst 300ms ease-out both}
@keyframes cheat-heart-pop{0%{transform:scale(.8)}45%{transform:scale(1.3)}100%{transform:scale(1)}}
@keyframes cheat-heart-burst{from{transform:scale(.45);opacity:1}to{transform:scale(1.4);opacity:0}}
@media (prefers-reduced-motion:reduce){[id^="pages/catalog/search"] .cheat-heart.burst .cheat-heart-icon{animation:none}[id^="pages/catalog/search"] .cheat-heart.burst::before{display:none}}
[id^="pages/catalog/search"] .cheat-names{flex:1;min-width:0;container-type:inline-size}
[id^="pages/catalog/search"] .cheat-name-line{display:flex;align-items:baseline;gap:0.1875rem;white-space:nowrap;font-size:min(0.9375rem,calc((100cqw - 0.1875rem) / var(--name-units)));line-height:1.25}
[id^="pages/catalog/search"] .cheat-name{font-weight:700;color:var(--accent-font,var(--game-text-accent))}
[id^="pages/catalog/search"] .cheat-en{font-size:.72em;color:var(--body-font,var(--game-secondary))}
[id^="pages/catalog/search"] .cheat-effect{font-size:0.65625rem;color:var(--body-font,var(--game-secondary))}
[id^="pages/catalog/search"] .cheat-unlock{font-size:0.65625rem;color:#b9bac7;white-space:nowrap}
[id^="pages/catalog/search"] .cheat-keys{color:var(--accent-font,var(--game-text-accent))}
[id^="pages/catalog/search"] .cheat-sequence{display:flex;flex-wrap:wrap;align-items:center;gap:0.1875rem}
[id^="pages/catalog/search"] .cheat-key{display:flex;align-items:center;justify-content:center;width:1.25rem;height:1.25rem;border:1px solid currentColor;border-radius:50%;font-size:0.84375rem;font-weight:600;line-height:1}
[id^="pages/catalog/search"] .catalog-group{position:sticky;top:calc(var(--nav-total) + var(--catalog-toolbar-height));z-index:2;display:flex;align-items:center;gap:0.5rem;width:100%;min-height:max(2.5rem,40px);padding:0.3125rem 0.5rem;border:0;border-radius:0;background:transparent;color:var(--page-heading,#fff);font-size:0.90625rem;font-weight:700;text-align:left}
[id^="pages/catalog/search"] .catalog-pinned .catalog-sticky,[id^="pages/catalog/search"] .catalog-pinned .catalog-group{background:var(--viewport-background);background-color:var(--game-background)}
[id^="pages/catalog/search"] .catalog-group::before{content:"";position:absolute;inset:auto 0 0;height:0.03125rem;background:var(--game-line);transform:scaleY(.65);transform-origin:bottom;opacity:.6;pointer-events:none}
[id^="pages/catalog/search"] .group-progress{margin-left:auto;color:var(--accent-font,var(--game-text-accent));font-size:0.71875rem;font-weight:500;font-variant-numeric:tabular-nums}
[id^="pages/catalog/search"] .catalog-groups .cards{margin:0.375rem 0}
[id^="pages/catalog/search"] .entry-meta{display:block;margin-top:0.28125rem;font-size:0.65625rem;color:var(--body-font,var(--game-secondary))}
[id^="pages/catalog/search"] .character-summary{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;line-height:1.45}
[id^="pages/catalog/search"] .animal-location{display:block;padding:0.25rem 0;border-bottom:0.03125rem solid rgba(224,227,255,.16);font-size:0.625rem;color:var(--body-font,var(--game-secondary));white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
[id^="pages/catalog/search"] .animal-value{color:var(--accent-font,var(--game-text-accent));font-size:0.75rem;font-weight:600;font-variant-numeric:tabular-nums}
[id^="pages/catalog/search"] .card-slot.animal-compact,[id^="pages/catalog/search"] .card-slot.weapon-compact{align-self:start}
[id^="pages/catalog/search"] .animal-compact .animal-location{padding-bottom:0;border-bottom:0}
[id^="pages/catalog/search"] .animal-price-lines{display:flex;flex-direction:column;justify-content:center;height:2rem;line-height:1rem}
[id^="pages/catalog/search"] .animal-price-single{font-size:0.9375rem;line-height:1.2}
[id^="pages/catalog/search"] .card.safe-row{align-items:center}
[id^="pages/catalog/search"] .safe-picture{position:relative;height:var(--picture-side);overflow:hidden;border-radius:0.25rem;background:rgba(0,0,0,.16)}
[id^="pages/catalog/search"] .safe-info{min-width:0}
[id^="pages/catalog/search"] .safe-heading{display:flex;align-items:center;gap:0.375rem;padding-bottom:0.3125rem;border-bottom:0.03125rem solid rgba(224,227,255,.16)}
[id^="pages/catalog/search"] .safe-heading .entry-names{flex:1;min-width:0;border:0;padding:0}
[id^="pages/catalog/search"] .safe-heading .entry-name,[id^="pages/catalog/search"] .safe-heading .entry-en{white-space:normal;overflow-wrap:anywhere}
[id^="pages/catalog/search"] .safe-code{flex:none;color:var(--accent-font,var(--game-text-accent));font-size:0.65625rem;font-weight:600;font-variant-numeric:tabular-nums}
[id^="pages/catalog/search"] .safe-code.code-digits{font-size:1.1375rem;letter-spacing:0.125rem;font-weight:700;line-height:1.3}
[id^="pages/catalog/search"] .rating-value{display:flex;align-items:center;gap:0.1875rem}
[id^="pages/catalog/search"] .rating-value.vehicle-metric{gap:0.375rem}
[id^="pages/catalog/search"] .card.collectible-face{grid-column:span 2;aspect-ratio:23 / 33;align-self:start}
[id^="pages/catalog/search"] .face-caption{position:absolute;inset:auto 0 0;padding:0.25rem 0.3125rem;background:rgba(0,0,0,.67);color:var(--body-font,#fff);font-size:0.6875rem;font-weight:600;line-height:1.3}
[id^="pages/catalog/search"] .face-caption .acquired-badge{display:table;margin:0 0 0.125rem auto}
[id^="pages/catalog/search"] .face-en{margin-top:0.0625rem;font-size:0.5625rem;font-weight:400;color:#e7e8f2}
[id^="pages/catalog/search"] .garage-entry{display:flex;flex:none;flex-direction:column;align-items:center;justify-content:center;gap:0.0625rem;min-width:2.5rem;min-height:2.375rem;padding:0 0.125rem;border-radius:0.25rem;color:var(--accent-font,var(--game-text-accent));font-size:0.625rem;line-height:1.2}
[id^="pages/catalog/search"] .garage-entry tiga-image{width:1.25rem;height:1.25rem;filter:brightness(0) invert(1)}
[id^="pages/catalog/search"] .compare-choice{grid-column:1/-1;display:flex;align-items:center;gap:0.5rem;width:100%;min-height:3.125rem;padding:0.3125rem 0.5rem;border-radius:0.375rem;background:var(--game-surface);color:var(--body-font,#fff);text-align:left;line-height:1.35}
[id^="pages/catalog/search"] .choice-photo{display:block;flex:none;width:5.625rem;height:3.75rem}
[id^="pages/catalog/search"] .choice-names{flex:1;min-width:0}[id^="pages/catalog/search"] .choice-names tiga-text,[id^="pages/catalog/search"] .choice-info tiga-text{display:block}
[id^="pages/catalog/search"] .choice-info{max-width:30%;text-align:right;font-size:0.6875rem;color:var(--accent-font,var(--game-text-accent))}

`,""]),f.Z=B},gF4b:function(k){k.exports=JSON.parse('{"usingComponents":{"guide-photo":"/components/guide-photo/guide-photo"}}')}}]);
