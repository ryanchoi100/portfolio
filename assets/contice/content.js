/* =====================================================================================================
   CONTICE CASE STUDY — ALL THE COPY, IN ONE PLACE. Built by csRender() in index.html when the Contice card in
   Projects is opened. Schema and rules: docs/case-study-system.md.
   Facts come only from the owner's files (the "NYC Figma Challenge" doc and its tabs, the challenge deck PDF, the
   product guide) and from the live prototype at contice.figma.site. No personal details from the deck appear here.
   Images: screens captured from the live prototype; posters, process board and logo animation are the owner's files.
   ===================================================================================================== */
window.CASE_STUDIES = window.CASE_STUDIES || {};
window.CASE_STUDIES.contice = {
  assets: 'assets/contice/',
  // contice's taxi yellow leads; it's too light for small text on white, so labels use a darkened yellow
  theme: { accent: '#F2C040', accentText: '#8A6400', onAccent: '#111111' },   // onAccent: black on yellow badges   // type is Univers Next Pro, shared by every case study
  hires: ['cover', 'screens-start', 'note-move', 'every-note', 'screens-record', 'screens-tracker', 'screens-closure', 'screens-notes', 'screens-appstore',
    'poster-v1', 'poster-v5', 'poster-final', 'poster-process'],

  hero: {
    kicker: 'NYC Noise Complaint Challenge · Case study',
    title: 'contice · noise, falling silent',
    lede: 'A 311 noise-complaint app where every complaint becomes a <b>musical note</b> you can watch move to resolved.',
    img: 'cover', imgW: 2400, imgH: 1500, alt: 'A grid of contice app screens tilted on a light gray background: home, recording, tracker, check-in, neighborhood map and onboarding.',
  },
  facts: [
    ['Scope', 'Brand, product and motion'],
    ['Challenge', 'NYC Noise Complaint Challenge, in Figma'],
    ['Timeline', 'Oct 15 – Nov 4, 2026'],
    ['Industry', 'Civic tech'],
    ['Role', 'Solo designer, all three tracks'],
    ['Tools', 'Figma Design, Figma Make, Figma Motion'],
  ],
  about: 'New Yorkers file about <b>610,000 noise complaints</b> a year, more than any other 311 complaint (NYC Open Data).',

  nav: [
    ['cs-overview', 'Overview'], ['cs-context', 'Context'], ['cs-process', 'Brand'], ['cs-checklist', 'The metaphor'],
    ['cs-final', 'Product'], ['cs-demo', 'Motion'],
  ],

  // Situation and Task, beside onboarding's "Watch your note move."
  context: {
    label: 'The context',
    head: 'Filing is easy. Hearing back isn’t.',
    body: 'Most people never learn whether anyone acted on their complaint. I designed contice, solo, so <b>nobody wonders what happened</b>.',
    img: 'note-move', w: 1500, h: 1500,
    alt: 'The onboarding screen “Watch your note move,” with a staff showing filed, received, dispatched and resolved.',
  },

  // Track 1: brand. Cards first (name, mark, type), then the poster versions in tabs
  process: {
    label: 'Track 1 · Brand',
    head: 'A rest with a “c” at its base.',
    body: 'contice comes from the Latin <i>conticesco</i>, “falling silent.” The mark is a <b>quarter rest</b>, the symbol for silence, set on <b>taxi yellow</b>.',
    lofisHead: 'The poster, version by version.',
    lofis: [   // [tab, image, w, h, alt, caption]: the final first, then the process board, then earlier versions
      ['Final', 'poster-final', 2400, 1500, 'The final poster: “noise falling silent,” the contice logo inside the white rest, city photos inside the Empire State Building, and a QR code.', 'The city’s noisiest moments fill the Empire State Building. Hear it. Note it. Be heard.'],
      ['Design process', 'poster-process', 2400, 2314, 'A board of every poster exploration, from early blue and black directions to rows of yellow “noise falling silent” variations.', 'Every exploration, from blue and black to yellow.'],
      ['Version 5', 'poster-v5', 2400, 1500, 'Poster version 5: “noise falling silent,” with the rest’s outline drawn over the city photos.', 'The line became “noise falling silent.”'],
      ['Version 1', 'poster-v1', 2400, 1500, 'Poster version 1 on taxi yellow: “noise written down” around a white rest, with city photos inside the Empire State Building’s silhouette.', 'The first line was “noise written down.”'],
    ],
  },

  // the idea that runs through the product
  checklist: {   // beside onboarding's "Every noise is a note."
    label: 'The metaphor',
    head: 'Every noise is a note.',
    items: [
      'A complaint is a <b>note</b>: length is duration, height is volume.',
      'Reports from one block stack into a <b>chord</b>.',
      'The case moves along a <b>staff</b> until it ends in a <b>rest</b>.',
    ],
    img: 'every-note', w: 1500, h: 1500,
    alt: 'The onboarding screen “Every noise is a note,” with a legend for length, height and chord.',
  },

  // Track 2: product, screens captured from the live Figma Make prototype (the App Store tab is the prototype's own mock listing)
  final: {
    layout: 'tabs',
    label: 'Track 2 · Product',
    head: 'Built in Figma Make, on limited credits.',
    body: 'With limited credits, I wrote <b>one detailed prompt</b> for every screen. Try it at <a href="https://contice.figma.site" target="_blank" rel="noopener">contice.figma.site</a>.',
    screens: [
      { name: 'Home', head: 'Start with what you hear.', body: 'One question, with nearby complaints falling behind it.',
        img: 'screens-start', imgW: 2400, imgH: 1500, alt: 'The home screen (“Let the city hear you.”) and the onboarding screen “Private by design.”' },
      { name: 'Record to note', head: 'Sound becomes a note.', body: 'A waveform collapses into a note. Audio stays on the device.',
        img: 'screens-record', imgW: 2400, imgH: 1500, alt: 'Three recording screens: ready to record, listening with a waveform, and “We found your note” with its length, height and sources.' },
      { name: 'Tracker', head: 'Track it like a delivery.', body: 'The note glows along the staff, with a plain status and arrival time.',
        img: 'screens-tracker', imgW: 2400, imgH: 1500, alt: 'The complaint tracker: “Loud music, 2 AM” at stage 3 of 4, “A responder is on the way,” six neighbors in the block’s chord, and the updates timeline.' },
      { name: 'Check-in & closure', head: 'Is it quiet now?', body: 'A one-tap check-in, then an honest record of what happened.',
        img: 'screens-closure', imgW: 2400, imgH: 1500, alt: 'The check-in (“Is it quiet now?” with four answers) and “What happened”: the officer visited, it was quiet, no violation was cited, and the three sources of closure.' },
      { name: 'My Notes & Nearby', head: 'Every case, and the whole block.', body: 'Every case at a glance, and reports shown only by block.',
        img: 'screens-notes', imgW: 2400, imgH: 1500, alt: 'My Notes with three complaints and their stages, the block-level neighborhood map, and the anonymous profile.' },
      { name: 'App Store preview', head: 'Be heard by your city.', body: 'A mock App Store listing tells the launch story.',
        img: 'screens-appstore', imgW: 2400, imgH: 1500, alt: 'The prototype’s mock App Store listing for contice: the yellow rest icon, “Be heard by your city,” preview screens, What’s New, About and App Privacy.' },
    ],
  },

  // Track 3: motion. The opening animation, in a phone frame, with its sound effect on request
  demo: {
    label: 'Track 3 · Motion',
    head: 'What does closure feel like?',
    body: 'To me, closure feels like <b>noise stopping</b>.',
    phone: true, sound: true,
    video: 'motion.mp4', poster: 'motion-poster-1200.webp', w: 402, h: 874,
    alt: 'The contice opening animation: a black rest turns yellow, ripples of notes spread and fall back, and the rest becomes the second c in contice.',
    caption: 'Plays when the app opens.',
    steps: [
      'A black rest turns yellow, and a “c” forms at its base.',
      'Ripples of notes spread with a success sound, then fall silent.',
      'The rest becomes the second “c” in contice.',
    ],
  },
};
