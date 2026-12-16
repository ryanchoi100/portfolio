# Case Study System

The finished layout, style and motion of the BCAN case study, written down so every new case study reuses it
instead of being redesigned. Nothing here needs retyping per project: the layout, type, spacing and animation live
in `index.html` (the `cs-*` styles, `csRender` and `csWire`). A new case study is **one content file plus its
images**.

- **Engine:** `index.html` holds the `cs-*` CSS, `csRender(pv, id)` (builds the page) and `csWire(pv)` (reveals, side menu, slider, video).
- **Content:** `assets/<id>/content.js` adds `window.CASE_STUDIES[<id>]`, which holds all the copy plus the image names and sizes.
- **Starter:** `assets/_template/content.js` has every field, with comments.
- **Images:** `tools/cs_images.py` crops and exports `-1200`/`-2400` WebP files and writes `manifest.json`.
- **Finished examples:**
  - `assets/bcan/` (BCAN · Grant Tracker): a redesign, with the teardown and the grey-to-white shift.
  - `assets/bho/` (BHO · Weather Data Platform): a new product, with no shift, two brand fonts and the AI-process parts (process row, gallery, decisions, lo‑fi/hi‑fi pairs, reflection).
  - `assets/contice/` (contice): three tracks (brand, product, motion), poster tabs and the phone player with sound.
  - `assets/amealgo/` (Amealgo): a team project, with usability-testing before/after pairs, a design style beside its board and a phone walkthrough.
  - `assets/rainfall/` (Rainfall): a brand identity, with the sketch sheet and pitch cards, a design style board and the wide player with sound.
  - `assets/recreon/` (Recreon): a second brand identity in Rainfall's layout, with `accentText` for a light green.

Any Projects project whose id has an entry in `window.CASE_STUDIES` opens as a full case study. Anything else
keeps the simple project page.

---

## 1. Adding a case study (checklist)

1. **Pick the id.** Use the Projects card's `data-open-project`, for example `contice`.
2. **Copy the starter.** Copy `assets/_template/` to `assets/<id>/`, then in `content.js` replace `TEMPLATE_ID` with the id (in two places).
3. **Gather the facts first.** Collect the owner's text (save it as `assets/<id>/source-text.md`) and the design files.
   - Ask before assuming anything that isn't in them: role, dates, team, client, results.
   - Unknowns become labelled placeholders, `[TBD: …]`.
4. **Export the images** with `tools/cs_images.py` (section 7), then paste each name and size into `content.js`.
5. **Set the theme.** Set `theme.accent` to the project's brand color. If that color is under 4.5:1 on white (BCAN's orange is 3.2:1), also set `theme.accentText` to a darker shade for labels, fact keys and numbers (BCAN: `#AD4C1B`, 5.5:1 on white, still 4.5:1 or more on the grey opening); rules, bars and images keep the brand color. Don't set a font: every case study uses Univers Next Pro.
6. **Point the template at the engine.** In `index.html`, replace the project's `<template data-project="<id>">` body with the mount (copy it from BCAN's):
   ```html
   <template data-project="<id>">
     <div class="proj-bar" data-proj-in><button class="proj-back glass" type="button" data-proj-back><span aria-hidden="true">←</span> Back</button><span class="proj-crumb">Projects</span></div>
     <div class="pop-scroll proj-scroll" data-proj-scroll><div data-cs-mount></div></div>
   </template>
   ```
7. **Load the content.** Next to the other content scripts in `index.html`, add `<script src="assets/<id>/content.js?v=1"></script>`. Whenever you change a content file, bump its `?v=` number: otherwise a browser can pair its cached old copy with the new page, and the case study won't open.
8. **Update the card.** Set the Projects card's image to the hero (`thumbnail`). The card's title should match `hero.title`.
9. **Check it** (section 9), then add a short entry for the project in `DESIGN.md`.

---

## 2. The story (section order)

The page tells a STAR story (Situation, Task, Action, Result) as a before → after arc. Sections always appear in
this order, and every one except the hero is optional.

