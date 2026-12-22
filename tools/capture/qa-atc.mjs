import { chromium } from 'playwright-core';
import * as __fs from 'node:fs'; __fs.mkdirSync('qa-output',{recursive:true});
const out='qa-output/';
const b = await chromium.launch({ executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe', headless:true });
for (const [name,w,h,theme] of [['d',1440,900,'light'],['m',390,844,'light'],['dd',1440,900,'dark']]) {
  const p = await (await b.newContext({ viewport:{width:w,height:h}, colorScheme:theme })).newPage();
  const errs=[],bad=[]; p.on('console',m=>{if(m.type()==='error')errs.push(m.text())}); p.on('response',r=>{if(r.status()>=400)bad.push(r.status()+' '+r.url())});
  await p.goto('http://localhost:4173/zensimulations/projects/air-traffic-control-simulator/',{waitUntil:'networkidle'});
  await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=700){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,50))}window.scrollTo(0,0)});
  const m=await p.evaluate(()=>({sw:document.documentElement.scrollWidth,cw:document.documentElement.clientWidth,broken:[...document.images].filter(i=>i.complete&&!i.naturalWidth).map(i=>i.src)}));
  console.log(name,'overflow',m.sw>m.cw,'broken',m.broken.length,'errors',errs.length,'bad',bad.length);
  if(name!=='m'){ await p.screenshot({path:out+`atc-fold-${name}.png`});
    for(const id of ['departures','arrivals','safety','software']){ await p.locator('#'+id).scrollIntoViewIfNeeded(); if(name==='d') await p.locator('#'+id).screenshot({path:out+`atc-${id}.png`}); } }
  if(name==='d'){ await p.locator('#gallery').scrollIntoViewIfNeeded(); await p.locator('.gallery-item .fig-btn').nth(13).click(); await p.waitForSelector('.lightbox'); console.log('lightbox', await p.locator('.lb-bar .count').textContent()); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight'); console.log('after right x2', await p.locator('.lb-bar .count').textContent()); await p.keyboard.press('Escape'); }
  await p.goto('http://localhost:4173/zensimulations/',{waitUntil:'networkidle'}); if(name==='d') await p.screenshot({path:out+'home-atc.png',fullPage:true});
}
await b.close();
