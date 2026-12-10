/* =====================================================================================================
   BHO CASE STUDY — ALL THE COPY, IN ONE PLACE. Built by csRender() in index.html when the BHO card in Interfaces is
   opened. Schema and rules: docs/case-study-system.md.
   Facts come only from the owner's brief and messages, the BHO product specification (product facts only: no names
   or contact details from it appear here) and the designs. "[TODO: …]" renders as a visible to-do chip: those are
   the owner's words still to write.
   ===================================================================================================== */
window.CASE_STUDIES = window.CASE_STUDIES || {};
window.CASE_STUDIES.bluehill = {
  assets: 'assets/bho/',
  // BHO's design system: Blue 600 for accents (the two blues lead), Georgia for headings, Arial for text and data
  theme: { accent: '#006899' },   // BHO Blue 600. Type is Inter, shared by every case study
  hires: ['thumbnail', 'daily-sheet', 'replace-dialog', 'lofi-hifi', 'bho-lofi-01-dashboard', 'bho-lofi-02-todays-entry', 'bho-lofi-03-past-entries', 'bho-lofi-04-historical-import', 'bho-lofi-05-pipeline-status',
    'hifi-dashboard', 'hifi-todays-entry', 'hifi-past-entries', 'hifi-historical-import', 'hifi-pipeline-status',
    'final-dashboard', 'final-todays-entry', 'final-past-entries', 'final-historical-import', 'final-pipeline-status',
    'design-color', 'design-type', 'components-atoms', 'components-molecules', 'components-organisms'],

  hero: {
    kicker: 'Blue Hill Observatory · Case study',
    title: 'BHO · Weather Data Platform',
    lede: 'A staff tool to <b>enter, review, import and monitor</b> weather data, designed from scratch as design lead.',
    img: 'thumbnail', imgW: 1440, imgH: 1024, alt: 'A collage of the BHO staff tool: the dashboard, today’s entry, past entries, historical import and pipeline status pages.',
  },
  facts: [
    ['Scope', 'A staff tool for entering, reviewing, importing and monitoring weather data'],
    ['Client', 'Blue Hill Observatory'],
    ['Timeline', 'Sep – Dec 2026'],
    ['Industry', 'Weather data'],
    ['Role', 'Design Lead'],
    ['Tools', 'FigJam, Claude Design, Figma, Pinterest, GitHub'],
  ],
  about: 'Blue Hill Observatory has recorded the weather for <b>141 years</b>, much of it read by hand.',

  nav: [
    ['cs-overview', 'Overview'], ['cs-context', 'Context'], ['cs-process', 'Claude Design'], ['cs-checklist', 'Decisions'],
    ['cs-system', 'Design system'], ['cs-final', 'Final designs'], ['cs-note', 'Reflection'], ['cs-outcome', 'Outcome'], ['cs-demo', 'Walkthrough'],
  ],

  // Situation and Task
  context: {   // text beside the daily sheet
    label: 'The context',
    head: 'Weather data, uploaded by hand.',
    body: 'Staff upload an observation sheet several times a day. With no previous design, I designed <b>five pages</b>, dense with data and fast on desktop.',
    img: 'daily-sheet', w: 1304, h: 1328,
    alt: 'BHO’s daily observation sheet for July 1, 2026: hourly temperature, wind, sunshine, sky cover and humidity, scheduled observations, and a summary of the day.',
    caption: 'One day of BHO’s observation sheet.',
  },

  // Action: how I used Claude Design
  process: {
    label: 'Claude Design',
    head: 'Using AI to turn requirements into structure.',
    body: 'I rewrote BHO’s long, technical requirements as briefs, and Claude Design turned them into <b>grey-box wireframes</b> in one session.',
    lofisHead: 'Claude Design’s lo‑fi, page by page.',
    lofis: [
      ['Dashboard', 'bho-lofi-01-dashboard', 1379, 1024, 'Lo‑fi wireframe of the Dashboard page.'],
      ['Today’s entry', 'bho-lofi-02-todays-entry', 1438, 1278, 'Lo‑fi wireframe of the Today’s entry page.'],
      ['Past entries', 'bho-lofi-03-past-entries', 1440, 1253, 'Lo‑fi wireframe of the Past entries page.'],
      ['Historical import', 'bho-lofi-04-historical-import', 1440, 985, 'Lo‑fi wireframe of the Historical import page.'],
      ['Pipeline status', 'bho-lofi-05-pipeline-status', 1440, 956, 'Lo‑fi wireframe of the Pipeline status page, with three data sources and an error log.', 'The lo‑fi still shows three sources; I later cut the page to WeatherLink only.'],
    ],
  },

  checklist: {   // beside the Replace Historical Dataset dialog
    label: 'Decisions',
    head: 'What the wireframes surfaced.',
    items: [
      'Uploads are read-only: fix the sheet and re-upload.',
      'Any flagged row blocks a historical import.',
      'Replacing the dataset shows current vs. new first.',
      'Only admins can upload historical data.',
    ],
    img: 'replace-dialog', w: 1440, h: 1024,
    alt: 'The Replace Historical Dataset dialog: “This replaces all current records,” with the current and new date ranges and record counts side by side.',
  },

  // Claude Design's lo-fi lives in the process section above; this is my own hi-fi, one tab per page, with the page's
  // full board of states on demand
  final: {
    layout: 'tabs',
    label: 'Final designs',
    head: 'Five pages, designed by me.',
    body: 'Every hi‑fi screen is <b>my own design</b>, built on the design system.',
    screens: [   // img: hi-fi screen; states: [image, w, h, alt, button label]
      { name: 'Dashboard', head: 'Today, at a glance.', body: 'Entry status, pipeline health and recent activity on one screen.',
        img: 'hifi-dashboard', imgW: 1440, imgH: 1024, alt: 'Hi‑fi design of the Dashboard page: entry status, pipeline health, open items and recent activity.' },
      { name: 'Today’s entry', head: 'Upload, check, submit.', body: 'Every value is checked before it’s submitted.',
        img: 'hifi-todays-entry', imgW: 1440, imgH: 1024, alt: 'Hi‑fi design of Today’s entry for a submitted day: the high, low, sunrise, sunset and precipitation, the edit log of uploads, and the hourly table.',
        states: ['final-todays-entry', 4720, 3472, 'Nine states of Today’s entry: empty, uploading, file rejected, parsed views with and without flags, the submitted and flagged day views, and the Daily Discussion dialog.', 'See all 9 states'] },
      { name: 'Past entries', head: 'Every day, one click away.', body: 'Filter, open any day, and re-upload a fix.',
        img: 'hifi-past-entries', imgW: 1440, imgH: 1024, alt: 'Hi‑fi design of the Past entries page: date and uploader filters above a table of submitted entries.',
        states: ['final-past-entries', 4720, 2348, 'Six states of Past entries: the submitted entries list, a submitted and a flagged day, no matching entries, the Re-Upload File dialog and the Daily Discussion dialog.', 'See all 6 states'] },
      { name: 'Historical import', head: 'Replace the record, with care.', body: 'Review the archive by month, then replace it. Every import is logged.',
        img: 'hifi-historical-import', imgW: 1440, imgH: 1024, alt: 'Hi‑fi design of Historical import after an import: the date range, total records, last import and who ran it, the edit log, and the monthly table.',
        states: ['final-historical-import', 4720, 3472, 'Seven states of Historical import: empty, uploading, file rejected, parsed views with and without flags, the Replace Historical Dataset dialog, and the imported archive with its edit log.', 'See all 7 states'] },
      { name: 'Pipeline status', head: 'Know when the data stops.', body: 'Status, 90 days of uptime and every retry.',
        img: 'hifi-pipeline-status', imgW: 1440, imgH: 1024, alt: 'Hi‑fi design of the Pipeline status page: WeatherLink’s status, 90 days of uptime and an error log.' },
    ],
  },

  note: {   // beside Claude Design's lo-fi dashboard and my hi-fi
    label: 'Reflection',
    head: 'Looking back.',
    cards: [
      ['AI made the data visible.', 'It laid out the requirements before I designed anything.'],
      ['I kept the best parts.', 'The hi‑fi is mine, not another generic AI website.'],
      ['Next time, the same way.', 'AI for lo‑fi ideas, combined with references like Pinterest.'],
    ],
    img: 'lofi-hifi', w: 1440, h: 2099,
    alt: 'Claude Design’s lo-fi dashboard beside my hi-fi dashboard.',
    caption: 'Claude Design’s lo‑fi dashboard, and mine.',
  },

  system: {
    layout: 'tabs',
    label: 'Design system',
    head: 'Built from atoms up, in BHO’s colors and type.',
    body: 'An <b>atomic structure</b> in BHO’s colors and fonts.',
    levels: [
      ['Color', 'Two blues and beige lead.', 'design-color', 1236, 723, 'BHO color system: mustard, sea green, beige, blue and deep blue, each in eight shades from 100 to 800.'],
      ['Type', 'Georgia for headings, Arial for data.', 'design-type', 1247, 723, 'BHO typographic system: H1 to H3 in Georgia Bold at 40, 34 and 30px, and body large, medium and small in Arial Regular at 24, 18 and 16px.'],
      ['Atoms', 'Tags, buttons, tabs and inputs.', 'components-atoms', 1734, 1342, 'Atoms: Missing, Pending, Submitted and Flagged tags, icons, buttons in their states, tabs, date and uploader inputs, and stat values.'],
      ['Molecules', 'Upload areas, dialogs and the edit log.', 'components-molecules', 4700, 2656, 'Molecules: the navigation, upload areas, Daily Discussion and Banner dialogs, edit logs, recent activity, open items, filters and pipeline cards.'],
      ['Organisms', 'Parsed views, tables and the error log.', 'components-organisms', 7533, 4403, 'Organisms: parsed-view headers, day summaries with edit logs, hourly and monthly data tables, submitted entries, upload dialogs and the error log.'],
    ],
  },

  // Result: left out for now at the owner's request. Uncomment and fill in when it's ready.
  // outcome: { label: 'Outcome', head: '', body: '', pillars: [], after: '' },

  demo: {
    label: 'Walkthrough',
    head: 'See it in motion.',
    video: 'demo.mp4', poster: 'demo-poster-1200.webp', w: 1600, h: 1140,
    caption: 'All five pages.',
  },
};
