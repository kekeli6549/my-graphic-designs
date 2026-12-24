// Prints the HTML structure around each photo <img> in the Wrapped sources:
// parent elements, classes, inline styles, siblings (logo badge / caption?).
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const name = 'sunday-service-wrapped-fellowship-service-16x9.html';
const html = readFileSync(join(root, '_source', name), 'utf8');

// Replace huge base64 payloads with placeholders so structure is readable
const cleaned = html.replace(/data:image\/(?:jpeg|png);base64,[A-Za-z0-9+/=]+/g, 'DATAURI');

// Find <img> tags with their original-src + a window of surrounding markup
const re = /<img\b[^>]*data-stitch-original-src="([^"]+)"/gi;
let m, count = 0;
while ((m = re.exec(cleaned)) !== null && count < 4) {
  const start = Math.max(0, m.index - 900);
  const end = Math.min(cleaned.length, m.index + 1400);
  console.log('\n===== img', count + 1, 'orig:', m[1], '=====');
  console.log(cleaned.slice(start, end).replace(/\s+/g, ' ').slice(0, 2200));
  count++;
}
console.log('\ntotal img matches shown:', count);

// Also: any element mentioning the logo/badge near images?
const badgeHits = [...cleaned.matchAll(/WORLD ROYAL CITY CHURCH/gi)].length;
console.log('badge text occurrences:', badgeHits);
const logoHits = [...cleaned.matchAll(/logo/gi)].length;
console.log('"logo" occurrences:', logoHits);
