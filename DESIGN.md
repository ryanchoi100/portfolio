---
name: Seasons Portfolio
description: A product designer's portfolio entered through a painted lake that turns through the four seasons.
colors:
  lake-ink: "#2f353c"
  lake-ink-soft: "#42484e"
  lake-ink-muted: "#555b61"
  read-grey: "#6b7076"
  read-key: "#16191c"
  hairline: "rgba(20, 28, 38, 0.10)"
  frost: "rgba(255, 255, 255, 0.62)"
  frost-dense: "rgba(255, 255, 255, 0.74)"
  frost-lit: "rgba(255, 255, 255, 0.8)"
  frost-edge: "rgba(255, 255, 255, 0.6)"
  dusk-scrim: "rgba(20, 28, 38, 0.16)"
  lamplight: "rgba(255, 255, 255, 0.6)"
  night-water: "#1d2630"
  paper: "#ffffff"
  paper-back: "#f7f4ef"
  paper-back-shade: "#ebe6de"
typography:
  headline:
    fontFamily: "EB Garamond, Garamond, serif"
    fontSize: "30px"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Univers Next Pro, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.45
    letterSpacing: "0.06em"
  body:
    fontFamily: "Univers Next Pro, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
  body-small:
    fontFamily: "Univers Next Pro, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "Univers Next Pro, system-ui, sans-serif"
    fontSize: "11px"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "0.08em"
  label-small:
    fontFamily: "Univers Next Pro, system-ui, sans-serif"
    fontSize: "11px"
    fontWeight: 500   # plus -webkit-text-stroke 0.3px currentColor (semibold look)
    lineHeight: 1
    letterSpacing: "0.08em"
  display:
    fontFamily: "EB Garamond, Garamond, serif"
    fontSize: "clamp(26px, 3vw, 44px)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  heading:
    fontFamily: "EB Garamond, Garamond, serif"
    fontSize: "clamp(20px, 2.2vw, 28px)"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  body-long:
    fontFamily: "Univers Next Pro, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.7
  case-study:
    fontFamily: "Univers Next Pro, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  glass: "9px"
  thumb: "6px"
  paper: "2px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "14px"
  lg: "22px"
  xl: "30px"
  panel: "clamp(18px, 3vw, 36px)"
components:
  hover-label:
    backgroundColor: "{colors.frost}"
    textColor: "{colors.lake-ink}"
    typography: "{typography.label-small}"
    rounded: "{rounded.glass}"
    padding: "5px 10px"
  popup-panel:
    backgroundColor: "{colors.frost}"
    textColor: "{colors.lake-ink}"
    rounded: "{rounded.glass}"
    padding: "{spacing.panel}"
    width: "max(80vw, min(calc(100vw - 24px), 560px))"
  popup-close:
    backgroundColor: "{colors.frost}"
    textColor: "{colors.lake-ink}"
    rounded: "{rounded.glass}"
    size: "44px"
  popup-close-hover:
    backgroundColor: "{colors.frost-lit}"
  button-glass:
    backgroundColor: "{colors.frost}"
    textColor: "{colors.lake-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.glass}"
    padding: "0 16px"
    height: "44px"
  button-glass-hover:
    backgroundColor: "{colors.frost-lit}"
  card-glass:
    backgroundColor: "{colors.frost-dense}"
    textColor: "{colors.lake-ink}"
    rounded: "{rounded.glass}"
    padding: "10px"
  list-row:
    textColor: "{colors.lake-ink}"
    rounded: "{rounded.glass}"
    padding: "12px 10px"
  list-row-link-hover:
    backgroundColor: "{colors.frost-dense}"
  section-chip:
    backgroundColor: "{colors.frost}"
    textColor: "{colors.lake-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.glass}"
    padding: "0 12px"
    height: "32px"
---

# Design System: Seasons Portfolio

> **Reference library:** Astryx (`@astryxdesign/*`) is installed as a reference only, for ideas on tokens, spacing and component patterns (`npx astryx docs <topic>`). The site doesn't use its components or CSS; anything borrowed is rebuilt by hand to this document. See `AGENTS.md`.

## Overview

**Creative North Star: "The Painted Season"**

The artwork is the system. A painted lake (house, tree, boat, garden, water) fills the viewport and turns Spring → Summer → Autumn → Winter as the visitor scrolls. Every piece of interface is a seasonal guest in that painting. It arrives when called, sits on frosted glass so the season stays visible through it, and leaves without a trace. Nothing in the UI is opaque, and nothing competes with the paint for colour.

Against the soft brushwork, the interface is a **crisp counterpoint**. One face, Myriad, for everything, plus small uppercase labels with wide tracking, hairline edges and exact 9px corners. That precision reads like a designer's annotations on a painting: quiet, never decorative. The only light the UI adds is lamplight, a white glow like light caught in liquid glass, the same in every season. It appears only when something is touched.

Density is low. Glass panels float above the scene on soft ambient shadows, and the scene behind them is blurred and dimmed just enough to read over. Motion follows the same rule: arrivals decelerate confidently, exits are quick and calm, and only transform and opacity move.

**Key Characteristics:**
- Translucent frosted glass for every surface; the season always shows through.
- Type: EB Garamond headings, Univers Next Pro for everything else.
- Ink-on-frost colour; the white lamplight glow is the only accent, and it only answers interaction.
- Floating depth: soft ambient shadow at rest, lift and glow on hover.
- Calm, exact motion: expo ease-out arrivals, short in-out exits, no bounce.

## Colors

A near-monochrome system of cool ink on white frost, lit only by a white lamplight glow; all hue comes from the painting behind it.

### Primary
- **Lamplight** (`lamplight`): a white glow (`rgba(255, 255, 255, 0.6)`, exposed as `--glow-rgb: 255, 255, 255`) that reads like light caught in liquid glass. It is the same in every season. It is used only as a state response: the glow ring on hovered buttons, rows and cards, the Lifted halo, the Playground tile's rim light and the garden's hover glow. Never shown at rest. Text selection does not use it (white would vanish on the frost); selection is a 16% ink tint, `rgba(20, 28, 38, 0.16)`.

