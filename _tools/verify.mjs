// Verifies rendered PNG dimensions (IHDR) and PDF page box/size for all flyers.
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const FLYERS = [
  { slug: 'christmas-carol-flyer-2x3-print', w: 800, h: 1200 },
  { slug: 'christmas-carol-flyer-4x5-social', w: 800, h: 1000 },
  { slug: 'christmas-carol-flyer-16x9-widescreen', w: 1280, h: 720 },
  { slug: 'crossover-suya-night-flyer-16x9', w: 1280, h: 720 },
  { slug: 'crossover-suya-night-flyer-2x3-print', w: 800, h: 1200 },
  { slug: 'crossover-suya-night-flyer-4x5-social', w: 800, h: 1000 },
];

for (const f of FLYERS) {
  const pngP = join(root, 'png', f.slug + '.png');
  const pdfP = join(root, 'pdf', f.slug + '.pdf');
  let pngInfo = 'MISSING';
  if (existsSync(pngP)) {
    const b = readFileSync(pngP);
    const isPng = b.slice(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
    pngInfo = isPng ? `${b.readUInt32BE(16)}x${b.readUInt32BE(20)}px expect ${f.w * 3}x${f.h * 3}` : 'NOT-PNG';
  }
  let pdfInfo = 'MISSING';
  if (existsSync(pdfP)) {
    const b = readFileSync(pdfP);
    const s = b.toString('latin1');
    const mb = s.match(/\/MediaBox\s*\[\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)\s*\]/);
    const pageCount = (s.match(/\/Type\s*\/Page[^s]/g) || []).length;
    pdfInfo = `${s.startsWith('%PDF-') ? 'PDFOK' : 'BADHDR'} pages~${pageCount} mediabox=${mb ? mb.slice(1).join(' ') : 'compressed?'}`;
  }
  const sz = (p) => (existsSync(p) ? (statSync(p).size / 1048576).toFixed(2) + ' MB' : '-');
  console.log(`${f.slug}\n  PNG ${pngInfo} (${sz(pngP)})\n  PDF ${pdfInfo} (${sz(pdfP)})`);
}
