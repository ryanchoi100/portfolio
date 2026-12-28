# ryan choi — portfolio

**Live at [rjchoi.com](https://rjchoi.com)**

My design portfolio. It's a painted lake scene that cycles through spring, summer, autumn and winter as you scroll.
The objects in the scene are the navigation:

| Object | Opens |
|---|---|
| House | About me |
| Tree | Projects (six case studies) |
| Boat (snowman in winter) | Resume |
| Garden (snowman in winter) | Hovering adds one to a season tally shared by every visitor |

## How it's built

- **One file.** The whole site is `index.html`: HTML, CSS and vanilla JavaScript, with no framework and no build step.
- **Hosting.** GitHub Pages serves the `main` branch at the custom domain in `CNAME`. A push to `main` goes live in a minute or two.
- **Type.** EB Garamond for headings (self-hosted in `assets/fonts/`), Univers Next Pro from Adobe Fonts for everything else, and JetBrains Mono for the season tally.
- **Analytics.** GoatCounter counts visits without cookies or personal data; the dashboard is at rjchoi.goatcounter.com.
- **Phones.** Touch screens get a glass home bar (About Me, Projects, Resume) under the season tally, since there is no hover to find the scene objects.
- **Lite mode.** Browsers drawing without a graphics chip (hardware acceleration off) skip the glass blurs so the scene stays smooth. Add `?lite=1` or `?lite=0` to the address to force it on or off.
- **Case studies.** Each project's text and images live in `assets/<project>/content.js`, rendered by one shared layout.

## Folders

```
index.html            the site
CNAME                 the custom domain (keep it, or rjchoi.com stops working)
LICENSE               all rights reserved: no copying or reuse without permission
seasons/              the scene artwork, four layers per season, plus the pre-painted boat and garden
assets/
  <project>/          a case study: content.js, its images, and notes
  _template/          the starting point for a new case study
  about/              About me photos and icons
  fonts/              EB Garamond (OFL license included)
  favicon.svg         the tab icon (turns white in dark mode)
  og-image.jpg        the link preview image
  count.js            GoatCounter's visitor-count script (ISC license), stats at rjchoi.goatcounter.com
resume/               the resume PDF and its preview image
tools/cs_images.py    exports case-study images at the right sizes
tools/bake-scene.*    regenerates the pre-painted boat and garden (only if a season painting changes)
docs/                 how case studies are structured
DESIGN.md             the design system: colors, type, spacing, motion
PRODUCT.md            who the site is for and what it needs to do
```

## Run it locally

The scene reads image pixels, so it has to be served over HTTP (opening the file directly won't work):

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Add a case study

Copy `assets/_template/` to `assets/<project>/`, fill in `content.js`, and follow `docs/case-study-system.md`.

## For AI coding agents

`AGENTS.md` has the rules for working on this repo. `.claude/skills/` holds design skills used as references only;
nothing in it ships with the site.

## Credits

© 2026 Ryan Choi. All rights reserved. The code, design, artwork, case studies and resume may not be copied or reused
without permission; see [LICENSE](LICENSE). EB Garamond is used under the SIL Open Font License.
