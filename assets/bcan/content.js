/* =====================================================================================================
   BCAN CASE STUDY — ALL THE COPY, IN ONE PLACE.
   Edit the text here; index.html (csRender) builds the case study from this object when the BCAN card in
   Interfaces is opened. Facts come only from the owner's case-study text (see source-text.md) and the designs.
   Alternative subheaders for every section are in NOTES.md.
   Images: `img` is a base name in this folder (see manifest.json for the original Drive filenames);
   the page loads <name>-1200.webp, and <name>-2400.webp where one exists.
   Before callouts: boxes are in the ORIGINAL image's pixels [n, left, top, right, bottom]; `crop` is the part of
   the original shown in the card. Every box's number matches a numbered line in `points`, so the callouts never
   rely on colour alone.
   ===================================================================================================== */
window.BCAN_CASE = {
  hero: {
    kicker: 'BostonCAN · Case study',
    title: 'BCAN · Grant Tracker',
    lede: 'Redesigning BostonCAN’s grant tracker and cashflow pages so an <b>elderly audience</b> can use them with confidence.',
    img: 'thumbnail', imgW: 1500, imgH: 1000, alt: 'A collage of the redesigned BostonCAN screens: sign up, log in, grants and cashflow.',
  },
  facts: [
    ['Scope', 'Improve accessibility towards elderly users'],
    ['Client', 'Boston Climate Action Network (BostonCAN)'],
    ['Timeline', 'Jan – Apr 2026'],
    ['Industry', 'Climate action'],
    ['Role', 'Design Lead'],
    ['Tools', 'FigJam, Figma'],
  ],
  about: 'BostonCAN is a coalition of community organizations, policymakers and the City of Boston working to advance <b>climate justice and environmental equity</b> through advocacy, community engagement and inclusive policy.',

  nav: [
    ['cs-overview', 'Overview'], ['cs-context', 'Context'], ['cs-problem', 'The problem'], ['cs-shift', 'The shift'],
    ['cs-process', 'Process'], ['cs-system', 'Design system'], ['cs-final', 'Final designs'], ['cs-outcome', 'Outcome'], ['cs-demo', 'Walkthrough'],
  ],

  // Situation and Task
  context: {
    label: 'The context',
    head: 'A coalition whose tools had to feel familiar.',
    body: 'BostonCAN’s grant tracker and cashflow page are used by an <b>elderly audience</b> who rely on familiarity.',
    pull: 'Familiar first.',
  },
  challenge: {
    label: 'The challenge',
    head: 'Last semester’s tracker, rebuilt to be read.',
    body: 'The previous semester’s designs were already there. As <b>design lead</b>, my job was to redesign them for accessibility and usability, and to structure the work so <b>future designers could build on it</b>.',
    pull: 'Keep key interactions clear and straightforward.',
  },

  // The Before teardown
  problem: {
    label: 'The problem',
    head: 'What wasn’t working.',
    body: 'Before drawing anything new, I took last semester’s screens apart, flaw by flaw.',
    cards: [
      {
        id: 'flaw-signals', title: 'Competing Signals',
        desc: 'Two colour codes, a meaningless count and a hidden Add button made the grant list hard to read at a glance.',
        img: 'before-1', w: 1280, h: 1296, crop: [0, 170, 1280, 800],
        alt: 'The previous grant list: a filter sidebar on the left and a table of grants on an orange panel.',
        boxes: [[1, 900, 262, 1012, 1040], [2, 1048, 262, 1192, 1040], [3, 178, 436, 232, 748], [4, 40, 300, 180, 428], [5, 1108, 203, 1218, 260]],
        points: [
          '“Does BCAN Qualify?”: green means yes, grey means no.',
          'Status: green means active, grey inactive, shown by dot colour alone.',
          'Every filter count reads “99+”.',
          'Serif filter labels clash with the sans-serif table.',
          'The main “+ Add” action blends into the orange panel.',
        ],
      },
      {
        id: 'flaw-buried', title: 'Buried, Cramped Details',
        desc: 'Opening a grant expanded it inline, cramming its details into tiny pills and pushing the rest of the list out of view.',
        img: 'before-2', w: 1280, h: 2141, crop: [0, 440, 1280, 1520],
        alt: 'The previous grant list with Demo Grant #3 expanded inline, showing its details form.',
        boxes: [[1, 326, 1236, 1222, 1520], [2, 346, 636, 590, 858], [3, 592, 658, 732, 770], [4, 348, 1146, 434, 1192], [5, 346, 874, 598, 1116]],
        points: [
          'The rest of the list is pushed far below.',
          'Dates and estimates squeezed into small grey pills.',
          'Report deadlines scroll inside their own box.',
          '“delete” sits with routine actions, with no warning.',
          'A cost-benefit calculator with labels around 9px.',
        ],
      },
      {
        id: 'flaw-charts', title: 'Charts Without Answers',
        desc: 'The dashboard looked busy but answered little: values contradicted their axes and labels went missing.',
        img: 'before-3', w: 1280, h: 1375, crop: [0, 150, 1280, 1330],
        alt: 'The previous dashboard: four stat tiles, a line chart, a donut chart, a bar chart, a timeline and a status chart.',
        boxes: [[1, 518, 552, 1212, 797], [2, 868, 1000, 946, 1244], [3, 66, 970, 704, 1214], [4, 1152, 163, 1234, 199], [4, 66, 940, 104, 962], [4, 869, 938, 906, 960], [5, 46, 204, 488, 466]],
        points: [
          'Every bar reads “$2.2M” on an axis that tops out at $0.4M.',
          '“Rejected” appears twice.',
          'A timeline with no axis or row labels.',
          'Three different years on one screen.',
          'Yellow and peach tiles alternate with no meaning.',
        ],
      },
    ],
  },

  // The transition beat
  shift: {
    label: 'The shift',
    head: 'So here’s what I changed.',
    body: 'Same data, new structure: one calm palette, one typeface and every number labelled.',
    before: 'before-3', after: 'dashboard',
    beforeAlt: 'The previous dashboard.', afterAlt: 'The redesigned dashboard.',
    hint: 'Drag to compare the old dashboard with the redesign.',
  },

  // Action
  process: {
    label: 'Process',
    head: 'Three prototypes. One bento.',
    body: 'I studied tools people already trust, like <b>Outlook</b> and <b>NEUSearch</b>, and gathered inspiration on Pinterest. Then I built <b>three low-fidelity prototypes</b>; the client chose a bento layout close to his original concept.',
    img: 'lofis', imgW: 2282, imgH: 2284, alt: 'Low-fidelity wireframes of the grants and cashflow pages, with the BostonCAN sidebar.',
    stats: [['3', 'lo-fi prototypes'], ['1', 'bento layout, chosen by the client'], ['Weekly', 'design and development syncs']],
    beats: [
      ['Everything visible, nothing hidden.', 'I refined the bento so all information stays on screen and every card can be <b>edited directly</b>, without hidden menus.'],
      ['Designers and developers, side by side.', 'Designers and developers worked in parallel; weekly meetings kept us aligned, and feedback from the whole team shaped every iteration.'],
    ],
  },

  system: {
    label: 'Design system',
    head: 'Built from atoms up, so the next designer can too.',
    body: 'I organized every component with an <b>atomic structure</b> and used them consistently across the designs.',
    levels: [
      ['Foundations', 'Inter in four weights, and a palette led by BostonCAN orange with blue for data and neutral greys.', 'design-style', 1202, 1202, 'Typography and colour palette: Inter in Regular, Medium, Semibold and Bold; orange #E16F39, blue #0070E9, dark #212529 and grey #8B959E.'],
      ['Atoms', 'Icons, inputs, buttons, toggles and status tags, each with its default, error and disabled states.', 'components-atoms', 3889, 4813, 'Atoms: icons, text inputs in normal and error states, buttons, filter chips, password rules and status tags.'],
      ['Molecules', 'Grant cards, navigation, filters, contact cards and stat tiles, composed from those atoms.', 'components-molecules', 1780, 3148, 'Molecules: grant cards with status tags, the navigation, filter popovers, contact cards, stat tiles and cash-position cards.'],
      ['Organisms', 'Sidebars, grant details, add-contact and add-document dialogs, revenue forms and the 36-month projection.', 'components-organisms', 6226, 3729, 'Organisms: sidebar states, grant detail and edit panels, dialogs, revenue and cost forms and cash-flow projection charts.'],
      ['Pages', '…which assemble into every screen of the tracker.', 'dashboard', 1728, 1117, 'The assembled dashboard page.'],
    ],
  },

  final: {
    label: 'Final designs',
    head: 'Five screens, one system.',
    screens: [
      { name: 'Log in & sign up', head: 'Errors that explain themselves.', body: 'Inline messages and live password rules tell users exactly what went wrong, in plain words.',
        img: 'login-signup', imgW: 5584, imgH: 1310, alt: 'Three log-in states: empty, “Your username or password is incorrect”, and “This account is not registered”.' },
      { name: 'Dashboard', head: 'Every number earns its chart.', body: 'Clear dollar values, legends, and “since last month” changes marked with arrows as well as colour.',
        img: 'dashboard', imgW: 1728, imgH: 1117, alt: 'The redesigned dashboard: four stat cards, money applied for, money received by year, success rate, grant year status and a timeline.',
        fixes: ['flaw-charts', 'Charts Without Answers'] },
      { name: 'Grants', head: 'One list, one detail, no digging.', body: 'Grants sit in a list beside their full details, with filters always visible and status written in words.',
        img: 'grants', imgW: 5584, imgH: 3751, alt: 'The redesigned grants page: a list of grant cards with status tags beside the selected grant’s details, plus add and filter dialogs.',
        fixes: ['flaw-signals', 'Competing Signals', 'flaw-buried', 'Buried, Cramped Details'] },
      { name: 'Cashflow', head: 'Three years ahead, at a glance.', body: 'Revenue and costs feed a 36-month projection with its final balance and lowest point.',
        img: 'cashflow', imgW: 3700, imgH: 1317, alt: 'The cashflow page: current cash, revenue and cost forms, and a 36-month cash flow projection chart.' },
      { name: 'Settings', head: 'The small stuff, done consistently.', body: 'Profile and password changes reuse the same inputs, buttons and validation as everywhere else.',
        img: 'settings', imgW: 5584, imgH: 2506, alt: 'The settings page: profile picture, personal information and change-password dialogs with validation.' },
    ],
  },

  // Result
  outcome: {
    label: 'Outcome',
    head: 'Approved after playtesting.',
    body: 'The client approved the final design after playtesting.',
    pillars: [['Familiar layouts', 'Nothing new to learn.'], ['Visible filters', 'Always on screen.'], ['Direct interactions', 'Edit in place.']],
    after: 'Together they let elderly users <b>navigate the site efficiently</b>, and the atomic components left a clear foundation for future iterations and development.',
  },

  demo: {
    label: 'Walkthrough',
    head: 'See it in motion.',
    video: 'demo.mp4', poster: 'demo-poster.webp', w: 1600, h: 1138,
    caption: 'A walkthrough of the grants and cashflow pages.',
    closing: 'From last semester’s tracker to a system BostonCAN can keep building on.',
  },
};
