// Converts curated originals (assets/screenshots/original and atc-original) to WebP for the site.
// Full size: 1920 px wide, near-lossless to keep small interface text crisp. Thumbnails: 640 px.
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const SRC = 'assets/screenshots/original';
const OUT = 'public/images/hydropower';
// published name <- original file (without .png)
const MAP = {
  'plant-overview': 'light-plant-overview',
  'water-system': 'light-water-system',
  'turbine-control': 'light-turbine',
  'generator-room': 'light-generator',
  'synchronization': 'light-synchronization',
  'electrical-grid': 'light-electrical-grid',
  'thermal-cooling': 'light-thermal-cooling',
  'alarms-events': 'light-alarms',
  'cctv-wall': 'light-cctv',
  'twin-advanced': 'light-digital-twin-advanced',
  'twin-3d-overview': 'light-3d-overview',
  'twin-3d-powerhouse': 'light-3d-powerhouse-cutaway',
  'twin-3d-hydraulic': 'light-3d-hydraulic',
  'twin-3d-electrical': 'light-3d-electrical',
  'twin-3d-solar': 'light-3d-solar',
  'maintenance-overview': 'light-maintenance-overview',
  'failure-simulator': 'light-failure-simulator',
  'reliability': 'light-reliability',
  'solar-plant': 'light-solar-plant',
  'electricity-market': 'light-electricity-market',
  'market-performance': 'light-market-performance',
  'grid-consumers': 'light-grid-consumers',
  'interface-selection': 'light-interface-selection',
  'dark-plant-overview': 'dark-plant-overview',
  'dark-electrical-grid': 'dark-electrical-grid',
  'dark-synchronization': 'dark-synchronization',
  'dark-thermal-cooling': 'dark-thermal-cooling',
  'dark-3d-overview': 'dark-3d-overview',
  'dark-twin-advanced': 'dark-digital-twin-advanced',
};
const ATC_MAP = Object.fromEntries([
  'atc-ground-overview','atc-gates-zoom','atc-gates-zoom-dark','atc-pushback-request','atc-taxi-route','atc-hold-short','atc-line-up','atc-takeoff',
  'atc-arrival-control','atc-arrivals-awaiting','atc-near-miss','atc-ground-handover','atc-radar','atc-radio','atc-trainer','atc-operations',
].map((n) => [n, n]));
ATC_MAP['atc-radio'] = 'atc-radio-redacted'; // channel frequencies blurred by scripts/redact-atc-radio.mjs

async function run(srcDir, outDir, map) {
  fs.mkdirSync(`${outDir}/thumbnails`, { recursive: true });
  let total = 0;
  for (const [out, src] of Object.entries(map)) {
    const input = path.join(srcDir, src + '.png');
    if (!fs.existsSync(input)) { console.warn('missing', input); continue; }
    const img = sharp(input);
    const meta = await img.metadata();
    await img.clone().resize({ width: Math.min(1920, meta.width) }).webp({ quality: 90, smartSubsample: false, effort: 5 }).toFile(`${outDir}/${out}.webp`);
    await img.clone().resize({ width: 640 }).webp({ quality: 82, effort: 5 }).toFile(`${outDir}/thumbnails/${out}.webp`);
    total += fs.statSync(`${outDir}/${out}.webp`).size;
  }
  console.log(outDir, 'full-size total', (total / 1048576).toFixed(1), 'MB');
}
await run(SRC, OUT, MAP);
await run('assets/screenshots/atc-original', 'public/images/atc', ATC_MAP);
