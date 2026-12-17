// Prints embedded image dimensions + external refs for each source HTML (no content dump).
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const slugs = [
  'christmas-carol-flyer-2x3-print',
  'christmas-carol-flyer-4x5-social',
  'christmas-carol-flyer-16x9-widescreen',
  'crossover-suya-night-flyer-16x9',
  'crossover-suya-night-flyer-2x3-print',
  'crossover-suya-night-flyer-4x5-social',
];

function jpegDims(b) {
  let o = 2;
  while (o + 9 <= b.length) {
    if (b[o] !== 0xff) { o++; continue; }
    const mk = b[o + 1];
    if (mk >= 0xc0 && mk <= 0xcf && mk !== 0xc4 && mk !== 0xc8 && mk !== 0xcc) {
      return `${b.readUInt16BE(o + 7)}x${b.readUInt16BE(o + 5)}`;
    }
    o += 2 + b.readUInt16BE(o + 2);
  }
  return '?';
}

for (const slug of slugs) {
  const p = join(root, '_source', slug + '.html');
  if (!existsSync(p)) { console.log(slug, 'MISSING'); continue; }
  const h = readFileSync(p, 'utf8');
  const imgs = [...h.matchAll(/data:image\/(jpeg|png);base64,([A-Za-z0-9+/=]+)/g)];
  console.log(`\n${slug}  htmlBytes=${Buffer.byteLength(h)}  images=${imgs.length}`);
  imgs.forEach((m, i) => {
    const b = Buffer.from(m[2].slice(0, 400000), 'base64');
    const dims = m[1] === 'jpeg' ? jpegDims(b) : `${b.readUInt32BE(16)}x${b.readUInt32BE(20)}`;
    console.log(`  [${i}] ${m[1]} dims=${dims} approxBytes=${Math.round(m[2].length * 0.75)}`);
  });
  const ext = [...new Set(h.match(/https?:\/\/[^"'\s)]+/g) || [])];
  console.log('  external:', ext.map((s) => s.slice(0, 100)));
}
