import { chromium } from 'playwright-core';
const OUT='../../assets/screenshots/original/';
const b = await chromium.launch({ executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe', headless:true });
const p = await (await b.newContext({ viewport:{width:1920,height:1080}, deviceScaleFactor:1 })).newPage();
async function go(route, dark, wait=3000){
  await p.goto('http://localhost:6982'+route,{waitUntil:'domcontentloaded'});
  await p.waitForTimeout(wait);
  const t = p.locator('button[aria-label="Toggle theme"]');
  if (await t.count()) {
    const title = await t.first().getAttribute('title');
    const isDark = /light/i.test(title||'');
    if (dark !== isDark) { await t.first().click(); await p.waitForTimeout(800); }
  }
}
const shot = async n => { await p.screenshot({path:OUT+n+'.png'}); console.log('ok',n); };
async function menuPick(menu, text, idx=0){
  await p.getByText(menu,{exact:true}).first().click(); await p.waitForTimeout(400);
  await p.getByText(text,{exact:true}).nth(idx).click(); await p.waitForTimeout(3500);
}
const simple = [
 ['plant-overview','/plant-overview'],['water-system','/water-system'],['turbine','/turbine'],['generator','/generator'],
 ['synchronization','/synchronization'],['electrical-grid','/electrical-grid'],['thermal-cooling','/thermal'],['alarms','/alarms'],
 ['maintenance-overview','/maintenance'],['failure-simulator','/maintenance/failure-simulator'],['reliability','/maintenance/reliability'],
 ['electricity-market','/electricity-market'],['market-performance','/energy-overview'],['grid-consumers','/grid-consumers'],
 ['solar-plant','/solar-plant'],['digital-twin-advanced','/digital-twin-advanced'],['interface-selection','/'],['cctv','/cctv']];
for (const [n,r] of simple){ await go(r,false); await shot('light-'+n); }
for (const [n,r] of [['plant-overview','/plant-overview'],['water-system','/water-system'],['synchronization','/synchronization'],['electrical-grid','/electrical-grid'],['thermal-cooling','/thermal'],['digital-twin-advanced','/digital-twin-advanced']]){ await go(r,true); await shot('dark-'+n); }
// 3D twin
await go('/digital-twin-3d',false,7000); await shot('light-3d-overview');
await go('/digital-twin-3d',true,7000); await shot('dark-3d-overview');
await go('/digital-twin-3d',false,7000);
try { await menuPick('View','Powerhouse',0); await menuPick('View','Cutaway',0); await shot('light-3d-powerhouse-cutaway'); } catch(e){console.log('3d pw',e.message.split('\n')[0]);}
try { await menuPick('View','Hydraulic',0); await shot('light-3d-hydraulic'); } catch(e){console.log('3d hyd',e.message.split('\n')[0]);}
try { await menuPick('View','Electrical',0); await shot('light-3d-electrical'); } catch(e){console.log('3d el',e.message.split('\n')[0]);}
await go('/digital-twin-3d/solar',false,8000); await shot('light-3d-solar');
await b.close();
