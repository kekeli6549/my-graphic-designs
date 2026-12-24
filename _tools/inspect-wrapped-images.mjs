// Lists unique data-stitch-original-src values in the 6 Wrapped HTML sources.
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const files = [
  'sunday-service-wrapped-worship-joy-4x5.html',
  'sunday-service-wrapped-word-music-2x3.html',
  'sunday-service-wrapped-fellowship-service-16x9.html',
  'sunday-service-wrapped-collage-7-4x5.html',
  'sunday-service-wrapped-collage-8-2x3.html',
  'sunday-service-wrapped-collage-9-16x9.html',
];

const seen = new Map();
for (const name of files) {
  const html = readFileSync(join(root, '_source', name), 'utf8');
  for (const m of html.matchAll(/data-stitch-original-src="([^"]+)"/g)) {
    const v = m[1];
    if (!seen.has(v)) seen.set(v, []);
    seen.get(v).push(name);
  }
}
console.log('unique original-src:', seen.size);
for (const [k, v] of seen) console.log(k, '::', v.length, 'uses');
const cleans = [...new Set([...seen.keys()]
  .map((k) => { const mm = k.match(/clean_(\d+)\.jpg/); return mm ? mm[1] : null; })
  .filter(Boolean))].sort();
console.log('clean numbers:', cleans.join(', '));
const dscHits = [...seen.keys()].filter((k) => /DSC_/i.test(k));
console.log('DSC in original-src:', dscHits.length ? dscHits : 'none');
