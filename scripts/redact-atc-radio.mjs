// Blurs the four radio frequencies in the ATC radio panel capture. The unredacted original stays local and is not published.
import sharp from 'sharp';
const dir = 'assets/screenshots/atc-original/';
const buf = await sharp(dir + 'atc-radio.png').toBuffer();
const boxes = [[1684, 402, 50, 18], [1673, 429, 52, 18], [1648, 456, 50, 18], [1650, 483, 56, 18]];
const comps = [];
for (const [left, top, width, height] of boxes) {
  comps.push({ input: await sharp(buf).extract({ left, top, width, height }).blur(6).toBuffer(), left, top });
}
await sharp(buf).composite(comps).toFile(dir + 'atc-radio-redacted.png');
await sharp(dir + 'atc-radio-redacted.png').extract({ left: 1500, top: 370, width: 420, height: 140 }).resize({ width: 840 }).toFile(process.argv[2] ?? 'radio-crop.png');
console.log('redacted');
