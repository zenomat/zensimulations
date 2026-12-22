import { chromium } from 'playwright-core';
import fs from 'node:fs';
const B = 'http://localhost:4173/zensimulations';
const out = process.argv[2] ?? 'qa-output/';
fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const routes = ['/', '/projects/', '/projects/hydroelectric-power-plant-simulator/', '/projects/air-traffic-control-simulator/', '/engineering/', '/about/'];
const vps = { desktop: [1440, 900], tablet: [820, 1180], mobile: [390, 844] };
for (const [vn, [w, h]] of Object.entries(vps)) {
  for (const theme of ['light', 'dark']) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, colorScheme: theme });
    const p = await ctx.newPage();
    const errs = [], bad = [];
    p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
    p.on('pageerror', (e) => errs.push(String(e)));
    p.on('response', (r) => { if (r.status() >= 400) bad.push(r.status() + ' ' + r.url()); });
    for (const r of routes) {
      await p.goto(B + r, { waitUntil: 'networkidle' });
      await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } window.scrollTo(0, 0); });
      await p.waitForTimeout(400);
      const m = await p.evaluate(() => ({
        sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth,
        brokenImgs: [...document.images].filter((i) => i.complete && !i.naturalWidth).map((i) => i.src),
        h1: document.querySelector('h1')?.textContent?.slice(0, 40),
      }));
      const name = `${vn}-${theme}-${r === '/' ? 'home' : r.replace(/\//g, '_').replace(/^_|_$/g, '')}`;
      if (theme === 'light' || vn === 'desktop') await p.screenshot({ path: `${out}/${name}.png`, fullPage: true });
      if (m.sw > m.cw || m.brokenImgs.length) console.log('ISSUE', vn, theme, r, JSON.stringify(m));
    }
    console.log(vn, theme, 'console errors:', errs.length, errs.slice(0, 3), 'bad responses:', bad.slice(0, 5));
    await ctx.close();
  }
}
await b.close();
