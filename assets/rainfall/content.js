/* =====================================================================================================
   RAINFALL CASE STUDY — ALL THE COPY, IN ONE PLACE. Built by csRender() in index.html when the Rainfall card in
   Projects is opened. Schema and rules: docs/case-study-system.md.
   Facts come only from the owner's brief and the Drive folder (the design style board, the logo lockups board, the
   embroidery mockup, the sketch sheet and the logo animation). Notes: assets/rainfall/NOTES.md.
   ===================================================================================================== */
window.CASE_STUDIES = window.CASE_STUDIES || {};
window.CASE_STUDIES.rainfall = {
  assets: 'assets/rainfall/',
  theme: { accent: '#28358E' },   // Rainfall's navy from its design style; type is Univers Next Pro, shared by every case study
  hires: ['cover', 'sketches', 'design-style', 'embroidery'],

  hero: {
    kicker: 'Brand identity · Case study',
    title: 'Rainfall · learning that grows',
    lede: 'As design lead, I created the brand identity for Rainfall, turning its mission of <b>growth and accessibility</b> into a clear visual system.',
    img: 'cover', imgW: 2400, imgH: 1500, alt: 'The Rainfall logo three ways: the horizontal lockup on white, the same lockup in white on navy, and the stacked lockup on cream.',
  },
  facts: [
    ['Scope', 'Brand identity'],
    ['Client', 'Rainfall'],
    ['Year', 'Summer 2025'],
    ['Industry', 'Education'],
    ['Role', 'Design Lead'],
    ['Company Founder', 'Aryan Gupta'],
  ],
  about: 'A student-led platform that helps middle and high school students learn to code through <b>personalized Python tutoring</b>.',

  nav: [
    ['cs-overview', 'Overview'], ['cs-context', 'Context'], ['cs-process', 'Approach'], ['cs-system', 'Design style'],
    ['cs-note', 'Outcome'], ['cs-demo', 'Motion'],
  ],

  // Situation and Task, beside the mark on its own
  context: {
    label: 'The context',
    head: 'A name about growth.',
    body: 'The team voted for “Rainfall” to frame learning as <b>gradual and organic</b>. The brand had to balance <b>nature and technology</b>: approachable for students, trustworthy for parents.',
    img: 'mark', w: 1200, h: 1200,
    alt: 'The Rainfall mark on cream: half a cloud, a dot and a raindrop, and the curve and leg of an R.',
  },

  process: {
    label: 'Approach',
    head: 'Three concepts, one pick.',
    body: 'I sketched and studied brands like <b>FedEx</b> and its use of negative space, then took <b>three logo concepts</b> to the project leads.',
    img: 'sketches', imgW: 2070, imgH: 1156,
    alt: 'A sheet of white-on-black logo sketches: clouds with code brackets, raindrops, ripples, and many versions of the letter R.',
    stats: [['3', 'logo concepts presented'], ['1 week', 'to make the logo animation']],
    cards: [
      ['Pushback', 'My preferred concept was called <b>too abstract</b>.'],
      ['The case', 'I framed its <b>negative space</b> as a strength: layered meaning, and a more memorable mark.'],
      ['The pick', 'The leads agreed, and the concept was <b>selected</b>.'],
    ],
  },

  system: {   // beside the design style board
    label: 'Design style',
    head: 'Mulish, navy and sky blue.',
    body: '<b>Mulish</b> in four weights, a deep navy with a sky blue, and black and gray for text.',
    img: 'design-style', w: 1202, h: 1202,
    alt: 'Rainfall’s design style: Mulish in Regular, Medium, Semibold and Bold, and a palette of navy #28358E, sky blue #5F8DCD, black #0A0A0A and gray #949494, each with lighter tints.',
  },

  note: {   // the result, beside the embroidery mockup
    label: 'Outcome',
    head: 'Rainfall’s official brand.',
    body: 'The logo and animation were adopted as Rainfall’s <b>official brand identity</b> and used consistently in presentations.',
    img: 'embroidery', w: 1848, h: 1396,
    alt: 'A mockup of the stacked Rainfall logo as blue embroidery.',
    caption: 'An embroidery mockup of the logo.',
  },

  demo: {
    label: 'Motion',
    head: 'A drop, then the name.',
    body: 'With one week, I sketched several motion ideas and chose a <b>simple, clean</b> one that’s easy to use in presentations.',
    sound: true,
    video: 'logo-animation.mp4', poster: 'logo-animation-poster-1200.webp', w: 1280, h: 720,
    alt: 'The Rainfall logo animation: a raindrop falls, the wordmark appears, and the mark forms above it.',
    caption: 'The logo animation, made for presentations.',
  },
};
