import { start, out } from './atc-lib.mjs';
const {b,p} = await start();
await p.locator('select').selectOption({label:'+ 1'}); await p.waitForTimeout(300);
await p.getByRole('button',{name:'5×',exact:true}).click();
const skip = new Set(['Locate','Reject','Hold','Continue','Voice OFF','Test…','Voice settings…','Departures','Arrivals','Radio','Operations','×']);
const prio = ['Approve pushback','Approve taxi','Suggest route'];
const seen = new Set(); let lastSt='';
const acts = ()=>p.evaluate(()=>[...document.querySelectorAll('button')].filter(e=>e.offsetParent && e.getBoundingClientRect().left>1490 && e.getBoundingClientRect().top>100).map(e=>e.innerText.trim()).filter(a=>a));
const stateText = ()=>p.evaluate(()=>{const t=document.body.innerText; const i=t.indexOf('Operations'); const s=t.slice(i+10,i+300).split('\n').filter(x=>x.trim()); return s.slice(0,8).join(' | ')});
for (let i=0;i<90;i++){
  await p.waitForTimeout(2000);
  let a=(await acts()).filter(x=>!skip.has(x));
  if(!a.length){ const el=p.locator('[class*=strip], [class*=card]').filter({hasText:/Awaiting|Holding|Ready|Cleared|Line|Request|Taxi|Depart/}).first(); if(await el.count()){ await el.click({position:{x:60,y:20}}).catch(()=>{}); await p.waitForTimeout(400); a=(await acts()).filter(x=>!skip.has(x)); } }
  const st=(await stateText()).replace(/ | d+ | Locate/,' | Locate').slice(0,170); if(st!==lastSt){ console.log(i,st,'=>',JSON.stringify(a)); lastSt=st; }
  const key=a.join('/'); if(a.length && !seen.has(key)){ seen.add(key); await p.screenshot({path:out+`x-flow-${String(seen.size).padStart(2,'0')}.png`}); }
  if(a.length){ const pick=prio.find(x=>a.includes(x)) ?? a[0]; await p.getByRole('button',{name:pick,exact:true}).first().click().catch(()=>{}); await p.waitForTimeout(500);} 
  const body=await p.evaluate(()=>document.body.innerText); const m=body.match(/HANDLEDs*Departuress*(d+)/); if(m&&+m[1]>0){ console.log('handled departure'); break; }
}
await p.screenshot({path:out+'x-flow-end.png'});
await b.close();
