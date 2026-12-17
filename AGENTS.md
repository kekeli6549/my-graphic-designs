# Workspace rule — read before any design work in this folder

This folder (`My Graphic Designs`) is the permanent storage for all
designs in this workspace. It applies to every future session here.

- Every Stitch design, and every PDF/picture exported from it, must be
  stored inside this folder. Standalone graphics: `pdf/`, `png/`,
  `_source/`. New projects: `projects/<project-slug>/` with `stitch/`,
  `pdf/`, `png/` subfolders.
- Websites and apps built afterwards from a design go in that project's
  `web/` / `app/` subfolder in this folder — not elsewhere.
- Never leave design artifacts only in Downloads or temp folders.
- After each new design is finished, commit the new files in this
  folder's git repo and push to GitHub (`origin`). One design = one
  commit (plus its built website/app when that is done).
- Generated `.zip` archives are gitignored; regenerate them from the
  committed PDF/PNG/source files when needed.