| # | Section id | Content key | STAR | What it does |
|---|---|---|---|---|
| 1 | `cs-overview` | `hero`, `facts`, `about` | — | Title on one line, a one-sentence lede, a 16:10 hero image, the fact sheet and a short "about the client". |
| 2 | `cs-context` | `context`, `challenge` | Situation, Task | Two text blocks, each with a big pull line beside it. With `img`, the block sits beside that image instead (see Text beside an image). Both are optional; BCAN has neither, BHO and contice keep Context only. |
| 3 | `cs-problem` | `problem` | (Before) | The teardown: three red "Before" cards, each with three numbered flaws drawn over the old screen. |
| 4 | `cs-shift` | `shift` | turn | "So here's what I changed." The page turns from grey to white, in the project's accent and font, and a slider compares before and after. |
| 5 | `cs-process` | `process` | Action | Research and wireframes, real stat tiles, then two short beats. Optional extras: `flow` (a process row of steps joined by arrows), `lofis` (early wireframes or versions in tabs: `[tab, image, w, h, alt, caption?]`, with an optional `lofisHead`; `cardsFirst: true` puts the cards above them), `cards` (three numbered cards) and `pull` (a wide closing pull line). |
| 5a | `cs-gallery` | `gallery` | Action | Numbered images shown whole on gray mats, each with a title and one line. Five items lay out as 3 + 2. Use it for wireframes or explorations. |
| 5b | `cs-checklist` | `checklist` | Action | Numbered decisions in two columns, or, with `img`, one numbered list beside that image. Keep it to three or four items. |
| 6 | `cs-system` | `system` | Action | The design system as a ladder: Foundations → Atoms → Molecules → Organisms → Pages. It comes right after the process (and decisions), before the designs it builds, as in BCAN. |
| 6a | `cs-pairs` | `pairs` | Action | An earlier stage beside the final, side by side at the same height (columns follow the aspect ratios), each with a tag (`lofiTag`, `hifiTag`) and an optional note below. |
| 6b | `cs-note` | `note` | — | A label, a head and a short body, plus optional `cards` (three numbered cards, `[title, text]`) so a reflection reads in parts. With `img`, the cards become a numbered list beside that image. |
| 7 | `cs-final` | `final` | Action | The final screens, alternating left and right, or in tabs (`layout:'tabs'`). A screen may add `states: [image, w, h, alt, button label]`, a full board of states behind a "See all" button. |
| 8 | `cs-outcome` | `outcome` | Result | The result, then image "pillars", each cropped to exactly what its title names. |
| 9 | `cs-demo` | `demo` | — | A muted walkthrough video that autoplays in view, and a closing line. With `phone: true` it becomes a phone-shaped player beside numbered `steps`, under the label, head and `body`; `sound: true` adds a “Play with sound” button that replays the clip once, unmuted (browsers only allow sound after a tap); it works in the wide player too, which then drops its native controls and shows `body` under the head. |

- **Badges on a light accent:** set `theme.onAccent` (for example `#111111`) when white text on the accent is too faint, as on Contice’s taxi yellow.
- **No `shift`:** the whole page uses the "after" look (white, project accent and font) from the top.
- **No `problem`:** if there's no "before" to tear down, drop `problem` and `shift` together.
- **Text beside an image:** `context`, `challenge`, `checklist`, `system` and `note` take `img` (with `w`, `h`, `alt` and an optional `caption`). The text column then sits beside that one image (`flip: true` puts the image on the left), and stacks above it on phones. The rule behind it: nowhere on the page should the screen show only text, so every text block has a picture next to it, and the words stay short (a head, one or two sentences, at most four list items).
- **Tabbed final screens:** in `final` with `layout:'tabs'`, each screen's head and body sit in a narrow column beside its image.
- **Tabs (`layout: 'tabs'`):** on `problem`, `pairs`, `system` or `final`, the items sit behind a row of pill tabs and show one at a time, so a run of similar blocks becomes one screen the reader steps through. Click or arrow keys (Home and End too) switch tabs, and the new panel fades in (opacity only). On phones the tab row scrolls sideways. Problem tabs are numbered to match the callouts. Use it when a section would otherwise repeat the same block three or more times.
- **Pairs with text and states:** in tabbed `pairs`, each item can carry `head` and `body` (shown above the pair) and `states: [image, w, h, alt, button label]`, the page's full board of states behind a "See every state" button. This folds the final designs into the lo‑fi → hi‑fi tabs, so a page's lo‑fi appears once.
- **One image, one place:** don't show the same image in two sections. If a gallery and the pairs would both show the lo‑fi, keep the pairs.
- **Placeholders:** write `[TODO: …]` anywhere in the copy. It renders as a dashed amber "To do" chip, so unwritten text can never pass as finished.
- **Side menu:** the `nav` list in the content file sets the labels. Entries for missing sections are dropped automatically.

