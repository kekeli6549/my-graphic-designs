// Renders Stitch flyer HTML sources to high-resolution PNG (3x) and print PDF via headless Edge.
// Usage: node render.mjs [slug ...] [--pdf-only|--png-only]   (no slugs = all present sources)
import { readFileSync, writeFileSync, existsSync, mkdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const SCALE = 3;

const FLYERS = [
  { slug: 'christmas-carol-flyer-2x3-print',          w: 800,  h: 1200 },
  { slug: 'christmas-carol-flyer-4x5-social',         w: 800,  h: 1000 },
  { slug: 'christmas-carol-flyer-16x9-widescreen',    w: 1280, h: 720  },
  { slug: 'crossover-suya-night-flyer-16x9',          w: 1280, h: 720  },
  { slug: 'crossover-suya-night-flyer-2x3-print',     w: 800,  h: 1200 },
  { slug: 'crossover-suya-night-flyer-4x5-social',    w: 800,  h: 1000 },
  { slug: 'sunday-service-wrapped-worship-joy-4x5',             w: 800,  h: 1000 },
  { slug: 'sunday-service-wrapped-word-music-2x3',              w: 800,  h: 1200 },
  { slug: 'sunday-service-wrapped-fellowship-service-16x9',     w: 1280, h: 720 },
  { slug: 'sunday-service-wrapped-collage-7-4x5',               w: 800,  h: 1000 },
  { slug: 'sunday-service-wrapped-collage-8-2x3',               w: 800,  h: 1200 },
  { slug: 'sunday-service-wrapped-collage-9-16x9',              w: 1280, h: 720 },
];

const args = process.argv.slice(2);
const only = args.filter((a) => !a.startsWith('--'));
const pdfOnly = args.includes('--pdf-only');
const pngOnly = args.includes('--png-only');

mkdirSync(join(root, 'png'), { recursive: true });
mkdirSync(join(root, 'pdf'), { recursive: true });
mkdirSync(join(root, '_source', '_print'), { recursive: true });

function runEdge(edgeArgs, label) {
  try {
    execFileSync(EDGE, ['--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check', ...edgeArgs],
      { stdio: 'pipe', timeout: 180000 });
    console.log('OK  ', label);
  } catch (e) {
    console.log('FAIL', label, '-', String(e.message || e).slice(0, 300));
    if (e.stderr) console.log('     stderr:', String(e.stderr).slice(0, 400));
    throw e;
  }
}

for (const f of FLYERS) {
  if (only.length && !only.includes(f.slug)) continue;
  const src = join(root, '_source', f.slug + '.html');
  if (!existsSync(src)) { console.log('SKIP (missing source)', f.slug); continue; }
  const url = pathToFileURL(src).href;

  if (!pdfOnly) {
    const outPng = join(root, 'png', f.slug + '.png');
    runEdge([
      `--force-device-scale-factor=${SCALE}`,
      `--window-size=${f.w},${f.h}`,
      '--hide-scrollbars',
      '--virtual-time-budget=12000',
      `--screenshot=${outPng}`,
      url,
    ], `PNG ${f.slug}.png  (${f.w * SCALE}x${f.h * SCALE})`);
    console.log('     bytes:', statSync(outPng).size);
  }

  if (!pngOnly) {
    // Print copy: exact design-size page, no margins, forced background printing.
    const html = readFileSync(src, 'utf8');
    const inject = `<style>
      @page { size: ${f.w}px ${f.h}px; margin: 0; }
      * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
      html, body { width: ${f.w}px !important; height: ${f.h}px !important; margin: 0 !important; }
    </style>`;
    const printHtml = html.includes('</head>') ? html.replace('</head>', inject + '</head>') : inject + html;
    const printSrc = join(root, '_source', '_print', f.slug + '.print.html');
    writeFileSync(printSrc, printHtml);
    const outPdf = join(root, 'pdf', f.slug + '.pdf');
    runEdge([
      `--window-size=${f.w},${f.h}`,
      '--no-pdf-header-footer',
      '--virtual-time-budget=12000',
      `--print-to-pdf=${outPdf}`,
      pathToFileURL(printSrc).href,
    ], `PDF ${f.slug}.pdf  (page ${f.w}x${f.h}px)`);
    console.log('     bytes:', statSync(outPdf).size);
  }
}
console.log('done');
