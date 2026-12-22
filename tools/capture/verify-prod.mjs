// Verifies the production build served at BASE (default vite preview). Usage: node verify-prod.mjs [origin]
import { chromium } from 'playwright-core';
import fs from 'node:fs';
const ORIGIN = process.argv[2] ?? 'http://localhost:4173';
const BASE = ORIGIN + '/zensimulations/';
const routes = ['', 'projects/', 'projects/hydroelectric-power-plant-simulator/', 'projects/air-traffic-control-simulator/', 'engineering/', 'about/'];
const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
const p = await ctx.newPage();
const problems = [], external = new Set(), requests = new Set();
p.on('response', (r) => { if (r.status() >= 400) problems.push(`${r.status()} ${r.url()}`); });
p.on('request', (r) => { const u = new URL(r.url()); requests.add(u.pathname); if (u.origin !== ORIGIN) external.add(u.origin); });
p.on('console', (m) => { if (m.type() === 'error') problems.push('console: ' + m.text()); });
p.on('pageerror', (e) => problems.push('pageerror: ' + e));

// 1. every published image exists (full + thumbnail) for every registered screenshot id
const ids = [...fs.readFileSync('../../src/data/hydropower.ts', 'utf8').matchAll(/\{ id: '([^']+)'/g)].map((m) => ['hydropower', m[1]])
  .concat([...fs.readFileSync('../../src/data/atc.ts', 'utf8').matchAll(/\{ id: '([^']+)'/g)].map((m) => ['atc', m[1]]));
let imgOk = 0;
for (const [folder, id] of ids) for (const u of [`images/${folder}/${id}.webp`, `images/${folder}/thumbnails/${id}.webp`]) {
  const r = await ctx.request.get(BASE + u); if (r.ok() && (r.headers()['content-type'] ?? '').includes('image')) imgOk++; else problems.push(`image missing ${u} (${r.status()})`);
}
console.log(`images: ${imgOk} of ${ids.length * 2} files OK`);
for (const u of ['favicon.svg', 'og-image.png', 'robots.txt', 'sitemap.xml']) { const r = await ctx.request.get(BASE + u); if (!r.ok()) problems.push('missing ' + u); }

// 2. each route: loads, has h1, internal links resolve, anchors exist, no overflow
const seen = new Set();
for (const r of routes) {
  await p.goto(BASE + r, { waitUntil: 'networkidle' });
  const info = await p.evaluate(() => ({
    h1: document.querySelector('h1')?.textContent, title: document.title,
    links: [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')),
    anchors: [...document.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute('href').slice(1)),
    ids: [...document.querySelectorAll('[id]')].map((e) => e.id),
    broken: [...document.images].filter((i) => i.complete && !i.naturalWidth).length,
    overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
  }));
  if (!info.h1) problems.push(`no h1 on ${r}`);
  if (info.broken) problems.push(`${info.broken} broken images on ${r}`);
  if (info.overflow) problems.push(`horizontal overflow on ${r}`);
  for (const a of info.anchors) if (!info.ids.includes(a)) problems.push(`anchor #${a} missing on ${r}`);
  for (const l of info.links.filter((l) => !l.startsWith('#'))) {
    if (!l.startsWith('/zensimulations') && !/^(mailto:|https?:)/.test(l)) problems.push(`link without base path: ${l} on ${r}`);
    if (l.startsWith('/zensimulations') && !seen.has(l)) { seen.add(l); const rr = await ctx.request.get(ORIGIN + l); if (!rr.ok()) problems.push(`link ${l} -> ${rr.status()}`); }
  }
  console.log(`route /${r.padEnd(45)} h1="${info.h1?.slice(0, 40)}" links=${info.links.length}`);
}

// 3. click-through navigation
await p.goto(BASE, { waitUntil: 'networkidle' });
for (const name of ['Projects', 'Engineering', 'About', 'Home']) { await p.locator('nav[aria-label=Primary]').getByRole('link', { name, exact: true }).click(); await p.waitForTimeout(250); console.log('nav', name, '->', new URL(p.url()).pathname); }
await p.getByRole('link', { name: 'Projects' }).first().click();
for (const l of ['Read the case study']) { const n = await p.getByRole('link', { name: l }).count(); console.log(`projects page "${l}" links:`, n); }

// 4. galleries: open every item in the lightbox
for (const [route, expect] of [['projects/hydroelectric-power-plant-simulator/', 29], ['projects/air-traffic-control-simulator/', 16]]) {
  await p.goto(BASE + route, { waitUntil: 'networkidle' });
  const items = p.locator('.gallery-item .fig-btn'); const n = await items.count();
  if (n !== expect) problems.push(`gallery ${route}: ${n} items, expected ${expect}`);
  await items.first().scrollIntoViewIfNeeded(); await items.first().click(); await p.waitForSelector('.lightbox');
  let ok = 0; for (let i = 0; i < n; i++) { await p.waitForFunction(() => { const im = document.querySelector('.lb-stage img'); return im && im.complete && im.naturalWidth > 0; }, null, { timeout: 8000 }).then(() => ok++).catch(() => problems.push(`lightbox image ${i + 1} not loaded on ${route}`)); await p.keyboard.press('ArrowRight'); }
  await p.keyboard.press('Escape');
  console.log(`gallery ${route}: ${n} items, ${ok} viewer images loaded`);
}

// 5. theme + unknown route
await p.goto(BASE + 'does-not-exist/', { waitUntil: 'networkidle' }); console.log('unknown route h1:', await p.locator('h1').textContent());
console.log('requests to other origins:', [...external].length ? [...external] : 'none');
console.log(problems.length ? 'PROBLEMS:\n' + problems.join('\n') : 'NO PROBLEMS');
await b.close();
