import { start, out } from './atc-lib.mjs';
const {b,ctx,p} = await start();
await p.getByRole('button',{name:'5×',exact:true}).click();
await p.getByRole('button',{name:/Menu/}).click(); await p.getByText('Arrival control…').click(); await p.waitForTimeout(800);
await p.getByRole('button',{name:'Spawn 3'}).click(); await p.waitForTimeout(500);
await p.getByRole('button',{name:'Close'}).click();
await p.locator('nav.tabs button',{hasText:'Arrivals'}).click();
const skip = new Set(['Locate','Voice OFF','Test…','Voice settings…','Departures','Arrivals','Radio','Operations','×','Hold','Continue','Go around','Cancel landing clearance','Continue approach','Reject']);
const prio = ['Cleared to land','Vacate via','Hand over to Ground','Suggest route','Approve taxi'];
const acts = ()=>p.evaluate(()=>[...document.querySelectorAll('button')].filter(e=>e.offsetParent && e.getBoundingClientRect().left>1490 && e.getBoundingClientRect().top>100).map(e=>e.innerText.trim()).filter(a=>a));
let radarDone=false, n=0, seen=new Set();
for (let i=0;i<110;i++){
  await p.waitForTimeout(2000);
  let a=(await acts()).filter(x=>!skip.has(x));
  if(!a.length){ const el=p.locator('[class*=strip], [class*=card]').filter({hasText:/Awaiting|Landing|Vacat|Taxi|Request|Runway|Cleared|Ground/}).first(); if(await el.count()){ await el.click({position:{x:60,y:20}}).catch(()=>{}); await p.waitForTimeout(400); a=(await acts()).filter(x=>!skip.has(x)); } }
  const st=await p.evaluate(()=>{const t=document.body.innerText; const i=t.indexOf('Operations'); return t.slice(i+10,i+260).split('\n').filter(x=>x.trim()).slice(0,6).join(' | ')});
  const phase=(st.match(/(Awaiting [A-Za-z ]+|Landing Cleared|Landing|Rolling Out|Vacating[A-Za-z ]*|Runway Vacated|Awaiting [A-Za-z ]+|Taxiing[A-Za-z ]*|Parked[A-Za-z ]*|Approach[A-Za-z ]*|Final[A-Za-z ]*)/)||[''])[0];
  const key=phase+a.join('/');
  if(!seen.has(key)){ seen.add(key); console.log(i,st.slice(0,160),'=>',JSON.stringify(a)); await p.screenshot({path:out+`w-arr-${String(n++).padStart(2,'0')}.png`}); }
  if(!radarDone && i>12){ radarDone=true; const [rp]=await Promise.all([ctx.waitForEvent('page',{timeout:8000}).catch(()=>null), p.getByRole('button',{name:'Radar',exact:true}).click()]); if(rp){ await rp.setViewportSize({width:1920,height:1080}); await rp.waitForTimeout(3500); await rp.screenshot({path:out+'w-radar.png'}); await rp.close(); } }
  const pick=prio.find(x=>a.includes(x)); if(pick){ await p.getByRole('button',{name:pick,exact:true}).first().click().catch(()=>{}); await p.waitForTimeout(500);} 
  if(n>16) break;
}
await b.close();
