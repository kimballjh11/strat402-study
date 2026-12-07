# STRAT 401 Study Site

A personal study site for BYU STRAT 401 (Foundations of Strategy), Fall 2026.

The home page is the full-course framework walkthrough (`public/401/midterm-walkthrough.html`; the file keeps its original name), covering Sessions 1–27: §1–§9 in midterm study-guide order, then §10–§18 for the second half. The interactive session modules (`src/strat401/`) are still in the repo but are not linked from the site yet.

Course materials are shared here only with classmates who already have access to them, with the professor's permission.

## Run it

```bash
npm install
npm run dev          # http://localhost:5173
```

## Build and test

```bash
npm run build        # type-check, then dist/ and dist-single/strat401.html
npm test             # unit tests: golden numbers and content integrity for the 401 modules
npm run ingest:401   # re-extract course materials from inputs/strat401 (kept local, not in git)
```

## Deploy

Every push to `main` builds the site and deploys it to GitHub Pages (`.github/workflows/pages.yml`).
