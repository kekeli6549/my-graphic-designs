// Builds the Stitch canvas appearance of every enhanced photo: the raw photo
// with the church logo badge composited top-left (as seen on the Stitch canvas).
// Input : png/sunday-service-wrapped-enhanced/clean_XXXX.jpg + logo.jpg (raw, from extract-enhanced.mjs)
// Output: png/sunday-service-wrapped-enhanced-logo/clean_XXXX.jpg (badge baked in) + logo.jpg (raw copy)
// Badge: dark rounded pill, logo seal left + "WORLD ROYAL CITY CHURCH" in white caps.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const rawDir = join(root, 'png', 'sunday-service-wrapped-enhanced');
const outDir = join(root, 'png', 'sunday-service-wrapped-enhanced-logo');
mkdirSync(outDir, { recursive: true });

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const { execFileSync } = await import('node:child_process');
const { writeFileSync: wf } = await import('node:fs');

// --- JPEG/PNG dimension readers (no deps) ---
function jpegDims(b) {
  let o = 2;
  while (o + 9 <= b.length) {
    if (b[o] !== 0xff) { o++; continue; }
    const mk = b[o + 1];
    if (mk >= 0xc0 && mk <= 0xcf && mk !== 0xc4 && mk !== 0xc8 && mk !== 0xcc) {
      return { w: b.readUInt16BE(o + 7), h: b.readUInt16BE(o + 5) };
    }
    o += 2 + b.readUInt16BE(o + 2);
  }
  return null;
}
function pngDims(b) {
  return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
}
function dimsOf(buf) {
  if (buf[0] === 0xff && buf[1] === 0xd8) return jpegDims(buf);
  if (buf[0] === 0x89 && buf[1] === 0x50) return pngDims(buf);
  return null;
}
const dataUri = (buf, mime) => `data:${mime};base64,${buf.toString('base64')}`;

// --- assets ---
const logoBuf = readFileSync(join(rawDir, 'logo.jpg'));
const logoDims = dimsOf(logoBuf);
const logoUri = dataUri(logoBuf, 'image/jpeg');
console.log('logo dims:', logoDims);

const photos = readdirSync(rawDir).filter((f) => /^clean_\d+\.jpg$/.test(f)).sort();
console.log('photos:', photos.length);

// Copy raw logo as-is into output (same as before)
wf(join(outDir, 'logo.jpg'), logoBuf);

let done = 0;
for (const name of photos) {
  const buf = readFileSync(join(rawDir, name));
  const d = dimsOf(buf);
  if (!d) { console.log('SKIP (dims?)', name); continue; }
  const { w, h } = d;
  // Badge geometry relative to photo (matches canvas: ~38% wide, top-left inset)
  const badgeW = Math.round(w * 0.38);
  const badgeH = Math.round(badgeW * 0.115);
  const inset = Math.round(w * 0.022);
  const pad = Math.round(badgeH * 0.18);
  const seal = badgeH - pad * 2;
  const fontPx = Math.max(10, Math.round(badgeH * 0.34));

  const badgeHtml = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
    html,body{margin:0;padding:0;background:#000;}
    .wrap{position:relative;width:${w}px;height:${h}px;overflow:hidden;background:#000;}
    .photo{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;}
    .badge{position:absolute;top:${inset}px;left:${inset}px;width:${badgeW}px;height:${badgeH}px;
      background:rgba(10,10,14,0.82);border-radius:${Math.round(badgeH / 2)}px;
      display:flex;align-items:center;gap:${Math.round(badgeH * 0.22)}px;
      padding:0 ${Math.round(badgeH * 0.34)}px 0 ${pad}px;box-sizing:border-box;}
    .seal{width:${seal}px;height:${seal}px;border-radius:50%;object-fit:cover;flex:0 0 auto;background:#fff;}
    .txt{color:#fff;font-family:Arial,Helvetica,sans-serif;font-weight:700;
      font-size:${fontPx}px;letter-spacing:0.06em;white-space:nowrap;line-height:1;}
  </style></head><body>
    <div class="wrap">
      <img class="photo" src="${dataUri(buf, 'image/jpeg')}">
      <div class="badge"><img class="seal" src="${logoUri}"><span class="txt">WORLD ROYAL CITY CHURCH</span></div>
    </div>
  </body></html>`;

  const tmpHtml = join(outDir, '_badge.html');
  wf(tmpHtml, badgeHtml);
  const outPath = join(outDir, name);
  execFileSync(EDGE, [
    '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
    `--force-device-scale-factor=1`, `--window-size=${w},${h}`, '--hide-scrollbars',
    '--virtual-time-budget=12000', `--screenshot=${outPath}`,
    'file:///' + tmpHtml.replace(/\\/g, '/'),
  ], { stdio: 'pipe', timeout: 180000 });
  done++;
  if (done % 10 === 0 || done === photos.length) console.log(`[${done}/${photos.length}] ${name} (${w}x${h})`);
}
console.log('done:', done, 'badged photos in', outDir);
