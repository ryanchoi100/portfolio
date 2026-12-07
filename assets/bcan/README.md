# BCAN case study

The BCAN case study opens from the **BCAN card in Interfaces** (the boat) in the portfolio's pop-up. It is built
at runtime by `csRender()` in `index.html` from the copy in this folder.

It is the finished example of the case-study system: `docs/case-study-system.md` documents the layout, style and
motion, and `assets/_template/` is the starter for the next one.

## Files
- `content.js`: **all the copy** (heads, body text, Before callouts, alt text). Edit text here.
- `NOTES.md`: 2–3 alternative subheaders for every section.
- `source-text.md`: the original case-study text, transcribed; the page uses no facts beyond it.
- `manifest.json`: every image's original Google Drive filename, the crop taken from it, and the optimised files.
- `*.webp`: optimised images (1200px, plus 2400px where the original is larger), lazy-loaded with `srcset`.
- `demo.mp4` / `demo-poster.webp`: the walkthrough (from `BCAN_Demo.mov`, 33 MB → H.264, about 1.9 MB).

## Editing the Before callouts
Each card in `content.js` → `problem.cards` has `crop` (the part of the original image shown) and `boxes`
(`[number, left, top, right, bottom]` in the **original** image's pixels; see `manifest.json` for sizes). The
numbers match the numbered `points`, so the callouts never rely on colour alone. The boxes are drawn over the
image (not into it) and animate in when the card scrolls into view.

## Run locally
The site must be served over HTTP (the lake scene reads image pixels):

    python3 -m http.server 8000

Then open http://localhost:8000, click the boat (or tab to the “Interfaces” chip), then the BCAN card.

## Deploy
GitHub Pages already serves `main` from the repository root (`.nojekyll` is set). Push to `main` and the page
updates in a minute or two. On Netlify: connect the repository, no build command, publish directory `/`.