---

## 3. Layout

- **Fills the pop-up edge to edge.** There is no panel padding and no top bar: Back lives in the side menu.
- **Grid:** a 150px side menu and the content column.
  - The gap between them is `clamp(24px, 4vw, 56px)`.
  - The page padding is `--cs-pad` (`clamp(24px, 3.5vw, 48px)`) on the top and sides, and 80px at the bottom.
- **Side menu** (`.cs-nav`):
  - It sticks at `top: var(--cs-pad)`, so it sits one gutter from the panel's left and top edges, at rest and while scrolling.
  - Back is the rectangle frost-glass `proj-back glass` button: 44px tall, "← BACK" in small caps.
  - Section links are 13px muted. The current one is ink at weight 600, with a 5px dot 13px to its left: red before the shift, accent after.
- **Section rhythm:**
  - Sections are spaced `clamp(88px, 12vw, 150px)` apart.
  - Inside a section, the intro sits 44px above its content.
- **Intro block** (`.cs-intro`):
  - The label spans the full width, then the head (0.9fr) sits beside the body (1.1fr).
  - Outcome only: the body sits on the title's bottom line, centered in the space to its right (`auto 1fr`, `align-items: end`).
- **At 1080px and below:** the side menu hides, and the same glass Back sticks to the top of the page (`top: 12px`).
- **At 720px and below:**
  - A title too long for one line may wrap (balanced). On wider screens it always stays on one line.
  - Everything becomes one column, and the page padding is 24px on top and 16px on the sides.
  - The fact sheet is two columns, with the 2nd fact (Client) on its own full row first.

### Section patterns

| Pattern | Class | Layout |
|---|---|---|
| Hero | `.cs-hero` | Kicker, a one-line title (`clamp(28px, 4.4vw, 58px)`, `nowrap`), a lede up to 60ch, and a 16:10 cover image with 9px corners and a big soft shadow. |
| Fact sheet | `.cs-facts` | 3 equal columns (`repeat(3, 1fr)`), so the space between them is even; a long value wraps. A 1px hairline sits on top. |
| Pair | `.cs-pair` | Two equal columns aligned to the bottom: text on the left, the pull line on the right. 72px between pairs. |
| Pull line | `.cs-pull` | `clamp(22px, 2.4vw, 30px)` at weight 600, at most 24ch, with a 3px accent rule on the left. |
| Before card | `.cs-card` | A text column (200–250px) beside the screenshot. The card is grey `#f3f3f3`, fading to pink on the right, with 9px corners. The screenshot bleeds off the right edge. |
| Compare | `.cs-compare` | 16:10, 9px corners. "Before"/"After" tags sit in the top corners, with a white 2px divide and a 40px round knob. |
| Stat tile | `.cs-stat` | An accent-tinted tile (10% accent on white) with a big accent number (`clamp(26px, 3vw, 38px)`, 700) and a 13px muted line. |
| Ladder | `.cs-ladder` | A 2px line from the accent to 15% accent, with a 14px ring per step. Each step is text (0.7fr) beside an image (1.3fr). Images taller than wide are capped at 460px, top-aligned. |
| Final screen | `.cs-screen` | Text (0.72fr) and image (1.28fr), alternating sides, 96px apart. |
| Pillars | `.cs-pillars` | Equal columns by default. `layout: 'strip'` (3 pillars) puts the 2nd one full width on top and splits the other two by their aspect ratios, so both show whole at the same height. Each pillar is a `#f4f4f4` mat with 14px padding, then a title (18px, 600) and one line (14px). |
| Finale | `.cs-demo` | Centered: label, head, the video (9px corners, deep shadow), caption and closing line (`clamp(22px, 2.6vw, 32px)`). |

