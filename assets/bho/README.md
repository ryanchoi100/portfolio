# BHO case study

Opens from the **BHO card in Projects** (the boat). It is built at runtime by `csRender()` in `index.html` from
`content.js` in this folder, using the case-study system (`docs/case-study-system.md`).

## Files
- `content.js`: **all the copy**: heads, body text, captions and alt text. Edit text here.
- `NOTES.md`: open questions and placeholders still waiting on the owner.
- `manifest.json`: every image's source file from the Google Drive folder, the crop or rebuild, and the exported sizes.
- `*.webp`: images at 1200px, plus 2400px for larger sources. They are lazy-loaded with `srcset`.
  - `bho-lofi-01-dashboard` … `bho-lofi-05-pipeline-status`: Claude Design's lo-fi wireframes, as exported (greyscale).
  - `hifi-*`: one hi-fi frame per page, for the lo-fi → hi-fi pairs. Each is a 1440 × 1024 frame cut from the page's board.
  - `final-*`: each page's full board of states, rebuilt with even 100px spacing around and between frames.
  - `design-color`, `design-type`, `components-*`: the design system. Transparent edges are flattened onto #f2f2f2.
  - `daily-sheet`: one day of BHO's observation sheet, which the owner sent in chat.
- `demo.mp4` / `demo-poster-1200.webp`: the walkthrough, converted from `BHO_Demonstration.mov` (2:15, 1600 px wide, H.264, about 2.7 MB).

## Sources
- The owner's brief and messages.
- The designs in the Drive folder.
- The BHO Product Specification, used for product facts only. No names, emails or phone numbers from it appear on the page.
