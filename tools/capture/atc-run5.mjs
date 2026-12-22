import { start, out } from './atc-lib.mjs';
const {b,p} = await start();
await p.locator('select').selectOption({label:'+ 6'}); await p.waitForTimeout(300);
await p.getByRole('button',{name:'5×',exact:true}).click();
await p.waitForTimeout(30000);
await p.screenshot({path:out+'y-ground-busy.png'});
for (const t of ['Radio','Operations']) { await p.locator('nav.tabs button',{hasText:t}).click(); await p.waitForTimeout(800); await p.screenshot({path:out+`y-tab-${t}.png`}); }
await p.locator('nav.tabs button',{hasText:'Departures'}).click();
await p.getByRole('button',{name:/Menu/}).click(); await p.waitForTimeout(300);
await p.getByText('Arrival control…').click(); await p.waitForTimeout(1500);
await p.screenshot({path:out+'y-arrival-control.png'});
console.log('ARR dialog buttons:', JSON.stringify(await p.evaluate(()=>[...document.querySelectorAll('[role=dialog] button, .dialog button, .modal button, dialog button')].filter(e=>e.offsetParent).map(e=>e.innerText.trim()).filter(Boolean))));
console.log('ARR dialog text:', (await p.evaluate(()=>(document.querySelector('[role=dialog], .dialog, .modal, dialog')||document.body).innerText)).replace(/\n+/g,' | ').slice(0,900));
await b.close();
