(()=>{
const params=new URLSearchParams(location.search),de=(params.get('read')||params.get('lang'))==='de',t=(a,b)=>de?a:b,loc=t('de-CH','en-GB');
const fmt=(v,d=2)=>Number.isFinite(v)?v.toLocaleString(loc,{maximumFractionDigits:d}):'—',esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const design=`*{box-sizing:border-box}:host{display:block;margin:18px 0;font:16px/1.48 system-ui,sans-serif;color:#eaf5ff;--a:#91ebd5;--b:#91ccff;--line:#2a485c;min-width:0;max-width:100%}
 h2,h3,p{margin:0}h2{font:clamp(24px,2.2vw,36px)/1.15 Georgia,serif;letter-spacing:-.02em}h3{font-size:18px;line-height:1.24}.kicker{font:bold 12px/1.5 ui-monospace,monospace;text-transform:uppercase;letter-spacing:.105em;color:var(--a);margin-bottom:9px}
 article{border:1px solid var(--line);border-radius:11px;padding:clamp(15px,1.6vw,28px);min-width:0;background:radial-gradient(ellipse at right top,#17344780,transparent 64%),linear-gradient(120deg,#0c1e2e,#07131f)}
 .row{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px}.row>*{min-width:0}
 label,small,.note{font-size:14px;color:#bed0de;display:block}strong{color:#fff}button,select,input{box-sizing:border-box;max-width:100%;min-width:0;min-height:43px;font:inherit;font-size:16px;background:#0c2233;color:#e5f4fc;border-radius:6px;border:1px solid #46677d;padding:8px 11px;accent-color:var(--a)}input::placeholder{color:#aec2d1}button,select,input[type=range]{cursor:pointer}button:hover,button[aria-pressed=true]{color:#081925;background:var(--a)}:focus-visible{outline:3px solid #ffc179;outline-offset:3px}svg{display:block;width:100%;overflow:visible}a{color:var(--a)}.value{font:clamp(29px,2.8vw,45px)/1.15 Georgia,serif;color:var(--a);font-variant-numeric:lining-nums}.tools{display:flex;flex-wrap:wrap;gap:10px;margin:15px 0}.tools label{flex:1 1 132px;min-width:0}.tools select,.tools input{width:100%;display:block;margin-top:4px}.sep{border-top:1px solid var(--line);padding-top:12px;margin-top:14px}.num{font-variant-numeric:tabular-nums}.muted{color:#bed0de}
 @media(max-width:500px){.tools select{font-size:16px;padding:8px 4px}.tools label{flex-basis:118px}small,.note{font-size:13px}}`;
const mount=(node,html,css='',how='after')=>{const host=document.createElement('div');host.lang=t('de','en');host.setAttribute('translate','no');node[how](host);const root=host.attachShadow({mode:'open'});root.innerHTML='<style>'+design+css+'</style>'+html;return id=>root.getElementById(id)};

const node=document.querySelector('.climate-brief');if(!node)return;
const pick=t('Messreihe','Time series'),paths={ssp126:'SSP1–2.6',ssp245:'SSP2–4.5',ssp370:'SSP3–7.0',ssp585:'SSP5–8.5'},colors=['#8af0d4','#88c8ff','#f3c17d','#f79789'];
const meta={temperature:[t('Temperatur','Temperature'),'°C',t('NASA GISTEMP · Abweichung vom Mittel 1951–1980','NASA GISTEMP · Anomaly from the 1951–1980 mean')],co2:['CO₂','ppm','NOAA · Mauna Loa'],sea_ice:[t('Arktisches Meereis','Arctic sea ice'),t('Mio. km²','million km²'),t('NSIDC · Ausdehnung im September','NSIDC · September extent')]};
const $=mount(node,`<div class="duo"><article><div class="kicker">01　/　${t('Messungen','Observations')}</div><h2>${t('Klimazeitreise','Climate timeline')}</h2>
<div class="tools"><label>${pick}<select id="obs-kind">${Object.entries(meta).map(([key,[name]])=>'<option value="'+key+'">'+name+'</option>').join('')}</select></label><label>${t('Zeitraum','Period')}<select id="obs-span"><option value="all">${t('Alle Jahre','All years')}</option><option value="30">${t('Letzte 30 Jahre','Last 30 years')}</option><option value="10">${t('Letzte 10 Jahre','Last 10 years')}</option></select></label></div>
<div class="row"><output class="value" id="obs-val"></output><strong id="obs-date"></strong></div><small id="obs-ref"></small>
<div id="obs-plot"></div><input type="range" id="obs-year" min="0" aria-label="${t('Messjahr','Observation year')}"><div id="obs-labels" class="row note"></div><div id="obs-ctrl"><button id="obs-prev" aria-label="${t('Vorheriger Messwert','Previous reading')}">←</button><button id="obs-run"></button><button id="obs-next" aria-label="${t('Nächster Messwert','Next reading')}">→</button></div><p class="note sep" id="obs-diff"></p></article>
<article><div class="kicker" style="color:var(--b)">02　/　CMIP6 · ${t('Szenarien','Scenarios')}</div><h2>${t('Tage ab 35 °C pro Jahr','Days at or above 35 °C per year')}</h2>
<div class="tools"><label>${t('Land','Country')}<select id="heat-place"></select></label><label>${t('Zeitraum','Period')}<select id="heat-time"></select></label></div><p class="note">${t('Landesmittel · Punkt = Median, Linie = mittlere 80 % der Modelle','Country average · Dot = median, line = middle 80% of models')}</p>
<div id="heat-bands" aria-live="polite"></div><p id="heat-scope" class="note sep"></p><small>${t('Weltbank · Klimaszenarien, keine lokale Wetterprognose.','World Bank · Climate scenarios, not a local weather forecast.')}</small></article></div>`,
`#obs-labels{display:flex;justify-content:space-between} .duo{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}#obs-plot{margin:14px 3px 0;height:168px;cursor:crosshair;touch-action:pan-y}#obs-plot svg{height:100%}#obs-year{width:100%;min-height:24px;padding:0;margin:6px 0 0}#heat-bands{margin:13px 0}.band{margin:13px 0 18px}.rail{position:relative;height:5px;background:#2e4456;margin:10px 6px}.rail i{position:absolute;height:100%;border-radius:5px}.rail em{position:absolute;top:-5px;width:15px;height:15px;border-radius:50%;border:2px solid #0a1929;transform:translateX(-50%)}@media(max-width:960px){.duo{grid-template-columns:100%}}
#obs-plot{background:linear-gradient(180deg,#142e3d4d,#08152214);border-radius:5px}
#obs-date{font:500 31px/1.15 Georgia,serif;color:#ffda9b;font-variant-numeric:tabular-nums}
#obs-val{font-size:clamp(25px,3.2vw,38px)}#obs-year{cursor:pointer;min-height:32px}
#obs-ctrl{display:flex;gap:8px;align-items:center;margin:10px 0 0}
#obs-ctrl button{flex:0 0 44px;min-height:44px;padding:6px}
#obs-ctrl #obs-run{flex:1 1 auto;font-weight:600;background:#98eed6;color:#061723}
#obs-ctrl button:disabled{opacity:.5;cursor:default}
#obs-ref{min-height:22px}
.duo article{border-radius:12px;background:radial-gradient(ellipse at 15% 0%,#103a48aa,transparent 48%),#0a1725}
.duo article:nth-child(2){background:radial-gradient(ellipse at 85% 0%,#223c60aa,transparent 48%),#0a1725}
@media(max-width:540px){.duo article{padding:14px}.duo article:first-child .tools{display:grid;grid-template-columns:1fr 1fr;gap:8px}.duo select{min-width:0;width:100%;font-size:15px;padding:7px 4px}.duo .tools label{min-width:0}.duo article:first-child .tools label{flex-basis:120px}#obs-plot{height:142px}#obs-date{font-size:25px}}
`,'before');
let db,rows=[];
const chartHost=$('obs-kind').getRootNode().host;
document.querySelector('main .kpis').before(chartHost);
const play=$('obs-run'),slider=$('obs-year');let ticker;
function stop(){
 clearInterval(ticker);ticker=0;play.textContent=t('▶ Zeitreise','▶ Play years');play.setAttribute('aria-pressed','false')
}
function stepYear(n){slider.value=Number(slider.value)+n;slider.oninput?.()}
play.onclick=()=>{
 if(ticker){stop();return}
 if(rows.length<2)return;
 if(slider.value===slider.max){slider.value=0;stepYear(0)}
 play.textContent=t('Ⅱ Pause','Ⅱ Pause');play.setAttribute('aria-pressed','true');
 ticker=setInterval(()=>{stepYear(1);if(slider.value===slider.max)stop()},Math.max(130,Math.min(850,16000/rows.length)))
};
$('obs-prev').onclick=()=>{stop();stepYear(-1)};
$('obs-next').onclick=()=>{stop();stepYear(1)};
slider.addEventListener('input',stop);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
new IntersectionObserver(([e])=>{if(!e.isIntersecting)stop()}).observe(chartHost);
stop();

function update(){
 stop();
 const key=$('obs-kind').value,span=$('obs-span').value;
 rows=(db.series[key]||[]).filter(r=>Number.isFinite(r.value)&&Number.isInteger(r.year)).sort((a,b)=>a.year-b.year);
 if(span!=='all'&&rows.length)rows=rows.filter(r=>r.year>rows.at(-1).year-Number(span));
 const range=$('obs-year');range.disabled=!rows.length;play.disabled=rows.length<2;$('obs-prev').disabled=$('obs-next').disabled=true;range.max=Math.max(0,rows.length-1);range.value=range.max;
 $('obs-ref').textContent=meta[key][2];$('obs-plot').onpointermove=$('obs-plot').onclick=null;range.oninput=null;$('obs-plot').replaceChildren();$('obs-labels').replaceChildren();$('obs-diff').textContent='';
 if(!rows.length){$('obs-date').textContent='';$('obs-val').textContent=t('Keine Daten','No data');return}
 const first=rows[0].year,last=rows.at(-1).year,vs=rows.map(r=>r.value),min=Math.min(...vs),max=Math.max(...vs),x=r=>6+465*(r.year-first)/(last-first||1),y=r=>146-128*(r.value-min)/(max-min||1);
 const path=rows.map((r,i)=>(i&&r.year===rows[i-1].year+1?'L':'M')+x(r)+','+y(r)).join(' ');
 $('obs-plot').innerHTML='<svg aria-hidden="true" viewBox="0 0 480 160" preserveAspectRatio="none">'+[18,50,82,114,146].map(c=>'<path d="M5 '+c+'H475" stroke="#335567" stroke-dasharray="4 5"/>').join('')+(min<0&&max>0?'<path stroke="#ffd394" stroke-opacity=".75" stroke-dasharray="6 3" d="M5 '+y({value:0})+'H475"/><text font-size="14" fill="#ffe3b2" x="9" y="'+(y({value:0})-5)+'">0</text>':'')+'<path fill="none" stroke="#91ebd5"  stroke-width="2.7" vector-effect="non-scaling-stroke" d="'+path+'"/><path id="guide" stroke="#fbd097" stroke-dasharray="4 3"/><circle id="mark" r="6" fill="#ffdb9c" stroke="#092032" stroke-width="2"/></svg>';
 $('obs-labels').innerHTML='<span>'+first+'</span><span>'+last+'</span>';
 const show=()=>{$('obs-prev').disabled=range.value==='0';$('obs-next').disabled=range.value===range.max;const r=rows[+range.value];$('guide').setAttribute('d','M'+x(r)+' 6V153');$('mark').setAttribute('cx',x(r));$('mark').setAttribute('cy',y(r));$('obs-val').textContent=(key==='temperature'&&r.value>0?'+':'')+fmt(r.value)+' '+meta[key][1];$('obs-date').textContent=r.year;range.setAttribute('aria-valuetext',r.year+' · '+$('obs-val').textContent);$('obs-diff').textContent=t('Spanne der Jahreswerte','Range of annual values')+' · '+fmt(min)+' – '+fmt(max)+' '+meta[key][1]+' · '+rows.length+t(' Messjahre',' years of data')};
 range.oninput=show;
 const seek=ev=>{if(ev.type==="pointermove"&&(ticker||ev.pointerType==="touch"))return;stop();const rect=$('obs-plot').getBoundingClientRect(),at=(ev.clientX-rect.left)*480/rect.width,i=rows.reduce((m,v,j)=>Math.abs(x(v)-at)<Math.abs(x(rows[m])-at)?j:m,0);if(+range.value!==i){range.value=i;show()}};
 $('obs-plot').onpointermove=seek;$('obs-plot').onclick=seek;show();
}
function scenario(){
 const place=db.countries.find(x=>x.iso3===$('heat-place').value),time=$('heat-time').value;
 const bands=Object.keys(paths).map(key=>place?.heat_scenarios?.[key]?.[time]).map(r=>r&&[r.p10,r.median,r.p90].every(Number.isFinite)&&r.p10>=0&&r.p10<=r.median&&r.median<=r.p90?r:null);
 const max=Math.max(1,...bands.map(r=>r?.p90??0)),percent=x=>(100*x/max)+'%';
 $('heat-bands').innerHTML=bands.map((r,i)=>'<div class="band"><div class="row"><strong>'+Object.values(paths)[i]+'</strong>'+(r?'<span class="num"><b style="color:'+colors[i]+'">'+fmt(r.median)+'</b>　<small style="display:inline">'+fmt(r.p10)+' – '+fmt(r.p90)+'</small></span>':'—')+'</div><div class="rail">'+(r?'<i style="background:'+colors[i]+';left:'+percent(r.p10)+';width:'+percent(r.p90-r.p10)+'"></i><em style="background:'+colors[i]+';left:'+percent(r.median)+'"></em>':'')+'</div></div>').join('');
 $('heat-scope').textContent=t('Gemeinsame Skala','Common scale')+' · 0 – '+fmt(max)+(max===1?t(' Tag pro Jahr.',' day per year.'):t(' Tage pro Jahr.',' days per year.'));
}
function init(d){
 if(de){
 const words={kTemp:['Globale Temperatur','NASA · Abweichung gegenüber 1951–1980','temperature'],kCo2:['CO₂ in der Atmosphäre','NOAA · Jahresmittel Mauna Loa','co2'],kIce:['Arktisches Meereis','NSIDC · Septembermittel','sea_ice'],kOcean:['Wärmeinhalt der Ozeane','NOAA · Rang ab 2005 · 0–2’000 m','ocean_heat'],kSea:['Meeresspiegel seit 1993','','sea_level']};
 for(const [id,[title,desc,key]] of Object.entries(words)){
 const el=document.getElementById(id);if(!el)continue;
 const label=el.previousElementSibling;label.setAttribute('translate','no');label.textContent=title;
 if(id==='kIce'&&Number.isFinite(d.latest?.sea_ice?.value))el.textContent=fmt(d.latest.sea_ice.value)+' Mio. km²';
 const stamp=el.parentElement.querySelector('.retrieval');
 if(stamp){
   const feed=id==='kSea'?d.sea_level:d.source_status?.[key],instant=Date.parse(feed?.last_success);
   stamp.setAttribute('translate','no');
   stamp.textContent=(Number.isFinite(instant)?'Zuletzt geprüft am '+new Date(instant).toLocaleString('de-CH',{timeZone:'UTC',dateStyle:'medium',timeStyle:'short'})+' UTC':'Prüfzeit fehlt')+(feed?.status==='ok'?'':' · Aktualisierung ausstehend');
 }
 const cap=el.nextElementSibling;
 if(id==='kSea'&&cap&&d.sea_level?.rows?.length){
 const year=Math.floor(d.sea_level.rows.at(-1).year_decimal);if(Number.isFinite(year)){cap.setAttribute('translate','no');cap.textContent='NASA/JPL · '+year+' gegenüber dem Mittel von 1993'}
 }
 if(desc&&cap&&d.latest?.[key]?.year){cap.setAttribute('translate','no');cap.textContent=desc+' · '+d.latest[key].year}
 }
}
db=d;const a=$('heat-place'),old=a.value||'CHE',b=$('heat-time'),was=b.value||'2040-2059';
 const names=new Intl.DisplayNames([loc],{type:'region'}),iso={"ABW": "AW", "AFG": "AF", "AGO": "AO", "ALB": "AL", "AND": "AD", "ARE": "AE", "ARG": "AR", "ARM": "AM", "ASM": "AS", "ATG": "AG", "AUS": "AU", "AUT": "AT", "AZE": "AZ", "BDI": "BI", "BEL": "BE", "BEN": "BJ", "BFA": "BF", "BGD": "BD", "BGR": "BG", "BHR": "BH", "BHS": "BS", "BIH": "BA", "BLR": "BY", "BLZ": "BZ", "BMU": "BM", "BOL": "BO", "BRA": "BR", "BRB": "BB", "BRN": "BN", "BTN": "BT", "BWA": "BW", "CAF": "CF", "CAN": "CA", "CHE": "CH", "CHL": "CL", "CHN": "CN", "CIV": "CI", "CMR": "CM", "COD": "CD", "COG": "CG", "COL": "CO", "COM": "KM", "CPV": "CV", "CRI": "CR", "CUB": "CU", "CYM": "KY", "CYP": "CY", "CZE": "CZ", "DEU": "DE", "DJI": "DJ", "DMA": "DM", "DNK": "DK", "DOM": "DO", "DZA": "DZ", "ECU": "EC", "EGY": "EG", "ERI": "ER", "ESP": "ES", "EST": "EE", "ETH": "ET", "FIN": "FI", "FJI": "FJ", "FRA": "FR", "FRO": "FO", "FSM": "FM", "GAB": "GA", "GBR": "GB", "GEO": "GE", "GHA": "GH", "GIN": "GN", "GMB": "GM", "GNB": "GW", "GNQ": "GQ", "GRC": "GR", "GRD": "GD", "GRL": "GL", "GTM": "GT", "GUM": "GU", "GUY": "GY", "HND": "HN", "HRV": "HR", "HTI": "HT", "HUN": "HU", "IDN": "ID", "IMN": "IM", "IND": "IN", "IRL": "IE", "IRN": "IR", "IRQ": "IQ", "ISL": "IS", "ITA": "IT", "JAM": "JM", "JOR": "JO", "JPN": "JP", "KAZ": "KZ", "KEN": "KE", "KGZ": "KG", "KHM": "KH", "KIR": "KI", "KNA": "KN", "KOR": "KR", "KWT": "KW", "LAO": "LA", "LBN": "LB", "LBR": "LR", "LBY": "LY", "LCA": "LC", "LIE": "LI", "LKA": "LK", "LSO": "LS", "LTU": "LT", "LUX": "LU", "LVA": "LV", "MAR": "MA", "MCO": "MC", "MDA": "MD", "MDG": "MG", "MDV": "MV", "MEX": "MX", "MHL": "MH", "MKD": "MK", "MLI": "ML", "MLT": "MT", "MMR": "MM", "MNE": "ME", "MNG": "MN", "MNP": "MP", "MOZ": "MZ", "MRT": "MR", "MUS": "MU", "MWI": "MW", "MYS": "MY", "NAM": "NA", "NCL": "NC", "NER": "NE", "NGA": "NG", "NIC": "NI", "NLD": "NL", "NOR": "NO", "NPL": "NP", "NRU": "NR", "NZL": "NZ", "OMN": "OM", "PAK": "PK", "PAN": "PA", "PER": "PE", "PHL": "PH", "PLW": "PW", "PNG": "PG", "POL": "PL", "PRI": "PR", "PRK": "KP", "PRT": "PT", "PRY": "PY", "PYF": "PF", "QAT": "QA", "ROU": "RO", "RUS": "RU", "RWA": "RW", "SAU": "SA", "SDN": "SD", "SEN": "SN", "SGP": "SG", "SLB": "SB", "SLE": "SL", "SLV": "SV", "SMR": "SM", "SOM": "SO", "SRB": "RS", "SSD": "SS", "STP": "ST", "SUR": "SR", "SVK": "SK", "SVN": "SI", "SWE": "SE", "SWZ": "SZ", "SYC": "SC", "SYR": "SY", "TCA": "TC", "TCD": "TD", "TGO": "TG", "THA": "TH", "TJK": "TJ", "TKM": "TM", "TLS": "TL", "TON": "TO", "TTO": "TT", "TUN": "TN", "TUR": "TR", "TUV": "TV", "TZA": "TZ", "UGA": "UG", "UKR": "UA", "URY": "UY", "USA": "US", "UZB": "UZ", "VCT": "VC", "VEN": "VE", "VGB": "VG", "VIR": "VI", "VNM": "VN", "VUT": "VU", "WSM": "WS", "XKX": "XK", "YEM": "YE", "ZAF": "ZA", "ZMB": "ZM", "ZWE": "ZW"},nm=c=>iso[c.iso3]?names.of(iso[c.iso3]):c.name;
 a.replaceChildren(...d.countries.filter(c=>c.heat_scenarios).sort((x,y)=>nm(x).localeCompare(nm(y),loc)).map(c=>new Option(nm(c),c.iso3)));a.value=old;if(a.selectedIndex<0)a.selectedIndex=0;
 b.replaceChildren(...d.heat_metadata.periods.map(k=>new Option(k.replace('-','–'),k)));b.value=was;if(b.selectedIndex<0)b.selectedIndex=0;
 $('obs-kind').onchange=$('obs-span').onchange=update;a.onchange=b.onchange=scenario;update();scenario();
}
window.addEventListener('climate-data-rendered',ev=>init(ev.detail));if(typeof DB!=='undefined'&&DB)init(DB);
})()