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
  hires: ['thumbnail', 'daily-sheet', 'bho-lofi-01-dashboard', 'bho-lofi-02-todays-entry', 'bho-lofi-03-past-entries', 'bho-lofi-04-historical-import', 'bho-lofi-05-pipeline-status',
    'hifi-dashboard', 'hifi-todays-entry', 'hifi-past-entries', 'hifi-historical-import', 'hifi-pipeline-status',
    'final-dashboard', 'final-todays-entry', 'final-past-entries', 'final-historical-import', 'final-pipeline-status',
    'design-color', 'design-type', 'components-atoms', 'components-molecules', 'components-organisms'],

  hero: {
    kicker: 'Blue Hill Observatory · Case study',
    title: 'BHO · Weather Data Platform',
    lede: 'An internal tool for Blue Hill Observatory’s staff to <b>enter, review, import and monitor</b> weather data, designed from scratch.',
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
  about: 'Blue Hill Observatory has recorded the weather for <b>141 years</b>, much of it read by hand, from mercury barometers to paper wind-gust records, and typed into a spreadsheet.',

  nav: [
    ['cs-overview', 'Overview'], ['cs-context', 'Context'], ['cs-process', 'Claude Design'], ['cs-checklist', 'Decisions'],
    ['cs-system', 'Design system'], ['cs-final', 'Final designs'], ['cs-note', 'Reflection'], ['cs-outcome', 'Outcome'], ['cs-demo', 'Walkthrough'],
  ],

  // Situation and Task
  context: {
    label: 'The context',
    head: 'Weather data, uploaded by hand.',
    body: 'Staff upload an observation spreadsheet several times a day, while a <b>Davis weather station</b> streams live readings through WeatherLink.',
    pull: 'Traceable to the source.',
    img: 'daily-sheet', w: 1304, h: 1328,
    alt: 'BHO’s daily observation sheet for July 1, 2026: hourly temperature, wind, sunshine, sky cover and humidity, scheduled observations, and a summary of the day.',
    caption: 'One day of BHO’s observation sheet, the file staff upload.',
  },
  challenge: {
    label: 'The challenge',
    head: 'Five pages, from scratch.',
    body: 'There was no previous design. As <b>design lead</b>, I designed every page: <b>dense with data</b> without losing anything, and fast to use on desktop.',
  },

  // Action: how I used Claude Design
  process: {
    label: 'Claude Design',
    head: 'Using AI to turn requirements into structure.',
    body: 'BHO’s requirements were long, technical and sometimes ambiguous. I rewrote them as briefs, and Claude Design turned those into grey-box wireframes and a <b>clickable prototype</b> within one session.',
    flow: [
      ['Requirements', 'The client’s asks, as briefs.'],
      ['AI lo‑fi', 'Claude Design’s wireframes and prototype.'],
      ['My hi‑fi', 'Designed by me, with the design system.'],
    ],
    // Claude Design's greyscale lo-fi, one tab per page: [tab name, image, w, h, alt, optional caption]
    lofisHead: 'Claude Design’s lo‑fi, page by page.',
    lofis: [
      ['Dashboard', 'bho-lofi-01-dashboard', 1379, 1024, 'Lo‑fi wireframe of the Dashboard page.'],
      ['Today’s entry', 'bho-lofi-02-todays-entry', 1438, 1278, 'Lo‑fi wireframe of the Today’s entry page.'],
      ['Past entries', 'bho-lofi-03-past-entries', 1440, 1253, 'Lo‑fi wireframe of the Past entries page.'],
      ['Historical import', 'bho-lofi-04-historical-import', 1440, 985, 'Lo‑fi wireframe of the Historical import page.'],
      ['Pipeline status', 'bho-lofi-05-pipeline-status', 1440, 956, 'Lo‑fi wireframe of the Pipeline status page, with three data sources and an error log.', 'The lo‑fi still shows three sources; I later cut the page to WeatherLink only.'],
    ],
    cards: [
      ['See the structure.', 'Each layout showed what data goes where, and what is primary.'],
      ['Find the gaps early.', 'Who can upload? What happens to flagged rows? Does an import replace or append? I answered these before any visual design.'],
      ['Change scope fast.', 'When I cut Pipeline status from three data sources to WeatherLink only, I rebuilt it in minutes.'],
    ],
    pull: 'AI sped up understanding and exploration. The judgment and the final craft stayed with me.',
  },

  checklist: {
    label: 'Decisions',
    head: 'What the wireframes surfaced.',
    items: [
      'Uploads are read-only: staff fix the sheet and re-upload.',
      'Any flagged row blocks a historical import; rejected rows are skipped.',
      'Replacing the dataset needs a current vs. new comparison and an “I understand” checkbox.',
      'Staff can view Historical import; only admins can upload.',
      'The file format is checked first, then each row.',
      'Pipeline status covers one source: WeatherLink.',
    ],
  },

  // Claude Design's lo-fi lives in the process section above; this is my own hi-fi, one tab per page, with the page's
  // full board of states on demand
  final: {
    layout: 'tabs',
    label: 'Final designs',
    head: 'Five pages, designed by me.',
    body: 'I designed every hi‑fi screen myself, applying the design system and my own edits to layout, hierarchy, copy and interactions.',
    screens: [   // img: hi-fi screen; states: [image, w, h, alt, button label]
      { name: 'Dashboard', head: 'Today, at a glance.', body: 'Entry status, pipeline health, open items and recent activity on one screen, with upload one click away.',
        img: 'hifi-dashboard', imgW: 1440, imgH: 1024, alt: 'Hi‑fi design of the Dashboard page: entry status, pipeline health, open items and recent activity.' },
      { name: 'Today’s entry', head: 'Upload, check, submit.', body: 'Every value in the day’s sheet is checked before it’s submitted. A submitted day shows its summary and edit log.',
        img: 'hifi-todays-entry', imgW: 1440, imgH: 1024, alt: 'Hi‑fi design of Today’s entry for a submitted day: the high, low, sunrise, sunset and precipitation, the edit log of uploads, and the hourly table.',
        states: ['final-todays-entry', 4720, 3472, 'Nine states of Today’s entry: empty, uploading, file rejected, parsed views with and without flags, the submitted and flagged day views, and the Daily Discussion dialog.', 'See all 9 states'] },
      { name: 'Past entries', head: 'Every day, one click away.', body: 'Filter by date range and uploader, open any day, and re-upload a corrected sheet.',
        img: 'hifi-past-entries', imgW: 1440, imgH: 1024, alt: 'Hi‑fi design of the Past entries page: date and uploader filters above a table of submitted entries.',
        states: ['final-past-entries', 4720, 2348, 'Six states of Past entries: the submitted entries list, a submitted and a flagged day, no matching entries, the Re-Upload File dialog and the Daily Discussion dialog.', 'See all 6 states'] },
      { name: 'Historical import', head: 'Replace the record, with care.', body: 'Admins upload the full archive, review it month by month, and compare the current and new datasets before replacing them. Every import is logged.',
        img: 'hifi-historical-import', imgW: 1440, imgH: 1024, alt: 'Hi‑fi design of Historical import after an import: the date range, total records, last import and who ran it, the edit log, and the monthly table.',
        states: ['final-historical-import', 4720, 3472, 'Seven states of Historical import: empty, uploading, file rejected, parsed views with and without flags, the Replace Historical Dataset dialog, and the imported archive with its edit log.', 'See all 7 states'] },
      { name: 'Pipeline status', head: 'Know when the data stops.', body: 'WeatherLink’s status, 90 days of uptime and an error log with each retry and its outcome.',
        img: 'hifi-pipeline-status', imgW: 1440, imgH: 1024, alt: 'Hi‑fi design of the Pipeline status page: WeatherLink’s status, 90 days of uptime and an error log.' },
    ],
  },

  note: {
    label: 'Reflection',
    head: 'Looking back.',
    body: 'I used AI to understand the problem, not to design the answer.',
    cards: [
      ['AI made the data visible.', 'Claude Design laid out the requirements and the dense weather data before I designed anything.'],
      ['I kept the best parts.', 'I hand-picked the parts I liked and worked them into my hi‑fi. I never asked it for the hi‑fi itself: I wanted a design of my own, not another generic AI website.'],
      ['Next time, the same way.', 'I’d use it to brainstorm lo‑fi ideas, then keep what helps and combine it with my other references, like Pinterest.'],
    ],
  },

  system: {
    layout: 'tabs',
    label: 'Design system',
    head: 'Built from atoms up, in BHO’s colors and type.',
    body: 'An <b>atomic structure</b> in BHO’s blues and beige, with the same fonts as BHO’s website.',
    levels: [
      ['Color', 'Two blues and beige lead; mustard and sea green are used sparingly.', 'design-color', 1236, 723, 'BHO color system: mustard, sea green, beige, blue and deep blue, each in eight shades from 100 to 800.'],
      ['Type', 'Georgia for headings and Arial for all data, so scientific values stay readable.', 'design-type', 1247, 723, 'BHO typographic system: H1 to H3 in Georgia Bold at 40, 34 and 30px, and body large, medium and small in Arial Regular at 24, 18 and 16px.'],
      ['Atoms', 'Status tags, icons, buttons, tabs, inputs and stat values.', 'components-atoms', 1734, 1342, 'Atoms: Missing, Pending, Submitted and Flagged tags, icons, buttons in their states, tabs, date and uploader inputs, and stat values.'],
      ['Molecules', 'Upload areas, dialogs, the edit log, recent activity, open items and pipeline cards.', 'components-molecules', 4700, 2656, 'Molecules: the navigation, upload areas, Daily Discussion and Banner dialogs, edit logs, recent activity, open items, filters and pipeline cards.'],
      ['Organisms', 'Parsed views, day summaries, data tables, submitted entries and the error log.', 'components-organisms', 7533, 4403, 'Organisms: parsed-view headers, day summaries with edit logs, hourly and monthly data tables, submitted entries, upload dialogs and the error log.'],
    ],
  },

  // Result: left out for now at the owner's request. Uncomment and fill in when it's ready.
  // outcome: { label: 'Outcome', head: '', body: '', pillars: [], after: '' },

  demo: {
    label: 'Walkthrough',
    head: 'See it in motion.',
    video: 'demo.mp4', poster: 'demo-poster-1200.webp', w: 1600, h: 1140,
    caption: 'All five pages, from the dashboard to pipeline status.',
  },
};
