(()=>{
 function status(d){
  const age=(Date.now()-Date.parse(d.generated_at))/3600000;
  const names={temperature:'Temperature',co2:'CO₂',sea_ice:'Sea ice',ocean_heat:'Ocean heat',sea_level:'Sea level',regional:'Regional projections'};
  const sources={...d.source_status,sea_level:d.sea_level,regional:d.regional_status};
  const missing=Object.keys(names).filter(k=>sources[k]?.status!=='ok');
  const cached=missing.length>0;
  const updated=document.querySelector('#updated');
  updated.textContent=`Dashboard snapshot: ${new Date(d.generated_at).toLocaleString('en-GB',{timeZone:'UTC'})} UTC. ${age>48?'Snapshot update overdue. ':''}${cached?'Source checks need attention: '+missing.map(k=>names[k]).join(', ')+'. Previously retrieved values may be shown.':'Source checks succeeded.'} Retrieval dates are not measurement dates.`;
  updated.classList.toggle('data-warning',age>48||cached);
  const labels={temperature:['kTemp','NASA · annual change vs 1951–1980'],co2:['kCo2','NOAA · Mauna Loa annual mean'],sea_ice:['kIce','NSIDC · completed September mean'],ocean_heat:['kOcean','NOAA · annual ocean heat, upper 2,000 m']};
  const container=document.querySelector('#sourceRows');
  const previous=document.getElementById('measurement-status'),wasOpen=previous?.open;previous?.remove();
  const date=v=>v&&Number.isFinite(Date.parse(v))?new Date(v).toLocaleString('en-GB',{timeZone:'UTC'})+' UTC':'Not recorded';
  const details=document.createElement('details'),summary=document.createElement('summary');details.id='measurement-status';details.open=!!wasOpen;summary.textContent='Measurement periods and last successful source checks';details.append(summary);
  Object.entries(labels).forEach(([key,[id,label]])=>{
   const rows=d.series[key]||[],last=rows.at(-1),status=d.source_status?.[key];if(!last)return;
   const el=document.getElementById(id);const note=el?.nextElementSibling;if(note)note.textContent=`${label} · ${last.year}${key==='ocean_heat'?` · rank within ${rows[0].year}–${last.year}`:''}`;
   const p=document.createElement('p');p.textContent=`${label}: measurement years ${rows[0].year}–${last.year}. Last successful retrieval: ${date(status?.last_success)}. ${status?.status==='ok'?'Source check succeeded; new annual values depend on the publisher.':'Latest check did not succeed; retained values are not new measurements.'}`;
   if(status?.url){const a=document.createElement('a');a.href=status.url;a.textContent=' Download original data ↗';a.target='_blank';a.rel='noopener';p.append(a)}details.append(p);
  });
  for(const key of ['sea_level','regional']){const s=sources[key],r=s?.rows||[];const p=document.createElement('p');p.textContent=`${names[key]}. ${key==='regional'?'Model projections, not observations; see the selected scenario and period.':r.length?`Satellite record: ${Math.floor(r[0].year_decimal)}–${Math.floor(r.at(-1).year_decimal)}; individual samples are shown in the chart.`:'Measurement period unavailable.'} Last successful retrieval: ${date(s?.last_success)}. ${s?.status==='ok'?'Source check succeeded.':'Source check needs attention; retained values may be shown.'}`;details.append(p);}
  container.prepend(details);
 }
 window.addEventListener('climate-data-rendered',e=>status(e.detail));
 if(typeof DB!=='undefined'&&DB)status(DB);
})();
