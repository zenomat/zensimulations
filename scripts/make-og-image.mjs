// Generates public/og-image.png (1200x630) from the plant overview screenshot.
import sharp from 'sharp';
const shot = await sharp('assets/screenshots/original/light-plant-overview.png').resize({ width: 760 }).png().toBuffer();
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
<rect width="1200" height="630" fill="#0f1a2c"/>
<g transform="translate(64 70)"><rect width="44" height="44" rx="8" fill="#16263f" stroke="#2a3d5c"/>
<path d="M11 14h22M11 31h22" stroke="#e8eef6" stroke-width="3.4" stroke-linecap="round" fill="none"/>
<path d="M32 14C22 14 25 22.5 22 22.5S15 31 14 31" stroke="#7fb3e6" stroke-width="3.4" stroke-linecap="round" fill="none"/></g>
<text x="124" y="102" font-family="Segoe UI, Arial, sans-serif" font-size="28" font-weight="600" fill="#e8eef6">ZenSimulations</text>
<text x="64" y="270" font-family="Segoe UI, Arial, sans-serif" font-size="56" font-weight="600" fill="#e8eef6">Engineering the Virtual.</text>
<text x="64" y="340" font-family="Segoe UI, Arial, sans-serif" font-size="56" font-weight="600" fill="#e8eef6">Understanding the Real.</text>
<text x="64" y="410" font-family="Segoe UI, Arial, sans-serif" font-size="24" fill="#a9b9cf">Independent engineering and simulation projects</text>
<text x="64" y="445" font-family="Segoe UI, Arial, sans-serif" font-size="24" fill="#a9b9cf">by Zeno Mateescu, Oslo</text>
</svg>`;
await sharp(Buffer.from(svg)).composite([{ input: shot, left: 440, top: 190 }]).png().toFile('public/og-image.png');
console.log('og-image.png written');
