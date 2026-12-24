(()=>{
const type=document.currentScript.dataset.desk,doc=document,main=doc.querySelector('main'),hero=main.querySelector('.hero'),t=(a,b)=>new URLSearchParams(location.search).get('read')==='de'||new URLSearchParams(location.search).get('lang')==='de'?a:b;
if(!hero)return;
const titles={model:[t('KI · Modelle und Infrastruktur','AI · Models and infrastructure'),'Machine Room'],climate:[t('Erdsystem · Messungen und Szenarien','Earth system · Observations and scenarios'),t('Klima im Wandel','A changing climate')],health:[t('WHO und Weltbank','WHO and World Bank'),t('Gesundheit weltweit','Global health')]};
const [line,title]=titles[type],bar=doc.createElement('div'),more=doc.createElement('details'),h1=hero.querySelector('h1');
bar.className='od-heading';bar.setAttribute('translate','no');bar.innerHTML='<div><span>'+line+'</span></div>';
h1.textContent=title;bar.firstChild.append(h1);more.className='od-about';more.innerHTML='<summary translate="no">'+t('Daten & Hinweise','Data & guide')+'</summary>';
main.classList.add('od-main','od-'+type);hero.before(bar,more);
function collect(){const context=doc.querySelector('body > .ss-project-story');if(context)more.append(context)}
collect();window.addEventListener('load',collect,{once:true});
more.append(hero);if(type==='model')hero.removeAttribute('id');
const status=main.querySelector('.status,.statusline');if(status)more.prepend(status);
if(type==='climate'){
 const p=hero.querySelector('p');if(p){const a=[...p.querySelectorAll('a')];p.replaceChildren(...a)}
}
if(type==='health'){
 const nav=main.querySelector('.health-views');
 const description=main.querySelector('.note[role=status]');
 const describe=()=>{if(description&&nav.querySelector('[data-health-view=outbreaks][aria-pressed=true]')){
 description.setAttribute('translate','no');description.textContent=t('Die WHO veröffentlicht ausgewählte Meldungen. Mehrere können denselben Ausbruch betreffen.','WHO publishes selected notices. Several can refer to the same outbreak.')}
 else if(description){
    description.setAttribute('translate','no');
    description.textContent=nav.querySelector('[data-health-view=compare][aria-pressed=true]')?t('Die Tabelle zeigt zusätzlich die neuesten Werte pro Land. Sie können aus unterschiedlichen Jahren stammen.','The table also shows each country’s latest figures. These may refer to different years.'):t('Die Kennzahlen beziehen sich auf das gewählte Land. Für die Weltkarte können Sie unten eine Messgrösse auswählen.','The figures refer to your selected country. Choose an indicator for the world map below.')
   }};
 nav.addEventListener('click',describe);describe();if(nav){
   nav.setAttribute('translate','no');nav.setAttribute('aria-label',t('Themen','Themes'));
   nav.querySelectorAll('button').forEach((b,i)=>b.textContent=[t('WHO-Meldungen','WHO notices'),t('Länderprofil','Profile'),t('Vergleich','Compare')][i]);
 }
}
})();