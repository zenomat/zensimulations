// Mimics GitHub Pages locally: serves ./dist under /<repo>/ with directory index files and 404.html, no SPA fallback.
// Usage: node scripts/serve-pages.mjs [port] [base]
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const port = Number(process.argv[2] ?? 4173);
const base = (process.argv[3] ?? '/zensimulations/').replace(/\/?$/, '/');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain' };
http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const send = (file, status = 200) => { res.writeHead(status, { 'Content-Type': types[path.extname(file)] ?? 'application/octet-stream' }); fs.createReadStream(file).pipe(res); };
  if (!p.startsWith(base)) { if (p + '/' === base) { res.writeHead(301, { Location: base }); return res.end(); } return send('dist/404.html', 404); }
  let f = path.join('dist', p.slice(base.length));
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) {
    if (!p.endsWith('/')) { res.writeHead(301, { Location: p + '/' }); return res.end(); }
    f = path.join(f, 'index.html');
  }
  fs.existsSync(f) ? send(f) : send('dist/404.html', 404);
}).listen(port, () => console.log(`serving dist at http://localhost:${port}${base}`));
