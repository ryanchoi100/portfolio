# AGENTS.md

Project-specific guidance for AI coding agents.

## Hallmark (design skill) lives in `.claude/skills/hallmark`

Installed from github.com/Nutlope/hallmark (v2.0.0, commit 04977e1, MIT). It only runs on this site when named:
`/hallmark audit <path>` (report only) or `/hallmark redesign <path>`. `DESIGN.md` is this site's locked system and
overrides Hallmark's themes; the season scroll, the scene artwork and the fireflies are never changed by it.

## Astryx is a reference here, not the build system

This site is one hand-built `index.html` (vanilla JS, no React, no build step), deployed as-is to GitHub Pages.
Astryx is installed **only as a reference** for ideas on tokens, spacing, hierarchy and component patterns
(`npx astryx docs <topic>`, `npx astryx component <Name>`, `npx astryx search "<query>"`).

- Do **not** import Astryx components, `reset.css` or `astryx.css` into the site, and don't add React or StyleX.
- The rules in the Astryx block below (no `<div>`, tokens only, start from a template, `astryx doctor`) apply to Astryx
  apps, **not** to this site. Here, follow `DESIGN.md` and, for case studies, `docs/case-study-system.md`.
- Borrow an idea by rebuilding it by hand in the site's own CSS and tokens, matching the existing look.
- Don't change the season scroll, the scene artwork or the fireflies.

<!-- ASTRYX:START -->
Astryx v0.7.21 · 178 components
CLI: run every command as `npx astryx <cmd>` (shown below as `astryx ...`).

SETUP (once, in app entry e.g. main.tsx) — without these, components render unstyled:
  import "@astryxdesign/core/reset.css";
  import "@astryxdesign/core/astryx.css";

WORKFLOW — start every page from a template, never from scratch:
1. `astryx build "<idea>"` — names the template to scaffold from and the parts it lacks.
2. `astryx template <name> <path>` — scaffold it; keep its frame, gap and padding; replace the content.
3. `astryx component <Name>` to read props before using one; `astryx template <Block>` prints a block example to read for a part it lacks. Astryx names differ from other libraries: buttons, badges, tokens and tabs take their text in `label` (Text, Heading and Link take children), booleans start with `is` or `has` (`isOpen`, `isDisabled`), and every input takes `value` and `onChange`.
Changing an existing page? Keep it: skip step 2 and add components inside its sections; read a block example when it helps.
Before you deliver a build, run `astryx doctor --built <dir>`; don't deliver it if it fails.
When asked to share a page as one file, run `astryx experimental export <page.tsx>`: the file opens anywhere and its controls work; `--reverse` gets the source back.

RULES:
- No <div> — components handle all layout and spacing.
- Read `astryx docs layout` before changing a template's frame.
- Dense data = rows (Table, List/Item), not Card-wrapped lists. Badge = counts only.
- Style with component props first, then tokens (var(--color-*|--spacing-*|--radius-*)). No raw hex/px. No StyleX/Tailwind compiler here — don't use xstyle/utility classes directly. Some templates use StyleX and need a compiler plugin; see `astryx docs styling-overview`.
- Palettes and custom colors go through the theme, never :root overrides; so does a denser or roomier app, never gap and padding changes page by page. A change to one kind of part (the sidebar, its selected item, the gaps in a form) is a theme change too, not props on one page. Run `astryx theme add <slug>` to import; in code, extend an imported theme to customize it; `theme eject <slug>` only forks source. See `astryx docs theme`.
- SELF-CHECK: re-read the file; replace any raw <div>/<span>, imported .css/@apply, or hardcoded #hex/px with the component or a token.

`astryx help` lists every command. Key ones beyond the workflow:
  search "<query>"   find any component / hook / doc / template
  discover <words>   integrations you could add
  docs <topic>       getting-started, principles, tokens, theme … (`astryx docs` lists all)
  docs cli           commands and API reference
  docs authoring     build an integration package, and every field it holds
  upgrade --from <old version> --apply   run after a dependency bump
To remove this block, run `astryx init --remove-agents`, which removes it from the agent files at the project root and in the folder you run it in; from any other file it leaves, delete everything from ASTRYX:START to ASTRYX:END.
<!-- ASTRYX:END -->
