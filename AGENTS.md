# Workspace rule — read before any design work in this folder

This folder (`My Graphic Designs`) is the permanent storage for all
designs in this workspace. It applies to every future session here.

- Every Stitch design, and every PDF/picture exported from it, must be
  stored inside this folder. Standalone graphics: `pdf/`, `png/`,
  `_source/`. New projects: `projects/<project-slug>/` with `stitch/`,
  `pdf/`, `png/` subfolders.
- For websites/apps: store only the *design for* the website/app here
  (Stitch screens/HTML, `DESIGN.md`, screenshots, PDF/PNG exports in
  `projects/<project-slug>/`). Do NOT store the actual built
  website/app code in this folder — the built site/app lives elsewhere;
  only its design is archived here.
- Never leave design artifacts only in Downloads or temp folders.
- After each new design is finished, commit the new files in this
  folder's git repo and push to GitHub (`origin`). One design = one
  commit.
- Generated `.zip` archives are gitignored; regenerate them from the
  committed PDF/PNG/source files when needed.
