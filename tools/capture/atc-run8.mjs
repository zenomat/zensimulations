import { start, out } from './atc-lib.mjs';
const {b,ctx,p} = await start();
const menu = async (item)=>{ await p.getByRole('button',{name:/Menu/}).click(); await p.waitForTimeout(250); await p.getByText(item,{exact:false}).first().click(); await p.waitForTimeout(2500); };
// control panel
await menu('Control panel…'); await p.screenshot({path:out+'v-control-panel.png'});
console.log('CP:', (await p.evaluate(()=>(document.querySelector('[role=dialog], .dialog, .modal, dialog')||document.body).innerText)).replace(/\n+/g,' | ').slice(0,700));
await p.getByRole('button',{name:'Close'}).first().click().catch(()=>p.keyboard.press('Escape'));
// zoomed ground with traffic, dark theme
await p.locator('select').selectOption({label:'+ 6'}); await p.getByRole('button',{name:'5×',exact:true}).click();
await p.waitForTimeout(20000);
await p.mouse.move(740,600); for(let i=0;i<7;i++){ await p.mouse.wheel(0,-300); await p.waitForTimeout(150);} await p.waitForTimeout(800);
await p.screenshot({path:out+'v-zoom-gates.png'});
await p.getByRole('button',{name:'Pause',exact:true}).click().catch(()=>{});
await p.locator('button[title*=heme], button[aria-label*=heme]').first().click().catch(async()=>{ await p.locator('header button').nth(8).click(); });
await p.waitForTimeout(800); await p.screenshot({path:out+'v-dark-zoom.png'});
// help
const [hp]=await Promise.all([ctx.waitForEvent('page',{timeout:6000}).catch(()=>null), p.getByRole('button',{name:'Help',exact:true}).click()]);
await p.waitForTimeout(1500);
if(hp){ await hp.setViewportSize({width:1920,height:1080}); await hp.waitForTimeout(1500); await hp.screenshot({path:out+'v-help.png'}); console.log('help popup',hp.url()); await hp.close(); } else { await p.screenshot({path:out+'v-help.png'}); }
await b.close();