### Neutral
- **Lake Ink** (`lake-ink`): a soft charcoal, never pure black. Used for titles, headlines, labels, highlighted words, icons and focus outlines. Shadows keep their own deeper tint, `rgba(20, 28, 38, …)`.
- **Lake Ink, soft** (`lake-ink-soft`): reading paragraphs, list descriptions and fact values. A step lighter than ink so long text sits calmly.
- **Lake Ink, muted** (`lake-ink-muted`): the grey. It carries intros, ledes, kickers, meta lines and dates.
- **Reading grey** (`read-grey`, #6b7076) and **Key black** (`read-key`, #16191c): the owner's resume style. Body text on About Me and in the case studies is a light grey that sits back, and the key words are near black at the same weight. The resume's own grey (#929292) is darkened here so it stays readable on the glass (about 4.6:1 on the case-study panel, about 3.4:1 on the About Me glass).

**The Grey Highlight Rule (resume style).** Light grey sets the tone, and near black picks out what matters, as in the owner's resume. The sentence is grey and its key words are lifted to near black with `.hl` (About Me) or `<b>` (case studies), at the same weight: tools (Figma, Claude Design), numbers (141 years, five pages), names (Northeastern) and the key phrase of the sentence. Use one to three per line, never a whole sentence, and never pure #000.
- **Hairline** (`hairline`): 1px dividers between list rows.
- **Frost** (`frost`): the standard glass fill for the hover label, pop-up panel, close button, glass buttons and section chips.
- **Frost, dense** (`frost-dense`): glass sitting on glass. List rows on hover use it so they separate from the panel beneath.
- **Frost, lit** (`frost-lit`): hovered glass buttons.
- **Frost Edge** (`frost-edge`): the 1px border on every glass surface, which catches light like a pane's edge.
- **Dusk Scrim** (`dusk-scrim`): the ink wash over the scene while a pop-up is open, paired with a 6px blur and 0.9 brightness.
- **Night Water** (`night-water`): the page background seen only before the artwork loads.
- **Paper** (`paper`), **Paper Back** (`paper-back`) and **Paper Back, shaded** (`paper-back-shade`): only for the Resume paper. The page face is white, and the back of the folded sheet is a warm off-white graded into its shade.

Placeholder thumbnail tints (sage, sand, terracotta, rust, slate, dusk at 0.42 alpha) are stand-ins sampled from the seasons. They give way to real imagery and are not system colours.

### Named Rules
**The Painting Leads Rule.** No interface surface is opaque. Glass fills stay at or below 0.8 white so the current season always reads through.

**The Lamplight Rule.** The white glow exists only as a response to hover, press or focus. A surface that glows at rest is a bug.

## Typography

**Fonts (two families, plus JetBrains Mono for the season tally only, at the owner's request):** **EB Garamond** (`--font-serif`, 500) is the only serif and is used for headings only: pop-up titles, case-study titles, section heads and h3/h4 card titles, and Playground titles; case-study hero titles stay on one line at 28–54px. It is self-hosted (`assets/fonts/EBGaramond-var.woff2`, Latin subset, weights 400–800, OFL licence beside it). **Univers Next Pro** (`--font-sans`, `univers-next-pro` from the owner's Adobe Fonts web project, kit `ruh4qzl`, weights 400, 500 and 700; also `--cs-type` in the case studies; fallback Helvetica Neue, Arial). It replaced Inter at the owner's request; the kit has no 600: small emphasized text gets a semibold look (500 plus a 0.3px stroke) and large sans serif text is Medium 500 (owner's request). It is everything else, all small text included: paragraphs, ledes, meta lines, captions, credits, kickers and uppercase labels, fact-sheet keys and values, the section list, Back, the filter pills, the "ryan choi" badge, the "projects" title, the project names, seasons and years on the cards, their hover descriptions and the cursor-following hover label. Small text keeps its own label styles (uppercase where the Label role calls for it). No script font and no small caps.
**Weights:** Regular (400) for body text, Medium (500) for labels and small titles, Semibold look for small emphasized text, made as Medium 500 plus a 0.3px `-webkit-text-stroke` in currentColor because the kit has no 600 and Bold read too heavy (owner's request) (the hover label, card names, the "01"/"02" numbers, case-study kickers, tags, the current section, the selected tab, pillar and flow names); Bold (700) only where the content itself is bold, such as stats and step numbers; the same semibold look on "Hi, I'm Ryan Choi!" (its stroke set in em, 0.02em, so it scales with the size; the text reveal hides and shows the stroke together with the fill, so the outline never appears before the letters); Medium (500) for other large sans serif text such as pull quotes and closing lines, and EB Garamond headings at 500. There is no italic display.

**Character:** Old-style Garamond for headings and a quiet sans for everything else; hierarchy comes from size, weight, case and the ink / grey tones.

### Hierarchy
- **Headline** (EB Garamond 500, 30px, 1.1, −0.01em, sentence case): the pop-up title. One per pop-up.
- **Title** (500, 13px, 1.45, 0.06em, uppercase): section headings inside a pop-up and list-row titles.
- **Body** (400, 15px, 1.5–1.6): the pop-up intro line and prose paragraphs, capped at 56–62ch.
- **Body small** (400, 13px, 1.45–1.5): list-row descriptions, fact lists and the case-study meta, capped at 70ch. Dates use tabular numerals.
- **Label** (500, 11px, 0.08em, uppercase): glass buttons, section chips, kickers and meta lines.
- **Label small** (semibold look: 500 + 0.3px stroke, 12px, 0.07em, uppercase): the cursor-following hover label.
- **Display** (EB Garamond 500, 26–44px fluid; a case-study hero title 26–50px on one line, 1.1, −0.01em, sentence case): a project title on a case-study page. One per page.
- **Heading** (EB Garamond 500, 20–28px fluid, 1.2–1.25, −0.01em, sentence case): the names in the Projects list, each case-study section's headline. Capped at 22ch.
- **Body long** (400, 17px, 1.6–1.7): case-study paragraphs and the lede, capped at 44ch, short paragraphs with 1.3em between them.

### Named Rules
**The Garamond Rule.** One serif, EB Garamond, and only for headings. Everything else, every piece of small text included, is Univers Next Pro, so no label stacks serif on a serif heading. No third family and no italic display.

**The Annotation Rule.** Sans titles and labels are uppercase with 0.06–0.08em tracking. Body copy is sentence case with no tracking. The exception is reading type: Display and Heading (the Projects list and case studies) are sentence case with slight negative tracking, because they are read, not scanned. Their kickers and meta labels stay uppercase.

## Layout

The scene is authored on a 1456 × 813 canvas and scaled to cover the viewport (`width: max(100vw, 179.09vh)`, `height: max(55.84vw, 100vh)`, centred). Everything placed in the scene is positioned in percentages of that stage. Narrow screens never shrink the painting: on touch screens where it is wider than the viewport, a sideways swipe pans across it at full size (clamped to its edges), and up/down swipes change the season.

Pop-ups are centred on the scene. The panel is about 80vw wide (capped at 1600px) and 90vh tall, sitting 5vh from the top and bottom of the screen, and fills the screen less 12px gutters on phones. It has fluid padding (`spacing.panel`) and is laid out as a fixed header plus one scrolling body: long pages scroll inside the panel, and the panel never touches the screen's edges. Rhythm inside is 8px within the header, 22px between header and body, 14px gutters in grids and 30px between sections. The Playground is an auto-fill grid of cards at least 200px wide. Text pages use a single column. About is photos beside a description and quote, then the software bubbles (see About Me Page). At 640px and below, two-column blocks stack.

## Elevation & Depth

Depth is floating glass. Surfaces hover just above the painting on one soft, cool ambient shadow with a 1px inner top highlight, as if light catches the top edge of a pane. Glass on glass separates by density (`frost-dense`), not by a heavier shadow. Interaction lifts and lights up. Hovered cards rise 3px with a deeper shadow and lamplight halo; hovered buttons and linked rows gain the lamplight ring in place.

### Shadow Vocabulary
- **Resting glass** (`box-shadow: 0 4px 14px rgba(20,28,38,0.10), inset 0 1px 0 rgba(255,255,255,0.35)`): every glass surface at rest.
- **Lamplit** (`box-shadow: 0 4px 14px rgba(20,28,38,0.10), 0 0 14px rgba(255,255,255,0.6), inset 0 1px 0 rgba(255,255,255,0.35)`): hovered buttons, close button and linked rows.
- **Lifted** (`box-shadow: 0 10px 24px rgba(20,28,38,0.14), 0 0 18px rgba(255,255,255,0.55), inset 0 1px 0 rgba(255,255,255,0.35)`): hovered cards.

### Named Rules
**The Frost Rule.** Glass is `backdrop-filter: blur(10px) saturate(1.4)`, always the same values. The blur is never animated.

**The Glow-On-Touch Rule.** Elevation changes only in response to the pointer or focus. At rest, everything sits at the same resting depth.

## Shapes

One gently curved corner (`rounded.glass`, 9px) on every glass surface: label, panel, buttons, cards, rows and chips. Image slots inside cards use a slightly tighter 6px (`rounded.thumb`) so they nest inside the card's curve. The Resume paper is nearly square-cornered (`rounded.paper`, 2px), like a real sheet. Playground tiles and the opened landscape card use the same 9px corner as everything else, so one barely-rounded rectangle runs through the whole site. Borders are a single 1px frost edge. Dividers are 1px ink hairlines. There are no pills, circles or decorative outlines.

## Components

### Hover Label
*The scene's whisper.* A small pill (fully rounded, 999px) that follows the cursor 22px below it (flipping above near the bottom edge). It names the object under the pointer in uppercase label type (Univers Next Pro semibold look, 12px, 0.07em) with a → arrow. For legibility over busy artwork like the blossoming tree it uses a near-solid white fill (92%) and lake-ink text with a soft shadow, instead of the standard frost. It fades in over 0.25s while scaling from 0.94 to 1.

### Circle Cursor
*A light grey disc.* On a mouse or trackpad, the system pointer is replaced by a 30px circle with a light grey fill (a soft grey at 50%, like the reference the owner shared, so what is under it still shows through), a 1.5px grey border (lake ink at 32%), a thin white outer halo and a faint shadow. The grey edge keeps it readable on light areas and the white halo on dark ones (the winter lake, dark case-study panels); it follows the pointer exactly. Over anything clickable (links, buttons, project cards, the resume paper, the About balls, and the scene's house, tree, boat and snowman) it grows 1.25× to 38px over 260ms with a soft ease-out. Only the size changes: the fill, border and halo stay the same at the owner's request. It dips to 85% while pressed and hides when the pointer leaves the window. Phones and tablets keep their normal touch behavior, and with reduced motion the size change is instant.

### Pop-up Shell (signature)
*One pane of glass for every page.* Dusk Scrim over the scene, a centred frost panel whose body scrolls inside it, and a 44px frost close button (×) pinned 12px from the panel's top-right. Pages differ only in their content, which is a header (headline plus an intro line) and a body.
- **Open:** panel scales 0.96 → 1 and fades in with the scrim over 300ms on an expo ease-out (`cubic-bezier(0.16, 1, 0.3, 1)`). The panel grows from the scene object that was clicked.
- **Stagger:** content blocks rise 6px and fade over 280ms, starting 60ms in and 35ms apart, capped at 8 steps.
- **Close:** the same scale and fade reversed over 220ms on an in-out curve (`cubic-bezier(0.455, 0.03, 0.515, 0.955)`). Content stays put while the panel leaves.
- **Reduced motion:** no scale, rise or stagger. A 150ms fade only.
- Closes on ×, scrim click or Escape. Focus is trapped inside while open and returns to the trigger on close.

### Resume Paper (signature)
*The one place the page itself leaves the glass.* The boat (the snowman in winter) opens the resume as the actual PDF page, set on white paper with a soft paper shadow and no glass. It is sized to fit the screen with no scrolling: the page height is 90% of the screen, leaving the same 5vh margin above and below as the glass panel, or narrower on small screens. Open PDF and Download glass buttons sit left of the close button, and clicking the page opens the PDF.
- **Reveal:** the whole page fades in while zooming gently from 94% to full size (520ms, expo ease-out `cubic-bezier(0.16, 1, 0.3, 1)`), its shadow fading in 120ms behind. Transform and opacity only.
- **Close:** the shell's 220ms fade. **Reduced motion:** no zoom; the page fades in with the shell.

### Project Grid (Projects)
*Six projects, each a picture with its name pinned on.* The tree's page (swapped with the resume at the owner's request; the cards run BHO, contice, BCAN, Amealgo, Rainfall, Recreon, contice and BCAN swapped at the owner's request) opens with a lowercase "projects" title in Univers Next Pro (500, a touch lighter at the owner's request, 28–44px) and a row of filter pills: All, Web, Mobile, Branding. The chosen filter sits on one soft white pill with the resting shadow, and clicking another filter slides that pill across to it (420ms, ease-out; it moves and resizes, no fade; instant with reduced motion); the chosen label turns ink, the others are muted text. A filter hides the cards whose tags don't include it, and the rest fade up 8px over 360ms. Tags live on each card's `<li data-tags>`: BHO and BCAN are Web, contice is Mobile and Branding, Amealgo is Mobile, Rainfall and Recreon are Branding. A hairline separates the header from the cards, and the header scrolls away with them. Below it is a grid of 16:10 project cards (two columns on desktop, one on phones) that runs down the page and scrolls, so more projects can be added: BHO (Blue Hill Observatory), BCAN, Contice, Amealgo, Rainfall and Recreon. Each card is an image with the site's 9px corners and the resting shadow. A frost chip on its lower left carries the name (semibold look) and year (muted), if known. Like every page, Projects has the frost × button in the top-right corner, set one panel padding in from the top and right (the same margin as the title on the left and the cards on the right), so the card has even spacing all round; About Me uses the same spacing for its ×. On Projects (the list and inside a project) the × fades out over 240ms while you scroll down and fades back in when you scroll up or reach the top; it can't be clicked while hidden, and it reappears if keyboard focus lands on it; Escape or a click outside the panel also closes it, and Back leaves a project. The gap between images equals the panel's padding, so every image has the same margin all round, to the panel's edge and to its neighbours (about 36px). Image proportions adapt to the screen, and real images cover their box. The one-line description appears in the gap just below its image (8px down, one line), so it never changes the spacing. On desktop it is always read in full: the descriptions were trimmed with the owner (BHO "A staff tool for logging and reviewing Blue Hill Observatory's weather data.", BCAN "A grant tracker and cashflow page, redesigned for older users.", contice "A 311 noise-complaint app that turns complaints into music.", Amealgo "An app connecting lonely college students through food.", Rainfall "Brand identity for a student-led Python tutoring platform.", Recreon "Brand identity for an app that connects people through sports."), and where a card is still too narrow the line steps down from 13px to no smaller than 11px (xpLayout); an ellipsis only remains on windows near 1024px wide, for BHO. The grid never clips, so a lifted card and its shadow always show in full. On phones (720px and below) the cards stack in one scrolling column of 16:10 images, each with its description always shown below, separated by the same panel-padding gap (about 18px). Below each image is room for a one-line description (body small, muted). It is hidden at rest and rises 4px into view over 260ms on hover or keyboard focus. Touch screens, which cannot hover, always show it. Hovering also lifts the image 3px with the Lifted shadow. Clicking a card opens its case study. Reduced motion: the description fades with no rise, and the image doesn't lift.

### Loading Intro (signature)
*The logo opens the site.* On every page load, a frosted-glass layer covers the scene (warm white at 58% with a 24px backdrop blur, so the painting shows through softly; never a solid white. The logo draws itself on as vectors, centered at 20% of the screen's width (150–260px), so it stays sharp at any size (it replaced the earlier video, which looked soft). Each part is the logo's exact filled shape, revealed by a mask that strokes along the part's centerline, with the original logo video's order, timing and curves, measured from it frame by frame:
- **145–1355ms:** the black R, from the foot of its stem up, across the top, round the bowl and out along the tail (eases in and out).
- **310–720ms:** the top green arc, from its lower end up (speeds up).
- **840–1280ms:** the big green arc, from inside the R down and round to its lower-right end (starts quick and settles).
- **1585–1795ms:** the smile's eye, left to right (eases in and out).
At 1.9s the outro begins:
- **0ms:** the smile's eye fades out (300ms, linear).
- **150ms:** the two strokes slide off along their own paths at a steady speed (700ms, linear), each keeping its exact length: the black R runs down out of the bottom edge, the green C runs along its circle and out along its upper end.
- **535ms:** the frost fades out (400ms, ease-out) and the scene clears under the lines.
The drawing waits for the page to finish loading (1.2s at most), so it doesn't compete with the scene's images. Its clock moves only by real frames, at most 34ms a frame, so a slow or busy device slows the drawing down instead of skipping ahead; the outro's slide uses the same clock, and the frost clears from it too, never on a separate timer. A click or tap skips it (220ms fade). Reduced motion: no intro. About Me no longer plays the logo animation; it opens straight onto the page and its reveals start as the panel opens.

### Site Icon
The browser tab icon is the logo, from its own file (`assets/favicon.svg`): the R and the smile's eye are black when the browser is in light mode and white in dark mode, so the icon stays visible on dark tabs; the green arcs never change. The footer keeps the plain logo (`assets/about/logo.svg`). The tab title is "ryan choi", in lowercase like the footer name, at the owner's request.

### Analytics
*Counting visits, invisibly.* GoatCounter (cookie-free; no personal data, so no cookie banner) counts page views. The script is GoatCounter's official `count.js` copied into `assets/count.js` (from its GitHub repo, ISC license) and loaded async at the end of `<body>`, so the site runs only code it holds; it posts to `https://rjchoi.goatcounter.com/count`. It skips localhost, so local previews aren't counted. Opening a section also counts as a GoatCounter event (`track()` in the scene class): `about`, `projects`, `resume`, and `case-study/<id>` for each case study (amealgo, bcan, bluehill, contice, rainfall, recreon). Nothing on screen changes. The owner reads the stats at rjchoi.goatcounter.com.

### Link Preview
*The homepage, ready to share.* Shared links (LinkedIn, iMessage, Slack and others) show `assets/og-image.jpg`: a 1200 × 627 picture of the spring homepage (the scene alone: no tally, chips or cursor; captured at 2× and scaled down, 76KB JPEG), with the title "ryan choi" and the description "Ryan Choi's portfolio: UI/UX design, branding and interface design." Without these tags LinkedIn picked one of the scene's transparent layer files, which it showed with black where it was see-through. To refresh LinkedIn's saved preview after a change, paste the link into LinkedIn's Post Inspector.

### Season Tally
*A shared count, top left.* Plain text, no pill, 20px from the left and 18px from the top (16px and 14px on phones): set in JetBrains Mono (Google Fonts, the owner's chosen typeface for the tally only): a 15px line icon for the season (a seedling, a tulip, a pumpkin, a snowman), then the count (500, no thousands separator) and the label (400, 85%), 14px (13px on phones), lake ink with a soft white glow. The label follows the season on screen: spring "plants watered", summer "flowers picked", autumn "pumpkins harvested", winter "snowmen created" (singular at 1), matching what the gardener does in each season. It crossfades (160ms) when the season changes.
- **Counting:** each new hover on the garden (spring, summer, autumn) or the snowman (winter) adds one; the garden doesn't count in winter. Repeat hovers less than 400ms apart are ignored. The number goes up at once with a small bump (1.25 → 1, 320ms; none with reduced motion).
- **Shared:** the counts are one total for every visitor, kept on the free Abacus counter service (abacus.jasoncameron.dev, namespace `seasons-scene-k4m7`, one key per season; reset to 0 on 2026-12-16 at the owner's request by moving to this fresh namespace, since the service only resets counts with an admin key the old ones never had), since GitHub Pages can't store data. The page reads all four on load and adds one per hover; the service's answer then corrects the number. If the service can't be reached, the tally stays hidden instead of showing a wrong number.
- It ignores the pointer and isn't read out by screen readers. The season note "scroll to change the season" was removed at the owner's request. The keyboard section chips sit 44px from the top, under the tally.

### About Me Page
*Balanced rows: photo, words, photo.* There is no visible header (no logo or "About Me" title, at the owner's request); the page opens straight onto the first row, and a screen-reader-only "About Me" heading still names the dialog. On phones the first row starts 40px lower so the Seattle print clears the ×. As on Projects, the × fades out while you scroll down and back in when you scroll up or reach the top (it stays if keyboard focus is on it). The body alternates sides so neither column carries all the weight:
- **Row 1:** the Seattle photo on the left; on the right, the lead "Hi, I'm Ryan Choi!" (Univers Next Pro semibold look: 500 plus a 0.02em stroke, about 0.6–0.9px, 30–46px fluid, −0.025em; sans serif at the owner's request) over a meta row and a muted subline (17–20px). The meta row (15px, reading grey, 8px apart) pairs a muted 18px line icon with each fact: a map pin for "Boston, MA" and a graduation cap for "BS Computer Science and Design, Northeastern" (Northeastern in ink). The email and LinkedIn were removed from this row at the owner's request; they live in the site footer.
- **Row 2:** on the left, the two questions as two soft white cards (55% white, 20px corners, a soft shadow, 22–26px padding), 28–40px apart, the second set in 24–64px from the left so the pair steps down. Each card has a small green number ("01", "02", Univers Next Pro semibold look, 13px, 0.08em, #1a9670) over the question in Univers Next Pro (500, 18–23px, −0.015em; sans serif at the owner's request). Each card rises 20px and fades in, then its question gets the block reveal; on the right, the Strasbourg cutout.
- **Row 3:** on the left, the closing lines (Body long 17px, reading grey; "UI/UX designer", "branding", "interface design" and "user-centered digital experiences" in key black; the subline lifts "how people interact with technology"); on the right, the typed quote.
- **End:** the "Software I use" title and the bubble band.
Rows are vertically centered against each other, with 40–80px between them. At 720px and below each row stacks with the photo first. The owner approved a light trim of the copy: the first sentence split into the lead and subline, "UI/UX designer and design intern, while also leading" became "UI/UX designer and led", and "As such," "And" and "both" were dropped. Later, to cut repetition once the meta row named the school and degree, the subline became "A third-year student who's always been curious about how people interact with technology." (folding in Row 2's lead-in line, which was removed).

### About Me Text Reveals
The same moves as the case studies. Headlines ("Hi, I'm Ryan Choi!" and the two questions) use the block reveal: a bar in the logo green (#21b685) sweeps across each line, the charcoal words fade in on top of the full bar, then the bar retracts to the right (1.3s, on the case studies' `cs-br` keyframes). The words are never drawn in the bar's color. The words are visible text at rest: they are hidden (plain `color: transparent`) only while waiting for their turn, and fade in through a separate `br-ink` color animation (754ms, so over 40–58% of the sweep) that has no end keyframe and so always lands on the real color. Every browser animates plain color; the earlier build animated `-webkit-text-fill-color`, which some Safari versions don't animate, so one Safari visitor saw blank headlines. If the reveal can't run (no IntersectionObserver, or animations off), the words simply show. The other lines (each meta line, the subline, the closing lines, the quote and "Software I use") rise 24px and fade in (700ms opacity, 900ms rise). Within a block, pieces go in reading order, 110ms apart. The first row plays as the panel opens; every later block plays as it scrolls into view (18% visible, 10% up from the bottom), and anything left plays at the very bottom. Each plays once per open. Reduced motion: no reveals, all text simply shows.

### No Orphans (About Me and Projects)
On phones each project card's description wraps under its image; its last two words are joined with a no-break space in the markup (`&nbsp;`), plus `text-wrap: pretty`, so no description ends on one word. Checked at 320, 360, 375, 390, 414 and 430px wide.

No paragraph, question, meta line, caption or quote ends on a line holding a single word. `noOrphans()` joins the last two words of each with a no-break space when the page opens (the quotes get the same join in their list), which works in every browser; `text-wrap: pretty` helps where supported. Checked at 390, 430, 1024, 1280, 1440 and 1920px wide.

### Site Footer (About Me and Projects)
The end of About Me and of the Projects list (not inside a case study), after a hairline and 56–96px of space. Three columns on desktop, stacked on phones. **Left:** the logo (34px) beside "ryan choi" (Univers Next Pro 500, 26–34px), and below it a moon or sun (moon 7pm–6am) with the current time in Boston (updates every 30s) and "Boston, MA" (15px, muted). **Middle:** the four pages as quiet text links, "projects", "about me", "resume", "playground" (16px, muted, ink on hover; a 2×2 grid on phones): the current page scrolls back to its top, another closes this pop-up and opens that one from its scene object. **Right:** "Let's chat!" (muted), the email (ink, a mailto link) and a row of icons, LinkedIn and email (22px, faint, ink on hover). **Below, centered:** "© 2026 Ryan Choi" (14px) and "Last updated: MM-DD-YY" (Label, 11px uppercase), kept current with each push (`data-foot-updated` in the footer template). Inspired by a reference the owner shared, not a copy. On About, the software burst now fires once the bubble band has fully scrolled into view (the footer sits below it).

### Typed Quote (About Me)
One quote under the description, above a hairline. It types itself out once its block has risen into view after the intro (500ms later, about 22–44ms a letter, with a short pause after punctuation), with a blinking caret. Hovering it with a mouse (or tapping it, or its "Hover for another quote" / "Tap for another quote" button) erases it quickly and types the next quote, cycling through all twelve. A hover and a click together count once. Every quote sits invisibly in the same grid cell, so the box always keeps the longest quote's height and nothing below it jumps. Quotes are 500 weight, 19–24px fluid, in ink. Only Steve Jobs's "Design is not just what it looks like and feels like. Design is how it works." shows an author ("— Steve Jobs", fading in once typed). The other eleven are the owner's list, capitalized and ending with a period. Screen readers hear each quote once, whole (aria-live), not letter by letter. Reduced motion: quotes swap whole, with no typing.

### About Me Photos
Two photos in `assets/about/photos`, compressed to WebP with their metadata (including location) stripped:
- **Mount Olympus, Seattle** (`seattle-1600.webp`, with a 900px copy for phones via `srcset`): shown whole, never cropped, as a print (below).
- **Strasbourg, France** (`strasbourg-cutout.webp`, 560 × 560): head and shoulders cut out of the original (background removed with a portrait segmentation model, the edge firmed so no bright halo from the wall shows). The sunlight was toned down: on the face and neck (a feathered area above the collar) brightness above 0.3 keeps only 42% of its extra light, and the sunlit skin takes the shaded neck's natural color ratio (sampled from the photo) with a touch of fine grain where the sun had wiped out texture; the sweater and collar get almost the same roll-off (above 0.3 only 40% of the extra light is kept), so the sunlit side of the sweater is no brighter than the sunlit face. It stands on a dark slate card (#2b343d, lit a little behind the head, resting shadow), so the cut edges at its sides sit on a ground. It's up to 420px wide (78% on phones).
- **Prints:** each photo sits in a white paper frame (10px, 6px outer corners, 2px on the photo) set at a slight angle (Seattle −2.5°, Strasbourg 2°, alternating like the rows), with 14px above and below and 10px at the sides so a raised corner never touches the scroller's edge; under the pointer it straightens to 0° as it tilts. The Seattle print has a place caption centered under it (14px, sentence case, muted); the Strasbourg cutout has none. Each has alt text describing the scene, the shared reveal stagger and lazy loading.
- **Glass tilt (hover):** under a mouse each photo tips toward the pointer (up to 7° on each axis, with 900px perspective) and lifts 2% with a soft, even shadow (0 8px 22px at 16%, plus 0 2px 6px at 8%). About's scroller reaches almost to the panel's edge (its padding is the panel padding less 2px, offset by a matching negative margin, so content doesn't move), so that shadow fades out fully instead of being cut off at the left. A sheet of glass catches the light: a soft glare follows the pointer and a bright 1px rim shows at the edge. On leave it eases back over 500ms. Mouse only; off under reduced motion.

### Software Bubbles (About Me)
*The tools, as balls you can play with.* A band at the bottom of About Me (`.ab-field`, in the page's flow, under a "Software I use" title) holds nine official logos: Adobe Illustrator, Photoshop, After Effects, InDesign, Figma, Framer, Webflow, Wix and Squarespace. They're saved locally in `assets/about/icons` (sources in its NOTES.md).
- **Size and layout (a ring):** the balls rest in one ring of logos centered in the band. The band is up to 440px tall (92% of its width on phones). The ring and the balls are sized together, so the ring fills that height with neighbors 8px apart (about 106px balls on a laptop, 69px on a phone, 150px at most). Each ball has a home on the ring; the band's full width stays free, so a crowd pushed aside by the cursor has room.
- **Look (frosted glass):** each logo fills 39.6% of its ball, with a faint drop shadow. The ball is milky glass: 58% white that blurs and saturates what's behind it (12px), a soft glow along its bottom (light passing through), a bright 1px white rim and inner top edge, a specular crescent of light across the top-left, and a drop shadow under it. On hover it gains the lamplight glow; held, it lifts with a deeper shadow. The owner chose this slightly see-through look over the earlier solid white. These balls are the one exception to "no circles".
- **Burst:** the balls stay hidden until both the intro has shown the page (or been skipped) and the reader has scrolled to the bottom of the page (or the page is short enough that the band is already in view). Then the balls launch one after another, 70ms apart, from the bottom center of the panel. Each flies outward on its own spoke of a ring, growing from 40% to full size, then floats up on a soft spring to its home on the ring (about 2s each). This intro is unchanged; only the resting shape is now a ring.
- **Turning ring:** the ring turns slowly clockwise, one full turn every 40s, so every home moves along it and the balls follow (push, toss and drift all still apply). Reduced motion: still, no turn.
- **Homes:** homes aren't tied to one ball. Each frame the closest ball–home pairs are matched first, so a ball never has to squeeze past others to reach its spot. Left alone, each ball drifts slowly around its home (two layered waves per axis, up to about 14% of a ball each way), so neighbors brush and nudge each other while the ring always reads as a ring.
- **Cursor and finger:** the cursor (or a finger pressed on the band) repels the balls. Within reach (the ball's radius plus 110px, measured to its center) a ball is shoved straight away from it, harder the closer it is: (reach − distance) ÷ reach × the ball's own heft, 6–18px a frame, so some give way more than others. Out of reach it eases back home, 8% of the way each frame. A ball that isn't fully in the band yet isn't pushed.
- **Collisions:** bubbles never overlap, not even at launch. They always keep at least a 4px gap. They bump off each other and the band's edges, solved eight times a frame. A pair pinned against the top and bottom edges slides apart sideways, since the band is shorter than two bubbles stacked. Each bubble launches from its own spoke of a small circle, and a straggler still below the band floats up into it rather than snapping.
- **Grab and toss:** any ball can be grabbed and tossed with a mouse or a finger (no page scroll while dragging a ball). A tossed ball slows down and settles into the nearest free home.

The balls stay inside the band, so they never cover text or photos. Only transforms change. Reduced motion: the balls sit still at their homes. Each logo has alt text, and the band is a list labelled "Software I use".

### Amealgo Case Study
*Find your community through food.* The Amealgo card ("Amealgo · Fall 2025", an HCI semester project; the app began as BudgetBite) opens the case-study system, built from `assets/amealgo/content.js`, in Amealgo's green `#307A59` with Univers Next Pro like every case study. There is no teardown or shift. Context sits beside the deck's phone of scattered social apps. The approach (BudgetBite to Amealgo) shows the paper sketches beside their hi-fi versions, with two stat tiles (10 testing tasks, 7 fixes). The app's four features are a numbered list beside the community join cards, and the design style (Mulish, green and white) sits beside its board. Usability testing is before/after pairs in tabs (Chat, My Recipes). Final designs are three-phone boards in tabs (Communities, Chat & groups, Recipes, Create, Profile), with the outcome as the section's line. The reflection is three numbered points beside the community preview, then the prototype walkthrough in the phone player (the sign-in email is covered in the recording). The card's cover is a grid of phones with dark bezels tilted 14.47° on pale blue (#CBDFE2), like contice's.

### Rainfall Case Study

*A brand that grows.* The Rainfall card ("Rainfall · Summer 2025", tagged Branding) opens the case-study system, built from `assets/rainfall/content.js`, in Rainfall's navy `#28358E` with Univers Next Pro like every case study. There is no teardown or shift. Context sits beside the mark alone on cream. The approach shows the sketch sheet beside two stat tiles (3 logo concepts, 1 week for the animation), then three numbered cards (pushback, the case for negative space, the pick). The design style (Mulish, navy and sky blue) sits beside its board, with the navy swatch relabelled from the source's "#E16F39". The outcome sits beside an embroidery mockup, and the logo animation closes the page in the wide player, muted on loop with a "Play with sound" button. The card's cover is the logo lockups board recomposed at 16:10: on white, on navy and stacked on cream.

### Recreon Case Study

*Match, chat, play.* The Recreon card ("Recreon · Summer 2025", tagged Branding) opens the case-study system, built from `assets/recreon/content.js`, in Recreon's green `#009964` (labels in the darker `#007A50`) with Univers Next Pro like every case study. It follows Rainfall's layout: context beside the headband mark; the approach with the sketch sheet, one stat tile (6 licensable names) and three numbered cards (too generic, a headband, motion); the design style (Havelock, green and black) beside its board, with the black swatch relabelled from the source's "#FFFFFFF"; the outcome beside the full logo (wordmark and motto); and the logo animation in the wide player with "Play with sound". The overview has five facts (no credit). The card's cover is the logo board recomposed at 16:10: on white, on green, and the board's phone photo with the Recreon icon on its home screen.

### Contice Case Study
*Three tracks, one idea: every noise is a note.* The contice card ("contice · Fall 2026", the NYC Noise Complaint Challenge; contice is always lowercase, as on the posters) opens the case-study system, built from `assets/contice/content.js`, in contice's taxi yellow `#F2C040` (labels in a darkened `#8A6400` for contrast, black text on yellow badges) with Univers Next Pro like every case study. There is no teardown or shift. Context (one onboarding phone beside it) leads into the three tracks. Brand: one short paragraph, then the poster in tabs (final, the design-process board, version 5, version 1), each on a warm paper mat with a one-line caption. The metaphor: three numbered points beside an onboarding phone. Product: screens captured from the live Figma Make prototype (contice.figma.site), two or three phones per tab on the same mat, each tab's text in a narrow column beside them, ending with the prototype's mock App Store listing. The card's cover is a staggered grid of screens tilted 14.47°. Motion: the opening animation in a phone-shaped player beside a three-step story, playing silently on a loop, with a "Play with sound" button that replays it once with the sound effect. No outcome or reflection for now.

### BHO Case Study
*A new product, told through how it was designed.* The BHO card ("BHO · Fall 2026") opens the case-study system, built from `assets/bho/content.js`, in BHO's blue `#006899` with Univers Next Pro like every case study. There is no teardown or shift. Context sits beside BHO's daily observation sheet. The Claude Design story is one short paragraph and Claude Design's greyscale lo‑fi in tabs, one per page. Then four decisions the wireframes surfaced, as a numbered list beside the Replace dialog, and the design system in tabs (color, type, atoms, molecules, organisms), in the same order as BCAN. Final designs shows my hi‑fi, one tab per page (head, one line, the screen), with a "See all N states" button for Today's entry, Past entries and Historical import that opens the page's full board. The reflection is three numbered points beside the lo‑fi dashboard stacked over the hi‑fi. Then the walkthrough. The outcome is left out for now.

### BCAN Case Study (signature)
The layout, style and motion below are now a reusable system for every case study: see **`docs/case-study-system.md`** (sections, content schema, tokens, motion, images, checklist). Only the accent color and font change per project (`theme` in its `content.js`). Text never stands alone: every block of copy sits beside or right above an image, the copy is a head plus one or two sentences, and lists stop at four items, so no screen while scrolling is only words.

*A before/after story in two palettes.* The BCAN card opens a long-form case study that fills the whole pop-up edge to edge (no panel padding, no top bar), built from `assets/bcan/content.js`. A sticky section list sits on the left with Back at its top: the same rectangle frost-glass Back (44px, small uppercase “← BACK”) as the other project pages. Below 1080px the list hides and that Back button sticks to the top instead. The title sits on one line with a longer lede beneath. All copy uses US spelling and every line joins its last two words, so no word sits alone on a line at any size. Sections are uppercase labels in BostonCAN orange at 15px (the same size as the screen names, in both halves; the fact-sheet keys are orange too but stay at 11px, and the client's name sits on one line) with big sentence-case heads and one or two sentences of copy, with pull lines (a 3px BostonCAN-orange rule) and stat tiles carrying the weight. The teardown is a stack of three Before cards, each with three numbered callouts: a grey card with pink fading in from the right, a red dot, a bold 2–3 word problem, one muted line and a numbered list, beside the cropped Before screenshot. Numbered red outlines are drawn over the screenshot (not baked in) and draw in one by one on reveal; the numbers match the list, so colour is never the only signal. At "So here's what I changed" the whole page shifts from muted grey to white, and into the owner's own design system's color, BostonCAN orange #E16F39. The type is Univers Next Pro throughout, as in every case study. A drag slider compares the old and new grant lists and sweeps once on reveal. The three flaws sit behind numbered tabs, one at a time. There is no Context section: the teardown follows the overview, each flaw with two callouts. Then come the process (lo-fi wireframes and two stat tiles), the design system in tabs (foundations, atoms, molecules, organisms, pages) and the five final screens in tabs, each a head, one line and its board. Cashflow shows all four of its frames as a 2 × 2 board with even 100px margins all round. The outcome's text sits on the title's bottom line, centred in the space to its right; below it are three image cards on a gray mat, each cropped to what its caption names. Visible filters is a full-width strip on top: just the filter chips and the open Due Date popover, with the page behind the popover filled with the design's background gray so nothing repeats the grants page below it. Under it, Familiar layouts (the whole grants page, about 60%) sits beside Direct interactions (the edit dialog, centred with even space all round, about 40%). Those two columns follow the images' aspect ratios, so both show whole at the same height and their bottoms line up. On phones they stack. The side menu sits one gutter (`--cs-pad`) from the panel's left and top edges, both at rest and while it sticks. It ends with a muted walkthrough video that autoplays in view, with controls. Section heads reveal behind a bar in a light tint of the accent that sweeps across each line; the words fade in on it, then it retracts. Reveals are staged: inside each block, the label, heading, copy, list items and images ease up one after another in reading order (32px rise, no blur, 800ms fade, 120ms apart, starting once a block is 12% clear of the bottom edge). Images rise further (64px, from 0.96 scale) and settle from a 1.12 zoom inside their frame over 1.6s. The pull lines' orange rule draws down, the fact sheet's hairline draws left to right, each problem card's red dot sends out two rings, the Before callouts pop in (from 1.25 scale) one by one after their screenshot lands, the compare knob swells under the pointer, and the section list's dot grows in. Under reduced motion everything is a 150ms fade, with no slider sweep, no ring and no autoplay.

### Case Study (signature)
*The card becomes the page.* A project opens inside the same panel. A frost Back button and the "Projects" crumb sit top-left (the panel's × stays top right). Below them the story (left) scrolls past a sticky 16:10 figure (right), the same shape as the cards so a card morphs into it without distortion. The story is a kicker, the Display title, a lede, a hairline-topped meta grid (Scope, Client, Year…), then generous sections, each made of a kicker, a Heading headline and two or three short Body long paragraphs. The figure cross-fades (450ms, settling from 1.03 scale) to the image of the section crossing the middle of the scroller. On phones the figure sticks to the top on paper-back so the story scrolls under it.
- **Open:** the card's name grows from its chip into the title, and the card's image glides into the figure's place, over 560ms on `cubic-bezier(0.32, 0.72, 0, 1)` (FLIP, transform only). The list fades out over 200ms, and the kicker, lede, meta and first section rise 10px and fade in over 380ms, from 220ms, 45ms apart.
- **Back:** Back or Escape brings the project's card into view, then the title shrinks back into its chip (or, if it is scrolled away, the name fades in) and the figure glides back into the list image over 480ms, while the page fades out over 200ms and the rest of the list fades back in. Focus returns to the project's card.
- **Reduced motion:** a 150ms cross-fade between the views; no movement.
- **Images:** every image is a labelled placeholder until real ones arrive. Each project's first figure image is the same picture as its list image, so the morph stays seamless.

### Buttons
- **Shape:** gently curved (9px), 44px tall, 16px side padding.
- **Glass:** frost fill, frost edge, resting shadow, ink label text, with an optional trailing glyph.
- **Hover / Focus:** frost-lit fill plus the lamplight ring (200ms ease). On press it scales to 0.97 over 120ms. Focus shows a 2px ink outline on the edge.

### Playground (removed for launch)
The Playground pop-up, its nav chip and its footer link were removed at the owner's request; the owner will add Playground after the site is published. The garden has no hover pill and opens nothing; hovering it still glows, shows the gardener and counts in the season tally. The earlier Playground design (the floating tile "assembly") is in the git history if needed.

### Cards / Containers
- **Corner Style:** 9px; the image slot inside is 6px.
- **Background:** frost-dense (glass on glass).
- **Shadow Strategy:** resting at rest, Lifted on hover.
- **Internal Padding:** 10px.

### List Rows
- **Rest:** no fill. Title and right-aligned date on one line, description below, separated by ink hairlines.
- **Linked rows:** hover adds a frost-dense surface, frost edge and lamplight ring, and the trailing → nudges 3px right. Static rows get only a faint frost tint.

### Navigation
- **Scene objects** are the primary navigation: house, tree, boat (the snowman in winter) and garden.
- **Section chips:** a row of frost chips top-left (label type, 32px tall). They are invisible until a keyboard user tabs into them, and stay visible under the scrim while their pop-up is open. Touch screens don't get these chips; the home bar does their job there.
- **Home bar (touch screens only):** phones and tablets have no hover to discover the scene objects, so a glass pill sits at the bottom center of the screen (20px up, plus the phone's safe area) with Resume, About Me and Projects, About Me in the middle at the owner's request (moved there from under the season tally at the owner's request). It is the hover label's material and type: white 0.92 glass, the label shadow, 12px uppercase Univers 500 with the semibold outline at 0.07em, and the label's entrance (a .25s fade with a .94 → 1 scale from its bottom center, `cubic-bezier(.2,.8,.2,1)`). It appears when the intro ends and fades out while a page is open. Each button opens its page from the same object as the keyboard chips, so the analytics count it the same way; a press scales it to 0.96 with a faint ink tint, 38px tall targets. Shown only for `(hover: none) and (pointer: coarse)`, so mouse users see the scene as before.
- **No grey tap flash:** the browser's tap highlight is off site-wide (`-webkit-tap-highlight-color: transparent` on html), so filter pills, cards and buttons on phones show only their own press feedback. The filter pills also take `touch-action: manipulation` (no double-tap zoom delay), and a filter change lays the cards out once instead of once per card, so the white pill's slide stays smooth.

## Performance (smooth on slower computers)
The look and motion are unchanged; the work behind them was trimmed (December 2026, measured with the CPU slowed 4×):
- **Lite mode (browsers without a graphics chip):** with hardware acceleration off (for example Edge with "Use graphics acceleration" unchecked), every frosted-glass blur is redone on the processor each frame, which made the scene stutter. A tiny script at the top of `<head>` checks whether the browser has hardware-backed WebGL (or names a software renderer such as SwiftShader) and, if not, adds `html.is-lite`: the backdrop blurs are switched off, the glass becomes denser to stay readable (frost 0.62 → 0.84, dense 0.74 → 0.90, the page-open dimming 0.16 → 0.32, the intro frost 0.58 → 0.94), and the canvas's small blur filters are skipped. Everything else (scene, motion, layout, artwork) is the same. As a backup, if the scene keeps drawing under about 24 frames a second for 2 seconds after the intro, lite mode turns on then. `?lite=1` / `?lite=0` force it for testing. Measured with software rendering at 1920×1080: hovering the tree 27 → 60 fps, the boat 11 → 30, scrolling seasons 14 → 41, opening About Me 6 → 52.
- **Pre-painted scene pieces (load speed):** the boat cut-out (boat, reflection, rope and the inpainted water behind it) and the garden patch used to be worked out on the visitor's device at load. That froze phones for several seconds while the intro played (about 10s on a 4×-throttled phone, nearly all the garden's blurred brush dabs). They are now baked once into `seasons/<season>-boat.webp` (spring–autumn) and `seasons/<season>-garden.webp` (all four), quality-95 WebP, about 14–19KB each, and drawn in on load. On screen they match the live painting to within about 1/255 on average. `bakeBoat` and `paintGarden` stay in `index.html`; `tools/bake-scene.js` and `tools/bake-scene.py` regenerate the files if a plate changes. Measured (iPhone 13 emulation, 4× CPU, slow network): page ready 12.5s → 1.3s, intro done 16–20s → 4.9s, longest freeze 10s → 0.17s.
- **Autumn house corner (artwork fix, December 2026):** at the owner's request the autumn plate got the light corner board and thin dark line down the house's left edge that the other three seasons have (copied from the summer plate, 1px to the left to match autumn's wall, recolored row by row to autumn's light, the bin left untouched). The house's reflection in the lake got the same corner: a light strip then a thin dark line painted along the reflected wall's wavy left edge row by row, at the strength summer's reflection shows. The beige wall and its reflection also got the soft smudge marks the other seasons' walls have (autumn's was about a third as textured): the brush texture of spring, summer and winter (spring and summer only for the reflection) at the 2–14px scale, carried over as a brightness change of at most ±6%, kept off the windows, sills, porch and outlines, so autumn's own colors stay. Edited in `seasons/autumn-plate.webp` itself and re-saved at the same quality (about 91), so no extra file or download: 145KB → 151KB; the rest of the plate is unchanged to within half a shade on average.
- **Frozen backdrop behind open pages (December 2026):** the pop-up's look came from live blurs (the scrim blurs and dims the scene; the panel's frost adds a second, saturated dusk wash, since Chrome stops a nested blur at the blurred pop-up). Live blurs are redone every frame anything moves above them, so scrolling a page, revealing text or opening and closing re-blurred the whole screen. The scene is paused behind an open page anyway, so `freezeBackdrop()` paints that blurred picture once when a page starts opening: the visible scene's pictures and canvases as placed at that moment, at a quarter size (a ready quarter-size copy of each plate is made in the background), through the same blur and dim, plus the season tally. It is shown just under the pop-up and fades in and out with it. The panel's second wash becomes a plain color under its own background. The live blurs are off until the page has faded out. Measured against the live look: within 1/255 on average (under 1.5% of pixels more than 8/255 off, mostly the blurred tally text). Skipped where canvas filters aren't supported (the live blurs stay) and in lite mode.
- **Warm-up after the intro:** 4s after load, one small job per idle moment: spring's falling-leaf colors first, then each other season's plate, tree and reflection decoded ahead (`img.decode()`) with its leaf colors and quarter-size plate, nearest seasons first. The first scroll into a new season used to stall while a 2752×1536 plate was unpacked. (A bug read all four trees' leaf colors on the very first frame, during the intro; the smoke now has its own flag.)
- **Canvases redraw only when they change:** a canvas that is redrawn is sent to the screen again, so the falling-leaf canvases (760×1040, one per season), the winter snow canvas and the reader are left alone while blank or unchanged; they used to be cleared every frame.
- **The reader under the tree:** his reflection in the water is the painted figure copied upside down at 0.41, the same strength the old second painting at 0.32 gave, instead of being brushed a second time, so a new pose costs about half. The last 16 poses are kept for reuse.
- **Scroll handlers:** the ones that measure the page (the case studies' light/dark switch, the project figure, the ×'s hide on scroll, the About bubbles' burst, the end-of-page reveals) run at most once per frame and write only when a value changes; every write used to re-check the page's styles.
- **Spring first:** spring's plate, tree and reflection load at high priority (the plate also preloaded from `<head>`); the other seasons load at low priority behind them. The intro starts as soon as spring has loaded (or at the page's load event, or 1.2s, whichever comes first), not after every season.
- **Falling-leaf colors** (read from each tree's pixels) are prepared 4s after load, or on the first tree hover, instead of during the intro.
- **Only the seasons on screen are drawn.** The wipe shows at most two seasons, so the boat, the reader under the tree and the tree's sway are drawn for those alone; the others keep their state ticking so they are current the moment they slide in. The chimney smoke keeps rising off screen but is only drawn while winter shows.
- **Smoke from one soft dot.** Each puff is stamped from one pre-made soft dot (the puff's own radial gradient), scaled and faded, instead of building a new gradient for about 400 puffs every frame. Same plume.
- **The reader is painted once per pose.** His slow nod and page turns are rounded to about a tenth of a pixel, and the painted figure is reused until the pose changes (about twice a second instead of every frame), then faded as a whole.
- **The scene rests behind open pages.** Once a page has finished opening (360ms), the scene stops redrawing, so the browser isn't re-blurring the whole screen under the frosted panel every frame. Its clock stops too, so on close it carries on from exactly where it was.
- **No hidden blur behind case studies.** A case study's 94% background hides the panel's own blur, so that blur is off there (the pop-up's dimming blur stays).
Second pass (December 2026, 1440×900 at 2×, software rendering, so a graphics chip runs faster): first scroll through the seasons 41 → 2 dropped frames; scrolling About Me 96 → 1, a case study 156 → 16 (of about 290 frames), the project list 23 → 1; filter changes 28 → 4; opening About Me's slowest frames 117ms → 33–50ms; the scene's idle main-thread work 344 → 243ms a second. A phone (iPhone 13 emulation, CPU slowed 4×) holds 60 fps opening and scrolling About Me and a case study.
First pass results: scene idle 11 → 35 fps, winter 12 → 26, hovering the tree 3 → 26, About Me open 12 → 60, case-study scrolling 8 → 19 (headless software rendering; real machines with a graphics chip run faster). Pixel checks: spring to autumn identical, the reader within 2/255, the smoke smoother, case studies within 9/255.

## Do's and Don'ts

### Do:
- **Do** build every new surface from the shared glass tokens (`frost`, `frost-edge`, resting shadow, 9px), never with restated values.
- **Do** keep text in Lake Ink on frost and let the season supply all colour.
- **Do** reserve Lamplight for hover, press and focus responses.
- **Do** animate only transform and opacity: 300ms expo ease-out in, 220ms in-out out, 150ms fade under reduced motion.
- **Do** keep hover effects behind `(hover: hover) and (pointer: fine)`, and keep touch targets at least 44px.
- **Do** keep the painting at full size on narrow screens and let touch users pan sideways across it, rather than shrinking it.

### Don't:
- **Don't** put an opaque surface over the scene, or push a glass fill above 0.8 white.
- **Don't** introduce a second typeface or a heavier weight than 500 on large text (the semibold look only on small emphasized text; Bold 700 only where the content itself is bold).
- **Don't** let anything glow at rest.
- **Don't** animate `backdrop-filter`, layout properties or the blur amount; and no bounce or linear easing on UI.
- **Don't** alter the season scroll, the artwork or the tuned scene positions and timings to fit an interface element.
