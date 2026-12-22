import { chromium } from 'playwright-core';
export const out='../../assets/screenshots/atc-original/';
export async function start(speed='5×'){
  const b = await chromium.launch({ executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe', headless:true });
  const ctx = await b.newContext({ viewport:{width:1920,height:1080} });
  const p = await ctx.newPage(); p.setDefaultTimeout(10000);
  await p.goto('http://localhost:9875/',{waitUntil:'domcontentloaded'}); await p.waitForTimeout(9000);
  return {b,ctx,p};
}
export const buttons = (p)=>p.evaluate(()=>[...document.querySelectorAll('button,select,input')].filter(e=>e.offsetParent).map(e=>(e.tagName==='INPUT'?'in:'+e.type+':'+e.placeholder:e.innerText.trim())).filter(Boolean));
