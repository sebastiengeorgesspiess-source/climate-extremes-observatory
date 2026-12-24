(()=>{
  const key=document.body.dataset.observatory;
  if(!key)return;
  const configs={
    climate:{page:'04 · Physical climate',evidence:'Observed + scenario-conditioned',coverage:'Global · 1880–2100',source:'NASA · NOAA · NSIDC · CMIP6',citation:'Sebastien Spiess. Climate Extremes & Earth System Observatory. Physical climate evidence view.',status:'/climate/api/health',data:'/climate/api/export.json'},
  };
  const c=configs[key];if(!c)return;
  const identity=document.querySelector('.ss-id span');if(identity)identity.textContent='Independent data systems';
  const pagecode=document.querySelector('.ss-pagecode');if(pagecode)pagecode.textContent=c.page;
  const selectors='.kpi,.metric,.fact,.quality-grid,.amr-grid,.stat,.value';
  const pending=[...new Set([...document.querySelectorAll(selectors)].flatMap(root=>[root,...root.querySelectorAll('*')]))].filter(el=>el.children.length===0&&el.textContent.trim()==='—');
  pending.forEach(el=>{el.textContent='Loading…';el.classList.add('ss-data-pending')});
  const settle=(label,klass)=>pending.filter(el=>el.textContent.trim()==='Loading…').forEach(el=>{el.textContent=label;el.classList.remove('ss-data-pending');el.classList.add(klass)});
  const bar=document.createElement('div');bar.className='ss-trustbar';bar.setAttribute('aria-label','Data provenance summary');
  bar.innerHTML=`<span class="ss-live">● <b id="ssSourceState">Checking source</b></span><span>Evidence <b>${c.evidence}</b></span><span>Coverage <b>${c.coverage}</b></span><span>Sources <b>${c.source}</b></span><span id="ssUpdated">Last retrieval <b>checking…</b></span><span class="ss-trust-actions"><button type="button" id="ssCopyView">Copy view</button><button type="button" id="ssCopyCitation">Copy citation</button><a href="${c.data}">Download data</a><a href="${c.methods||'/about/'}">Methods</a></span>`;
  const ribbon=document.querySelector('.ss-ribbon');ribbon?.insertAdjacentElement('afterend',bar);
  window.dispatchEvent(new Event('observatory:trust-ready'));
  const flash=(el,label)=>{const old=el.textContent;el.textContent=label;setTimeout(()=>el.textContent=old,1400)};
  document.getElementById('ssCopyView').addEventListener('click',async e=>{try{await navigator.clipboard.writeText(location.href);flash(e.currentTarget,'Copied')}catch{flash(e.currentTarget,'Copy failed')}});
  document.getElementById('ssCopyCitation').addEventListener('click',async e=>{try{await navigator.clipboard.writeText(`${c.citation} ${location.href} (accessed ${new Date().toISOString().slice(0,10)}).`);flash(e.currentTarget,'Copied')}catch{flash(e.currentTarget,'Copy failed')}});
  const updated=document.getElementById('ssUpdated'),state=document.getElementById('ssSourceState');
  fetch(`${c.status}${c.status.includes('?')?'&':'?'}_=${Date.now()}`,{cache:'no-store'}).then(r=>{if(!r.ok)throw Error(r.status);return r.json()}).then(d=>{state.textContent='Source available';const raw=d.last_update||d.updated_at||d.database_updated||d.timestamp;updated.innerHTML=raw?`Last retrieval <b>${new Date(typeof raw==='number'?raw*1000:raw).toISOString().replace('T',' ').slice(0,16)} UTC</b>`:'Status <b>endpoint verified</b>';setTimeout(()=>settle('Not reported','ss-data-unavailable'),5000)}).catch(()=>{state.textContent='Source unavailable';updated.innerHTML='Status <b>retrieval failed</b>';settle('Source unavailable','ss-data-unavailable')});
})();
