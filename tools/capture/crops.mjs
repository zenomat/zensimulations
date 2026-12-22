import { chromium } from 'playwright-core';
import * as __fs from 'node:fs'; __fs.mkdirSync('qa-output',{recursive:true});
const out='qa-output/';
const b = await chromium.launch({ executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe', headless:true });
const p = await (await b.newContext({ viewport:{width:1280,height:800}, colorScheme:'light' })).newPage();
await p.goto('http://localhost:4173/zensimulations/',{waitUntil:'networkidle'});
await p.screenshot({path:out+'c-home-fold.png'});
await p.goto('http://localhost:4173/zensimulations/projects/hydroelectric-power-plant-simulator/',{waitUntil:'networkidle'});
await p.screenshot({path:out+'c-hydro-fold.png'});
for (const id of ['architecture','connectivity','scenarios','software','roadmap']) {
  await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=800){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,40))}});
  await p.locator('#'+id).screenshot({path:out+`c-${id}.png`});
}
await b.close();
