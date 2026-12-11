/* =====================================================================================================
   RECREON CASE STUDY — ALL THE COPY, IN ONE PLACE. Built by csRender() in index.html when the Recreon card in
   Projects is opened. Schema and rules: docs/case-study-system.md.
   Facts come only from the owner's brief and the Drive folder (the design style board, the logo board PDF, the
   sketch sheet and the logo animation). Notes: assets/recreon/NOTES.md.
   ===================================================================================================== */
window.CASE_STUDIES = window.CASE_STUDIES || {};
window.CASE_STUDIES.recreon = {
  assets: 'assets/recreon/',
  // Recreon's green is 3.7:1 on white, so labels, fact keys and numbers use a darker green (5.4:1)
  theme: { accent: '#009964', accentText: '#007A50' },   // type is Inter, shared by every case study
  hires: ['cover', 'sketches', 'design-style', 'home-screen'],

  hero: {
    kicker: 'Brand identity · Case study',
    title: 'Recreon · match, chat, play',
    lede: 'A mobile app that connects people through <b>recreational sports</b>. I researched and presented its name, and designed the <b>final logo and animation</b>.',
    img: 'cover', imgW: 2400, imgH: 1500, alt: 'The Recreon logo three ways: the wordmark with “Match · Chat · Play” on white, the same in white on green, and the green app icon on light gray.',
  },
  facts: [
    ['Scope', 'Brand identity'],
    ['Client', 'Recreon'],
    ['Year', 'Summer 2025'],
    ['Industry', 'Branding'],
    ['Role', 'Design Lead'],
  ],
  about: 'An app for creating and joining <b>sports games nearby</b>, made for college students who are new to a city.',

  nav: [
    ['cs-overview', 'Overview'], ['cs-context', 'Context'], ['cs-process', 'Approach'], ['cs-system', 'Design style'],
    ['cs-note', 'Outcome'], ['cs-demo', 'Motion'],
  ],

  // Situation and Task, beside the home-screen mockup
  context: {
    label: 'The context',
    head: 'Low-pressure ways to play.',
    body: 'Students new to a city want <b>flexible, low-pressure</b> ways to play and meet people. The brand had to feel <b>energetic and approachable</b>, and still be distinctive enough to license.',
    img: 'home-screen', w: 1600, h: 1600,
    alt: 'A mockup of a phone home screen with the green Recreon app icon beside Messages, Photos and Google Maps, and the icon on its own above.',
  },

  process: {
    label: 'Approach',
    head: 'A name first, then a face.',
    body: 'I researched and presented <b>six licensable names</b>, and a team vote chose “Recreon” for its sense of <b>unity and versatility</b>.',
    img: 'sketches', imgW: 3016, imgH: 3016,
    alt: 'A sheet of white-on-black sketches: the Recreon wordmark with a headband face in the O, and rolling and bouncing ball ideas for the animation.',
    stats: [['6', 'licensable names presented']],
    cards: [
      ['Too generic', 'My first idea, a simple <b>smiley face</b>, felt too generic.'],
      ['A headband', 'Adding a <b>headband</b> made it sports-focused and more unique.'],
      ['Motion', 'I sketched several animation ideas, like a <b>rolling or bouncing ball</b>.'],
    ],
  },

  system: {   // beside the design style board
    label: 'Design style',
    head: 'Havelock, green and black.',
    body: '<b>Havelock</b> in four weights, a bright green with black, and grays for support.',
    img: 'design-style', w: 1202, h: 1202,
    alt: 'Recreon’s design style: Havelock in Regular, Medium, Bold and Black, and a palette of green #009964, black #000000, three lighter greens and three grays.',
  },

  note: {   // the result, beside the mark on its own
    label: 'Outcome',
    head: 'One recognizable identity.',
    body: 'The name, logo and animation became a <b>cohesive, recognizable</b> identity that reflects the app’s focus on <b>accessibility and community</b>.',
    img: 'mark', w: 1200, h: 1200,
    alt: 'The Recreon mark: a smiling face wearing a headband, inside a green speech bubble.',
  },

  demo: {
    label: 'Motion',
    head: 'Simple, clean, quick to make.',
    body: 'I chose a <b>simple, clean</b> sequence that adds to the brand’s story without extra complexity.',
    sound: true,
    video: 'logo-animation.mp4', poster: 'logo-animation-poster-1200.webp', w: 1280, h: 796,
    alt: 'The Recreon logo animation on black: a green ball bounces in as the letters of RECREON and the motto appear, then becomes the headband face in the O.',
    caption: 'The logo animation.',
  },
};
