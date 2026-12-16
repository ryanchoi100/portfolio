/* =====================================================================================================
   CASE STUDY TEMPLATE. Copy this folder to assets/<id>/ (the id is the Projects card's data-open-project),
   rename nothing else, fill in the fields and delete the sections you don't need. Every section except `hero` is
   optional; the side menu lists only the sections that are present.
   Full reference: docs/case-study-system.md. BCAN (assets/bcan/content.js) is the finished example.

   Rules for the copy (from the BCAN brief):
   - Only facts the owner gave or that are visible in the designs. No invented metrics, quotes or results.
     Anything not known yet is a labelled placeholder ('[TBD: …]'), never a guess.
   - US spelling ("color", "organize"). Sentence case for heads; labels are short and set in caps by the CSS.
   - One idea per head; one or two sentences of body. <b>…</b> lifts two or three key words per paragraph.
   - Images: export with tools/cs_images.py, then paste the name and size it prints.
   - Anything still to write: '[TODO: …]' renders as a visible to-do chip.
   ===================================================================================================== */
window.CASE_STUDIES = window.CASE_STUDIES || {};
window.CASE_STUDIES.TEMPLATE_ID = {           // ← the project id, e.g. contice
  assets: 'assets/TEMPLATE_ID/',
  theme: {
    accent: '#E16F39',                        // the project's brand color: labels, rules, stat numbers, ladder, nav dot
    // accentText: '#AD4C1B',                 // optional: the accent darkened for small text when it's under 4.5:1 on white
    // no font here: every case study uses Univers Next Pro (--cs-type), whatever the project's own type is
  },
  hires: [],                                  // image names that have a -2400.webp (cs_images.py tells you)

  hero: {
    kicker: 'Client · Case study',
    title: 'Project · Short title',           // stays on one line: keep it short
    lede: 'One sentence: what you redesigned, for whom, and <b>why it mattered</b>.',
    img: 'thumbnail', imgW: 1500, imgH: 1000, alt: 'Describe the image for someone who cannot see it.',
  },
  facts: [                                    // 3 or 6 pairs read best (3 columns); the 2nd one never wraps
    ['Scope', ''], ['Client', ''], ['Timeline', ''],
    ['Industry', ''], ['Role', ''], ['Tools', ''],
  ],
  about: 'Who the client is, in one or two sentences.',

  // side menu: [section id, label]. Ids are fixed (see the doc); entries for missing sections are dropped
  nav: [
    ['cs-overview', 'Overview'], ['cs-context', 'Context'], ['cs-problem', 'The problem'], ['cs-shift', 'The shift'],
    ['cs-process', 'Process'], ['cs-system', 'Design system'], ['cs-final', 'Final designs'], ['cs-outcome', 'Outcome'], ['cs-demo', 'Walkthrough'],
  ],

  // Situation and Task: two text + pull-line pairs
  context:   { label: 'The context',   head: '', body: '', pull: '',
               // img: '', w: 0, h: 0, alt: '', caption: '',   // optional supporting image under the pair (e.g. a source document)
             },
  challenge: { label: 'The challenge', head: '', body: '', pull: '' },

  // the Before teardown (red). Three cards, three numbered points each; boxes are drawn over the screenshot
  problem: {
    // layout: 'tabs',                               // optional: one card at a time behind numbered tabs
    label: 'The problem', head: 'What wasn’t working.', body: '',
    cards: [
      { id: 'flaw-1', title: 'Two or three words', desc: 'One line on the flaw.',
        img: 'before-1', w: 1280, h: 1296,          // the exported image's size
        crop: [0, 0, 1280, 800],                   // [left, top, right, bottom] of the part shown, in those pixels
        alt: '',
        boxes: [[1, 0, 0, 100, 100]],              // [number, left, top, right, bottom] in the same pixels
        points: ['Point 1.', 'Point 2.', 'Point 3.'] },
    ],
  },

  // the turn: page goes from grey to white in the project's accent and font; the slider compares before and after
  shift: {
    label: 'The shift', head: 'So here’s what I changed.', body: '',
    before: 'before-1', after: 'after-1',          // same framing for both images reads best
    beforeAlt: '', afterAlt: '',
    hint: 'Drag to compare the old design with the redesign.',
  },

  // Action
  process: {
    label: 'Process', head: '', body: '',
    img: '', imgW: 0, imgH: 0, alt: '',
    stats: [['3', 'what the number counts']],      // only real numbers
    beats: [['Short head.', 'One or two sentences.']],
    // flow: [['Step', 'one line'], ['Step', 'one line'], ['Step', 'one line']],   // optional process row with arrows
    // cards: [['Title.', 'One or two sentences.']],                               // optional numbered cards (3 read best)
    // pull: 'A closing pull line.',
  },

  // optional parts (delete what you don't use); they appear in this order, after process
  gallery: {        // numbered images shown whole: wireframes, explorations
    label: '', head: '', body: '',
    items: [['Page', 'One line.', 'image', 0, 0, 'alt']],
  },
  checklist: {      // numbered decisions
    label: 'Decisions', head: '', body: '',
    items: ['One decision per line.'],
  },
  pairs: {          // an earlier stage beside the final, at the same height
    label: '', head: '', body: '', lofiTag: 'Lo‑fi', hifiTag: 'Hi‑fi',
    items: [{ name: 'Page', lofi: ['image', 0, 0, 'alt'], hifi: ['image', 0, 0, 'alt'], note: '[TODO: what changed and why]' }],
  },
  note: { label: 'Reflection', head: '', body: '[TODO: in the owner’s words]' },
  system: {
    // layout: 'tabs',                               // optional: one level at a time
    label: 'Design system', head: '', body: '',
    levels: [                                      // [title, one line, image, w, h, alt]; images taller than wide are capped
      ['Foundations', '', 'design-style', 1200, 1200, ''],
    ],
  },
  final: {
    // layout: 'tabs',                               // optional: one screen at a time
    label: 'Final designs', head: '',
    screens: [                                     // alternate left / right automatically
      { name: 'Screen name', head: '', body: '', img: '', imgW: 0, imgH: 0, alt: '' },
    ],
  },

  // Result
  outcome: {
    // layout: 'strip',                            // optional, 3 pillars: the 2nd runs full width on top
    label: 'Outcome', head: '', body: '',
    pillars: [                                     // [title, one line, image, w, h, alt]; crop each to what its title names
      ['', '', '', 0, 0, ''],
    ],
    after: '',
  },

  demo: {
    label: 'Walkthrough', head: 'See it in motion.',
    video: 'demo.mp4', poster: 'demo-poster.webp', w: 1600, h: 1000,
    caption: '', closing: '',
  },
};
