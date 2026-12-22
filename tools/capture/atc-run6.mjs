import { start, out } from './atc-lib.mjs';
const {b,ctx,p} = await start();
await p.getByRole('button',{name:'5×',exact:true}).click();
await p.getByRole('button',{name:/Menu/}).click(); await p.getByText('Arrival control…').click(); await p.waitForTimeout(800);
await p.getByRole('button',{name:'Spawn arrival'}).click(); await p.waitForTimeout(500);
await p.getByRole('button',{name:'Close'}).click();
await p.locator('nav.tabs button',{hasText:'Arrivals'}).click();
const skip = new Set(['Locate','Voice OFF','Test…','Voice settings…','Departures','Arrivals','Radio','Operations','×','Hold','Continue']);
const acts = ()=>p.evaluate(()=>[...document.querySelectorAll('button')].filter(e=>e.offsetParent && e.getBoundingClientRect().left>1490 && e.getBoundingClientRect().top>100).map(e=>e.innerText.trim()).filter(a=>a));
let last='', n=0;
for (let i=0;i<70;i++){
  await p.waitForTimeout(2000);
  let a=(await acts()).filter(x=>!skip.has(x));
  if(!a.length){ const el=p.locator('[class*=strip], [class*=card]').filter({hasText:/Approach|Final|Landing|Cleared|Awaiting|Vacat|Taxi|Request/}).first(); if(await el.count()){ await el.click({position:{x:60,y:20}}).catch(()=>{}); await p.waitForTimeout(400); a=(await acts()).filter(x=>!skip.has(x)); } }
  const st=await p.evaluate(()=>{const t=document.body.innerText; const i=t.indexOf('Operations'); return t.slice(i+10,i+230).split('\n').filter(x=>x.trim()).slice(0,6).join(' | ')});
  const key=a.join('/')+st.replace(/\d+ kt|\d+ ft/g,'').slice(0,90);
  if(key!==last){ console.log(i, st.slice(0,150),'=>',JSON.stringify(a)); last=key; await p.screenshot({path:out+`z-arr-${String(n++).padStart(2,'0')}.png`}); }
  if(a.length){ await p.getByRole('button',{name:a[0],exact:true}).first().click().catch(()=>{}); await p.waitForTimeout(500); }
  if(/HANDLED[\s\S]{0,40}Arrivals\s*\n?\s*[1-9]/.test(await p.evaluate(()=>document.body.innerText))) {console.log('arrival handled'); break;}
  if(n>12) break;
}
// radar window
const [rp] = await Promise.all([ctx.waitForEvent('page',{timeout:8000}).catch(()=>null), p.getByRole('button',{name:'Radar',exact:true}).click()]);
if(rp){ await rp.waitForTimeout(4000); await rp.setViewportSize({width:1600,height:1000}); await rp.screenshot({path:out+'z-radar.png'}); console.log('radar url',rp.url()); console.log((await rp.evaluate(()=>document.body.innerText)).replace(/\n+/g,' | ').slice(0,600)); }
await b.close();
