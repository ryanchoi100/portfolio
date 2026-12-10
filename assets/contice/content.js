/* =====================================================================================================
   CONTICE CASE STUDY — ALL THE COPY, IN ONE PLACE. Built by csRender() in index.html when the Contice card in
   Interfaces is opened. Schema and rules: docs/case-study-system.md.
   Facts come only from the owner's files (the "NYC Figma Challenge" doc and its tabs, the challenge deck PDF, the
   product guide) and from the live prototype at contice.figma.site. No personal details from the deck appear here.
   Images: screens captured from the live prototype; posters, process board and logo animation are the owner's files.
   ===================================================================================================== */
window.CASE_STUDIES = window.CASE_STUDIES || {};
window.CASE_STUDIES.contice = {
  assets: 'assets/contice/',
  // contice's taxi yellow leads; it's too light for small text on white, so labels use a darkened yellow
  theme: { accent: '#F2C040', accentText: '#8A6400', onAccent: '#111111' },   // onAccent: black on yellow badges   // type is Inter, shared by every case study
  hires: ['cover', 'screens-home', 'screens-record', 'screens-tracker', 'screens-closure', 'screens-notes', 'screens-appstore',
    'poster-v1', 'poster-v5', 'poster-final', 'poster-process'],

  hero: {
    kicker: 'NYC Noise Complaint Challenge · Case study',
    title: 'contice · noise, falling silent',
    lede: 'A 311 noise-complaint service for New York City that turns each complaint into a <b>musical note</b>, so residents can watch it move from filed to resolved.',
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
  about: 'New Yorkers file roughly <b>610,000 noise complaints</b> a year, more than any other 311 complaint (NYC Open Data).',

  nav: [
    ['cs-overview', 'Overview'], ['cs-context', 'Context'], ['cs-process', 'Brand'], ['cs-checklist', 'The metaphor'],
    ['cs-final', 'Product'], ['cs-demo', 'Motion'],
  ],

  // Situation and Task
  context: {
    label: 'The context',
    head: 'Filing is easy. Hearing back isn’t.',
    body: 'Noise complaints feel <b>bureaucratic, unclear and unheard</b>. Most people never find out whether anyone reviewed their complaint, visited, or took action.',
  },
  challenge: {
    label: 'The challenge',
    head: 'Three tracks, one designer.',
    body: 'Design a human-centered noise-complaint service where a New Yorker gets <b>genuine closure</b>. I entered all three tracks on my own: <b>brand</b>, <b>product</b> and <b>motion</b>.',
    pull: 'We can’t make the noise stop, but we can make sure nobody wonders what happened.',
  },

  // Track 1: brand. Cards first (name, mark, type), then the poster versions in tabs
  process: {
    label: 'Track 1 · Brand',
    head: 'A rest with a “c” at its base.',
    body: 'Swiss poster design gives it a calm, clean look, and New York’s noise cuts through that calm. The yellow is <b>taxi yellow</b>: to me the city means taxis honking, noise in constant motion.',
    cardsFirst: true,
    cards: [
      ['Name.', 'I researched Latin words for a loud noise fading to quiet and found <i>conticesco</i>, “falling silent.” contice keeps the root and is easier to say.'],
      ['Mark.', 'A quarter rest, the musical symbol for silence, with a lowercase “c” at its base.'],
      ['Type.', 'Figtree matches the mark’s rounded strokes and contrasts with Helvetica, New York’s typeface.'],
    ],
    lofisHead: 'The poster, version by version.',
    lofis: [   // [tab, image, w, h, alt, caption]: the final first, then the process board, then earlier versions
      ['Final', 'poster-final', 2400, 1500, 'The final poster: “noise falling silent,” the contice logo inside the white rest, city photos inside the Empire State Building, and a QR code.', 'The logo moved inside the rest. Photos of the city’s noisiest moments fill the Empire State Building, and the QR code opens the app.'],
      ['Design process', 'poster-process', 2400, 2314, 'A board of every poster exploration, from early blue and black directions to rows of yellow “noise falling silent” variations.', 'Every exploration, from early blue and black directions to the final yellow.'],
      ['Version 5', 'poster-v5', 2400, 1500, 'Poster version 5: “noise falling silent,” with the rest’s outline drawn over the city photos.', 'The line became “noise falling silent,” and the rest’s outline began to cut through the photos.'],
      ['Version 1', 'poster-v1', 2400, 1500, 'Poster version 1 on taxi yellow: “noise written down” around a white rest, with city photos inside the Empire State Building’s silhouette.', 'The first line was “noise written down.”'],
    ],
    pull: 'Hear it. Note it. Be heard.',
  },

  // the idea that runs through the product
  checklist: {
    label: 'The metaphor',
    head: 'Every noise is a note.',
    body: 'The music isn’t decoration: it’s how the app <b>describes and tracks</b> a complaint.',
    items: [
      'A complaint is a <b>note</b>: its length is how long the noise lasts, its height how loud it is.',
      'Several sources make a <b>chord</b>, and reports from one block stack into one.',
      'The case moves along a <b>staff</b>: filed, received, dispatched, resolved.',
      'Resolved is a <b>rest</b>: the contice mark.',
      'Musical words sit beside plain ones: “Held & glowing” is followed by “A responder is on the way.”',
      'Audio becomes pitch and rhythm <b>on the device</b>, and reports show at block level, never exact addresses.',
    ],
  },

  // Track 2: product, screens captured from the live Figma Make prototype (the App Store tab is the prototype's own mock listing)
  final: {
    layout: 'tabs',
    label: 'Track 2 · Product',
    head: 'Built in Figma Make, on limited credits.',
    body: 'With limited credits, every prompt had to count, so I wrote <b>one detailed prompt</b>: the brand, eight screens and the design rules. Then I added the micro-animations. Try it at <a href="https://contice.figma.site" target="_blank" rel="noopener">contice.figma.site</a>.',
    screens: [
      { name: 'Home', head: 'Start with what you hear.', body: 'One card asks “What are you hearing?” while notes from nearby complaints fall behind it. Three onboarding screens explain the notes and the privacy promise.',
        img: 'screens-home', imgW: 2400, imgH: 1500, alt: 'The home screen (“Let the city hear you.”) and two onboarding screens: “Every noise is a note.” and “Private by design.”' },
      { name: 'Record to note', head: 'Sound becomes a note.', body: 'A live waveform collapses into a note on a staff, classified by length, height and sources. The audio stays on the device.',
        img: 'screens-record', imgW: 2400, imgH: 1500, alt: 'Three recording screens: ready to record, listening with a waveform, and “We found your note” with its length, height and sources.' },
      { name: 'Tracker', head: 'Track it like a delivery.', body: 'Your note glows as it moves along the staff, with a plain status, an estimated arrival, a live timeline and the block’s chord.',
        img: 'screens-tracker', imgW: 2400, imgH: 1500, alt: 'The complaint tracker: “Loud music, 2 AM” at stage 3 of 4, “A responder is on the way,” six neighbors in the block’s chord, and the updates timeline.' },
      { name: 'Check-in & closure', head: 'Is it quiet now?', body: 'A one-tap check-in with four honest outcomes, then a plain record of what happened, even when no violation was cited.',
        img: 'screens-closure', imgW: 2400, imgH: 1500, alt: 'The check-in (“Is it quiet now?” with four answers) and “What happened”: the officer visited, it was quiet, no violation was cited, and the three sources of closure.' },
      { name: 'My Notes & Nearby', head: 'Every case, and the whole block.', body: 'Each note carries a mini staff showing its stage. The map shows reports as chords at block level, and the profile stays anonymous.',
        img: 'screens-notes', imgW: 2400, imgH: 1500, alt: 'My Notes with three complaints and their stages, the block-level neighborhood map, and the anonymous profile.' },
      { name: 'App Store preview', head: 'Be heard by your city.', body: 'A mock App Store listing inside the prototype tells the launch story: the icon, the preview screens and the privacy promise.',
        img: 'screens-appstore', imgW: 2400, imgH: 1500, alt: 'The prototype’s mock App Store listing for contice: the yellow rest icon, “Be heard by your city,” preview screens, What’s New, About and App Privacy.' },
    ],
  },

  // Track 3: motion. The opening animation, in a phone frame, with its sound effect on request
  demo: {
    label: 'Track 3 · Motion',
    head: 'What does closure feel like?',
    body: 'To me, closure feels like <b>noise stopping</b>, so the opening animation is built around a quarter rest.',
    phone: true, sound: true,
    video: 'motion.mp4', poster: 'motion-poster-1200.webp', w: 402, h: 874,
    alt: 'The contice opening animation: a black rest turns yellow, ripples of notes spread and fall back, and the rest becomes the second c in contice.',
    caption: 'The opening animation, played when the app opens on a phone.',
    steps: [
      'It starts in black, so it reads as a music symbol first.',
      'It turns yellow, and a “c” forms at the base of the rest.',
      'Ripples carry little notes outward with a success sound, like a complaint going through.',
      'The ripples shrink back into the rest, and the noise falls silent.',
      'The rest slides over and becomes the second “c” in contice.',
    ],
  },
};