---

## 4. Style tokens

### Color roles

| Token | Value | Use |
|---|---|---|
| `--cs-accent` | **per project** (`theme.accent`; BCAN `#E16F39`, BHO `#006899`) | Every label, the fact-sheet keys, the pull-line rules, the stat numbers and tiles, the ladder, and the current-section dot after the shift. |
| `--cs-red` | `#d7263d` | **Problems only:** the Before dots, outlines and numbers, and the section dot before the shift. It never marks anything good. |
| `--cs-pink` | `rgba(255,196,204,.75)` | The Before card's right-hand fade. |
| `--cs-bg` | before `rgba(246,244,243,.94)` → after `#fff` | The page background. It cross-fades over 700ms at the shift. |
| `--cs-ink` / `--cs-muted` | ink: the site's lake ink → after `#212529`; muted: `--read-grey` (#6b7076) in both phases | Heads and body copy. |
| `--cs-line` | the site's hairline → after `rgba(33,37,41,.1)` | Rules. |

- Labels in the accent on white must be checked for contrast. BCAN orange is about 3.2:1, below the 4.5:1 guideline for 15px text, and that is flagged in `assets/bcan/NOTES.md`.
- A darker shade of the brand color passes if the project needs it.

### Type

- **Typeface:** Univers Next Pro (`--cs-type`) for every case study, from top to bottom, whatever the project's own type is. Only the accent color changes per project.
- **Weights:** the title, section heads and card heads are weight 600 in every case study, shift or not.

| Role | Class | Size / weight / tracking |
|---|---|---|
| Title | `.cs-hero .proj-title` | `clamp(28px, 4.4vw, 58px)` / 600 / −0.02em, one line |
| Lede | `.cs-hero .proj-lede` | `clamp(17px, 1.6vw, 21px)`, muted, at most 60ch |
| Section label | `.cs-label` | 15px / 600 / 0.08em, UPPERCASE, accent |
| Fact key | `.cs-facts .cs-label` | 11px / 600 / 0.12em, UPPERCASE, accent |
| Head | `.cs-head` | `clamp(26px, 3vw, 40px)` / 600 / −0.015em, line-height 1.12 |
| Shift head | `.cs-shift .cs-head` | `clamp(34px, 4.6vw, 60px)`, at most 14ch |
| Body | `.cs-body` | 17px, line-height 1.6, muted, at most 52ch |
| Card / screen head | `.cs-card h3`, `.cs-screen__text h3` | `clamp(22px, 2.2–2.3vw, 28–30px)` / 600 |
| Small copy | steps, screens, cards | 15px, line-height 1.55–1.6 |
| Fine print | points, captions, hint, stat line | 13px |

