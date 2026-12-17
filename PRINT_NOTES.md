# Church Holiday Flyer Designs — Print Pack

Source: Stitch project **“Church Holiday Flyer Designs”** (`projects/17844632387068332937`),
the six **named** screens (Christmas Carol + Crossover & Suya Night). Numbered/node duplicates excluded.

Rendered locally from the original Stitch HTML (photos/logo inlined, Google Fonts loaded) —
no design changes were made.

## Files

| Flyer | PNG (3× render) | PDF page (1 page) | Ratio |
|---|---|---|---|
| Christmas Carol — 2:3 Print | 2400×3600 px | 600×900 pt (8.33×12.5 in page) | 2:3 |
| Christmas Carol — 4:5 Social | 2400×3000 px | 600×750 pt (8.33×10.42 in) | 4:5 |
| Christmas Carol — 16:9 Widescreen | 3840×2160 px | 960×540 pt (13.33×7.5 in) | 16:9 |
| Crossover & Suya Night — 2:3 Print | 2400×3600 px | 600×900 pt (8.33×12.5 in) | 2:3 |
| Crossover & Suya Night — 4:5 Social | 2400×3000 px | 600×750 pt (8.33×10.42 in) | 4:5 |
| Crossover & Suya Night — 16:9 | 3840×2160 px | 960×540 pt (13.33×7.5 in) | 16:9 |

- **PNGs** (`png/`): 3× resolution renders. The 2:3 PNGs equal 8×12 in at 300 dpi (or 6×9 in at 400 dpi).
- **PDFs** (`pdf/`): true print PDFs — text is vector/selectable and stays sharp at any size; photos are embedded.

## Printing the 2:3 flyers

- Best trim sizes (exact ratio, full-bleed): **4×6 in, 6×9 in, 8×12 in**. Print at 100% / fill the page — do not add white borders.
- On A5/A4 paper the ratio differs slightly; ask the printer to scale-to-fill (the gold frame sits inside the safe margin)
  or trim to 6×9 in.
- **Colour:** files are RGB (as designed in Stitch). For offset/CMYK printing, hand the printer the PDF and ask for a
  CMYK proof first — the gold titles and the red “& Suya Night” badge are the colours most likely to shift.

## Honest resolution limits

Text, frames and graphics will print razor-sharp (vector PDF / 3× PNG). The background photos are the limit:
Santa photo 896×1200 px, Crossover landscape photo 1376×768 px, Bishop portrait 1024×1024 px, logo 500×500 px.
At 6×9 in that works out to roughly 150 dpi effective for photos — perfectly fine for flyers/handbills viewed at arm’s
length, slightly soft if blown up to a large poster. Nothing was upscaled with fake detail; what you see is the original art.

## Folders

- `png/` — high-resolution pictures (all 6)
- `pdf/` — print PDFs (all 6)
- `_source/` — original Stitch HTML for each flyer (editable; needs internet for Google Fonts)
- `_tools/` — `render.mjs` (re-render PNG/PDF with headless Edge), `verify.mjs`, `inspect-assets.mjs`
