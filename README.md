# My Graphic Designs

Permanent archive for all designs made with Stitch — graphic designs
(PDFs and pictures for print/social) and the websites/apps later built
from those designs. Everything lives in this folder and is pushed to
GitHub after each new design so it is saved.

## Structure

Existing print pack (Church Holiday Flyer Designs — see `PRINT_NOTES.md`):

- `pdf/` — print-ready PDFs
- `png/` — high-resolution pictures (3× renders)
- `_source/` — original Stitch HTML (editable; needs internet for Google Fonts)
- `_tools/` — `render.mjs`, `verify.mjs`, `inspect-assets.mjs` (re-render PNG/PDF)

New designs — one folder per project:

- `projects/<project-slug>/`
  - `stitch/` — Stitch export: HTML, `DESIGN.md`, screenshots
  - `pdf/` — exported print PDFs
  - `png/` — exported pictures
  - `web/` — website built from the design
  - `app/` — app built from the design

## Workflow rule

After each new design (and after each website/app built from a design)
in this folder:

1. Save all source, PDF and picture files inside this folder — never in
   Downloads or a temp folder.
2. `git add` the new files, commit with a clear message naming the design.
3. `git push` to GitHub (`origin`).

Large generated archives (`.zip`) are not committed — they can be
regenerated from the committed PDF/PNG/source files.