- **Emphasis (resume style):** body text is light grey (`--read-grey`, #6b7076) and `<b>` lifts key words to near black (`--read-key`, #16191c) at the same weight, as in the owner's resume: tools (Figma, Claude Design…), numbers, names and the key phrase. Use it on two or three key words in a paragraph.
- **No orphans:** the engine joins the last two words of every line of copy, and `text-wrap: pretty` (body) and `balance` (heads) help further.

### Shape and depth

- **Corners:** 9px (`--radius-glass`) for figures, cards, tiles and the video. Use 6px for small inner frames and 4px for the outline boxes.
- **Figures:** `0 14px 34px rgba(20,28,38,.12)`.
- **Hero and compare:** `0 18px 40px rgba(20,28,38,.14–.16)`.
- **Video:** `0 24px 50px rgba(20,28,38,.2)`.

---

## 5. Motion

- **Easing:** everything uses `--ease-out` = `cubic-bezier(0.16, 1, 0.3, 1)`.
- **Triggers:** reveals fire when a block is 18% visible and at least 12% clear of the bottom edge. Each one plays once.
- **At the bottom:** when the scroller reaches the end, anything still hidden reveals.

| What | Behavior |
|---|---|
| **Block reveal** (every section head, `.cs-head`) | A colored bar (the case study's accent, mixed 72% with white so the dark words stay readable on it) sweeps left to right across each line of the head; the words then fade in, in their own ink, on top of the full bar; then the bar retracts to the right (1.3s: sweep 0–40%, words fade in 40–58%, retract 58–100%, `cubic-bezier(0.65, 0, 0.35, 1)` for the sweeps; delayed in step with the block's other parts). The words are never shown in the bar's color, so nothing flashes or inverts. Plays once, when the block scrolls in. The head doesn't fade or rise. Reduced motion: no bar; the head fades like everything else. |
| **Staged reveal** (every `data-cs-reveal` block) | The block's pieces animate in reading order (top, then left): label, head, copy, list items, images. Each starts 120ms after the previous one (capped at the 9th). |
| Text piece (`.cs-a`) | Opacity 0 → 1 over 800ms. Moves 32px → 0 over 1000ms. Blur 4px → 0 over 800ms. |
| Image piece (`.cs-a--media`) | Moves 64px → 0 and scales 0.96 → 1 over 1200ms, fading over 900ms. The picture inside settles from scale 1.12 → 1 over 1600ms, within its frame. |
| Plain block (no pieces) | Opacity 0 → 1 over 800ms, moving 40px → 0 over 1000ms. |
| Pull-line rule | Draws down (scaleY 0 → 1) over 1100ms, starting after 400ms. |
| Fact-sheet hairline | Draws left to right over 1300ms, starting after 150ms. |
| Before outlines | Each pops in from scale 1.25 with a fade (500/700ms), one by one: 900ms after the card arrives, then every 180ms. |
| Before dot | Sends out two rings (scale 1 → 4, fading out) over 1100ms each, starting after 600ms. |
| Compare slider | Sweeps once from 88% to 50% over 1300ms (cubic ease-out) when 60% visible. The knob grows to 1.18 on hover and shrinks to 0.94 when pressed (220ms). |
| Palette shift | Background and text color cross-fade over 700ms when the shift section reaches the middle of the scroller. |
| Section dot | Grows from 0.2 → 1 over 320ms and fades in over 200ms. |
| Video | Muted autoplay while at least half is visible, paused when it leaves. Has controls. |
| Open / close | Opening, the card's image morphs into the hero figure with FLIP (`openProject`). The title is a separate animation: the card's name fades out with the list, and the case-study title fades in as it rises 24px, with no blur (620ms, 240ms delay). On the way back nothing morphs or moves: the page is pinned where it was (the list view's panel padding would otherwise push it 36px inward) and fades out in place (320ms), and the card's image fades in on its own (a plain fade, no size change, 520ms, 140ms delay) while its name fades in, so a scrolled case study never sends its image sweeping across the screen. Every case study (any project with a content file) gets this automatically. Project pages without a content file still morph their title. |

**Reduced motion:**
- Every reveal becomes a 150ms opacity fade, with no movement, blur or zoom.
- The rules appear already drawn, and the dots don't ring.
- The slider doesn't sweep and the knob doesn't scale.
- The video doesn't autoplay.

**Adding motion:** put new pieces inside a `data-cs-reveal` block. They are staged automatically if they match the
piece selector in `csWire` (`ATOM`/`MEDIA`). Never animate layout properties or `backdrop-filter`.

---

## 6. Copy rules

- **Facts:** use only facts from the owner's text or visible in the designs. No invented metrics, quotes, team details or results.
- **Unknowns:** anything not known yet is a labelled placeholder, never a guess.
- **Spelling:** US spelling ("color", "organize", "center").
- **Case:** heads are sentence case and short, one idea each. Labels are one or two words (the CSS sets them in caps).
- **Body:** one or two sentences per block. Pull lines are five words or fewer.
- **Before cards:** a 2–3 word title in Title Case, one line of description, and exactly three numbered points that match the numbered outlines.
- **Screens:** name the screen in the label; the head says what it does for the user.
- **Alt text:** describe what's on the screen. For Before cards the engine adds "Numbered outlines mark the flaws listed beside it."
- **Placement:** all copy lives in `content.js`, never in `index.html`. Alternative headlines go in `assets/<id>/NOTES.md`.

---

## 7. Images

- **Formats:** WebP at 1200px wide, plus 2400px when the source is wider than 1200. The engine uses `srcset` for names listed in `hires`. Everything except the hero loads lazily.
- **Export:** use `tools/cs_images.py`. It records the source file, crop and size in `manifest.json`, so any crop can be redone exactly.

  Export a whole image:
  ```bash
  python3 -I tools/cs_images.py <id> thumbnail path/to/Thumbnail.png
  ```

  Export a crop, given as left, top, right and bottom in the source's pixels:
  ```bash
  python3 -I tools/cs_images.py <id> grants-main path/to/Grants.png --crop 100 100 1828 1217
  ```

  Export with even padding added all around:
  ```bash
  python3 -I tools/cs_images.py <id> cashflow path/to/CashFlow.png --pad 100
  ```
- **Crop to the point:** each image shows what its caption names, and no more.
  - For an outcome pillar about filters, crop to the filters.
  - For a dialog, crop to the dialog, centered with even space all around.
- **Don't repeat:** two images next to each other shouldn't show the same screen.
- **Whole frames:** when a screen is shown whole, keep the full frame, not a zoomed-in cutout.
- **Boards of several frames:** use even spacing between frames and at the edges. Arrange wide strips into a grid (for example 2×2) rather than letting them run thin.
- **Before cards:** export the old screen whole.
  - Choose the visible part with `crop`, and mark flaws with `boxes`, both in that image's pixels.
  - Never bake outlines into the image: the engine draws them so they can animate and stay sharp.
- **Shift slider:** the `before` and `after` images should share framing (same screen, same crop) so the slider compares like with like.
- **Video:** an MP4 of a few MB, with a WebP poster of its first frame.

---

## 8. Accessibility

- **Keyboard:**
  - Every section has `tabindex="-1"`, so side-menu jumps move focus.
  - Back is the first focus.
  - Escape goes back to the project list.
- **Slider:** it is a real `<input type="range">` with a label and `aria-valuetext`. It shows a focus ring on the frame.
- **Before callouts:** the numbers in the outlines match the numbered list, so color is never the only signal.
- **Decoration:** dots, rings, rules and the knob are decorative (`aria-hidden` or pseudo-elements).
- **Reduced motion:** honored everywhere (section 5).
- **Contrast:** check the accent color against white for labels.

---

## 9. Checks before pushing

1. Check both scripts parse:
   - `node --check assets/<id>/content.js`
   - the main `<script>` in `index.html`, extracted to a file and run through `node --check`
2. Open the case study at 1440×900, 1100×800 and 390×844.
   - Scroll the whole page: nothing should stay hidden, and the console should show no errors.
   - At every width, no image should be cropped unexpectedly, and the title should stay on one line.
3. Keyboard: Tab to Back, use the side-menu jumps, press Escape to go back to the list, and check focus returns to the card.
4. Reduced motion: confirm fades only, no autoplay and no sweep.
5. Read the copy against `source-text.md`: is every claim sourced, US spelling used, and no word left alone on a line?

---

## 10. Changing the system itself

- **Global changes:** a change to the layout, motion or style of every case study goes in `index.html` (`cs-*` CSS, `csRender`, `csWire`). Then update sections 3–5 here.
- **One project:** a one-off for one project should become a content option (like `outcome.layout: 'strip'` or `theme`), not a special case keyed on the project id.
- **New section type:** add it to `csRender` as an optional block, give it a fixed `cs-<name>` id, and document it in section 2 and the starter template.
