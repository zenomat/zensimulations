// Static routing for GitHub Pages.
// GitHub Pages cannot rewrite unknown URLs to index.html, so after the build every known route gets its own
// index.html (with route-specific title and description), and 404.html is the app shell for anything else.
// Direct links such as /<repo>/projects/hydroelectric-power-plant-simulator/ therefore load without a 404.
import fs from 'node:fs';
import path from 'node:path';

const dist = 'dist';
const base = (process.env.BASE_PATH ?? '/zensimulations/').replace(/\/?$/, '/');
const origin = (process.env.SITE_ORIGIN ?? '').replace(/\/$/, ''); // e.g. https://USERNAME.github.io
const site = origin + base.replace(/\/$/, '');

const routes = [
  { path: '', title: null, description: null },
  { path: 'projects', title: 'Projects', description: 'Independent simulation projects by ZenSimulations: a hydroelectric power plant simulator and an air traffic control simulator.' },
  { path: 'projects/hydroelectric-power-plant-simulator', title: 'Hydroelectric Power Plant Simulator', description: 'Engineering case study of an independent hydroelectric power plant simulator: Francis turbines, electrical synchronisation, 2D and 3D digital twins, thermal models and an OPC UA interface, built with C#, .NET and Blazor.' },
  { path: 'projects/air-traffic-control-simulator', title: 'Air Traffic Control Simulator', description: 'Engineering case study of an independent air traffic control simulator for Oslo Gardermoen: ground, tower and radar positions, taxi routing on OpenStreetMap data, radio phraseology, optional voice recognition, built with C#, .NET and Blazor WebAssembly.' },
  { path: 'engineering', title: 'Engineering approach', description: 'How ZenSimulations models complex systems: separation of simulation and interface, deterministic engines, industrial interoperability, failure scenarios and honest limits.' },
  { path: 'about', title: 'About', description: 'Zeno Mateescu is a senior software engineer in Oslo working across software development, industrial automation, energy systems, aviation and simulation.' },
];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const shell = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

function render(r) {
  const url = `${site}/${r.path ? r.path + '/' : ''}`;
  let h = shell.replaceAll('__SITE__/og-image.png', `${site}/og-image.png`).replaceAll('__SITE__/', url);
  if (r.title) {
    const full = `${r.title} | ZenSimulations`;
    h = h
      .replace(/<title>.*?<\/title>/, () => `<title>${esc(full)}</title>`)
      .replace(/(<meta name="description" content=")[^"]*"/, (_m, a) => `${a}${esc(r.description)}"`)
      .replace(/(<meta property="og:title" content=")[^"]*"/, (_m, a) => `${a}${esc(full)}"`)
      .replace(/(<meta property="og:description" content=")[^"]*"/, (_m, a) => `${a}${esc(r.description)}"`);
  }
  return h;
}

for (const r of routes) {
  const dir = path.join(dist, r.path);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), render(r));
}
fs.writeFileSync(path.join(dist, '404.html'), render(routes[0]));
fs.writeFileSync(path.join(dist, '.nojekyll'), '');
const urls = routes.map((r) => `  <url><loc>${site}/${r.path ? r.path + '/' : ''}</loc></url>`).join('\n');
fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
console.log(`postbuild: ${routes.length} route pages, 404.html, sitemap.xml (base ${base})`);
