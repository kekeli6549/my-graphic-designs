// Extracts every embedded photo from the 6 Sunday Service Wrapped HTML sources
// into png/sunday-service-wrapped-enhanced/clean_XXXX.jpg (+ logo), deduped by
// data-stitch-original-src. Usage: node extract-enhanced.mjs [--force]
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const force = process.argv.includes('--force');
const files = [
  'sunday-service-wrapped-worship-joy-4x5.html',
  'sunday-service-wrapped-word-music-2x3.html',
  'sunday-service-wrapped-fellowship-service-16x9.html',
  'sunday-service-wrapped-collage-7-4x5.html',
  'sunday-service-wrapped-collage-8-2x3.html',
  'sunday-service-wrapped-collage-9-16x9.html',
];
const outDir = join(root, 'png', 'sunday-service-wrapped-enhanced');
mkdirSync(outDir, { recursive: true });

// orig -> {file, b64}
const found = new Map();
for (const name of files) {
  const html = readFileSync(join(root, '_source', name), 'utf8');
  const re = /<img\b[^>]*>/gi;
  let m;
  while ((m = re.exec(html)) !== null) {
    const tag = m[0];
    const orig = (tag.match(/data-stitch-original-src="([^"]+)"/) || [])[1] || '';
    const srcM = tag.match(/src="data:image\/(?:jpeg|png);base64,([A-Za-z0-9+/=]+)"/);
    if (!orig || !srcM) continue;
    if (found.has(orig)) continue;
    const cleanM = orig.match(/clean_(\d+)\.jpg/);
    const isLogo = /uploads\//.test(orig);
    const outName = isLogo ? 'logo.jpg' : (cleanM ? `clean_${cleanM[1]}.jpg` : null);
    if (!outName) continue;
    found.set(orig, { file: outName, b64: srcM[1] });
  }
}

let written = 0, skipped = 0;
for (const [orig, info] of found) {
  const dest = join(outDir, info.file);
  if (existsSync(dest) && !force) { skipped++; continue; }
  const buf = Buffer.from(info.b64, 'base64');
  writeFileSync(dest, buf);
  written++;
  console.log('WROTE', info.file, Math.round(buf.length / 1024) + 'KB', '::', orig);
}
console.log(`done: ${found.size} unique images, ${written} written, ${skipped} skipped`);
