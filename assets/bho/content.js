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
  theme: { accent: '#006899', font: 'Arial, Helvetica, sans-serif', headFont: "Georgia, 'Times New Roman', serif" },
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
  about: 'Blue Hill Observatory has recorded the weather for <b>141 years</b>. Much of it is still read by hand, from mercury barometers to paper wind-gust records, and typed into a spreadsheet.',

  nav: [
    ['cs-overview', 'Overview'], ['cs-context', 'Context'], ['cs-process', 'Claude Design'], ['cs-gallery', 'Lo‑fi'],
    ['cs-checklist', 'Decisions'], ['cs-pairs', 'Lo‑fi to hi‑fi'], ['cs-note', 'Reflection'], ['cs-system', 'Design system'],
    ['cs-final', 'Final designs'], ['cs-outcome', 'Outcome'], ['cs-demo', 'Walkthrough'],
  ],

  // Situation and Task
  context: {
    label: 'The context',
    head: 'Weather data, uploaded by hand every day.',
    body: 'Staff record observations in a spreadsheet and upload it several times a day, while a <b>Davis weather station</b> streams live readings through WeatherLink.',
    pull: 'Traceable to the source.',
    img: 'daily-sheet', w: 1304, h: 1328,
    alt: 'BHO’s daily observation sheet for July 1, 2026: hourly temperature, wind, sunshine, sky cover and humidity, scheduled observations, and a summary of the day.',
    caption: 'One day of BHO’s observation sheet, the file staff upload.',
  },
  challenge: {
    label: 'The challenge',
    head: 'Five pages, designed from scratch.',
    body: 'There was no previous design. As <b>design lead</b>, I designed every page of the staff tool. It had to be <b>dense with data</b> without losing anything, and fast to use on desktop.',
    pull: 'Dense, but never lost.',
  },

  // Action: how I used Claude Design
  process: {
    label: 'Claude Design',
    head: 'Using AI to turn requirements into structure.',
    body: 'I used Claude Design to turn the client’s requirements into wireframes I could see, test and question.',
    beats: [
      ['The requirements were hard to picture.', 'BHO’s asks were long, technical and sometimes ambiguous: spreadsheet uploads, validation rules, admin-only imports and a live data pipeline. As text, it was hard to see what each page needed.'],
      ['Briefs in, wireframes out.', 'I turned the requirements into briefs. Claude Design turned them into low-fidelity grey-box wireframes and a <b>clickable prototype</b> within one session, and building the flows raised questions the brief didn’t answer.'],
    ],
    flow: [
      ['Requirements', 'The client’s asks, rewritten as briefs.'],
      ['AI lo‑fi', 'Claude Design’s grey-box wireframes and clickable prototype.'],
      ['My hi‑fi', 'Designed by me, with the design system and my own edits.'],
    ],
    cards: [
      ['See the requirements as structure.', 'Each page’s layout made the needs concrete: what data goes where, what’s primary and what’s secondary.'],
      ['Find the gaps early.', 'The flows raised questions the brief didn’t answer: who can upload, what happens to flagged rows, and whether an import replaces or appends data. I resolved them before any visual design.'],
      ['Iterate on scope fast.', 'When I cut Pipeline status from three data sources to WeatherLink only, I rebuilt it from a reference layout in minutes.'],
    ],
    pull: 'AI sped up understanding and exploration. The judgment and the final craft stayed with me.',
  },

  gallery: {
    label: 'Lo‑fi',
    head: 'Five pages, in grey boxes.',
    body: 'Claude Design’s wireframes, one per page. The top bar marks the current page.',
    items: [   // [page, one line, image, w, h, alt]: shown as exported, greyscale, with nothing laid over them
      ['Dashboard', 'Today’s snapshot, pipeline health and recent entries.', 'bho-lofi-01-dashboard', 1379, 1024, 'Lo‑fi wireframe of the Dashboard page.'],
      ['Today’s entry', 'Auto-filled station values plus manual observations.', 'bho-lofi-02-todays-entry', 1438, 1278, 'Lo‑fi wireframe of the Today’s entry page.'],
      ['Past entries', 'Searchable, filterable history.', 'bho-lofi-03-past-entries', 1440, 1253, 'Lo‑fi wireframe of the Past entries page.'],
      ['Historical import', 'Admin-only full dataset replacement, with validation steps.', 'bho-lofi-04-historical-import', 1440, 985, 'Lo‑fi wireframe of the Historical import page.'],
      ['Pipeline status', 'Each data source’s health and a recent error log, before I cut it to WeatherLink only.', 'bho-lofi-05-pipeline-status', 1440, 956, 'Lo‑fi wireframe of the Pipeline status page.'],
    ],
  },

  checklist: {
    label: 'Decisions',
    head: 'What the lo‑fi stage surfaced.',
    body: 'Questions I answered before any visual design.',
    items: [
      'Uploads are read-only review screens. Users fix the sheet and re-upload, rather than editing in the tool.',
      'Any flagged row blocks a historical import, and rejected rows are skipped.',
      'Replacing the full dataset requires a current vs. new comparison and an “I understand” checkbox.',
      'Staff can view Historical import, but only admins can upload.',
      'The file format is checked first, then each row.',
      'Pipeline status narrowed to a single source: WeatherLink.',
    ],
  },

  pairs: {
    label: 'Lo‑fi to hi‑fi',
    head: 'A starting point, not the final design.',
    body: 'I designed every hi‑fi screen myself, applying the design system and making my own edits to layout, hierarchy, copy and interactions wherever the lo‑fi fell short.',
    lofiTag: 'Lo‑fi · Claude Design', hifiTag: 'Hi‑fi · My design',
    items: [   // lofi / hifi: [image, w, h, alt]
      { name: 'Dashboard',
        lofi: ['bho-lofi-01-dashboard', 1379, 1024, 'Lo‑fi wireframe of the Dashboard page.'],
        hifi: ['hifi-dashboard', 1440, 1024, 'Hi‑fi design of the Dashboard page: entry status, pipeline health, open items and recent activity.'],
        note: '[TODO: What I changed and why, applying the design system plus my own edits]' },
      { name: 'Today’s entry',
        lofi: ['bho-lofi-02-todays-entry', 1438, 1278, 'Lo‑fi wireframe of the Today’s entry page.'],
        hifi: ['hifi-todays-entry', 1440, 1024, 'Hi‑fi design of the Today’s entry page: the parsed view of an uploaded sheet, with flagged values marked in the hourly table.'],
        note: '[TODO: What I changed and why, applying the design system plus my own edits]' },
      { name: 'Past entries',
        lofi: ['bho-lofi-03-past-entries', 1440, 1253, 'Lo‑fi wireframe of the Past entries page.'],
        hifi: ['hifi-past-entries', 1440, 1024, 'Hi‑fi design of the Past entries page: date and uploader filters above a table of submitted entries.'],
        note: '[TODO: What I changed and why, applying the design system plus my own edits]' },
      { name: 'Historical import',
        lofi: ['bho-lofi-04-historical-import', 1440, 985, 'Lo‑fi wireframe of the Historical import page.'],
        hifi: ['hifi-historical-import', 1440, 1024, 'Hi‑fi design of the Historical import page: the parsed view of the archive by month, with flagged values marked.'],
        note: '[TODO: What I changed and why, applying the design system plus my own edits]' },
      { name: 'Pipeline status',
        lofi: ['bho-lofi-05-pipeline-status', 1440, 956, 'Lo‑fi wireframe of the Pipeline status page.'],
        hifi: ['hifi-pipeline-status', 1440, 1024, 'Hi‑fi design of the Pipeline status page: WeatherLink’s status, 90 days of uptime and an error log.'],
        note: '[TODO: What I changed and why, applying the design system plus my own edits]' },
    ],
  },

  note: {
    label: 'Reflection',
    head: 'Looking back.',
    body: '[TODO: My words: what AI sped up, what I had to correct, how I’d use it next time]',
  },

  system: {
    label: 'Design system',
    head: 'Built from atoms up, in BHO’s own colors and type.',
    body: 'I organized every component with an <b>atomic structure</b>, using BHO’s blues and beige and the same fonts as BHO’s website.',
    levels: [
      ['Color', 'Two blues and beige lead; mustard and sea green are used sparingly.', 'design-color', 1236, 723, 'BHO color system: mustard, sea green, beige, blue and deep blue, each in eight shades from 100 to 800.'],
      ['Type', 'Georgia for headings and Arial for all data, to keep scientific values readable.', 'design-type', 1247, 723, 'BHO typographic system: H1 to H3 in Georgia Bold at 40, 34 and 30px, and body large, medium and small in Arial Regular at 24, 18 and 16px.'],
      ['Atoms', 'Status tags, icons, buttons, tabs, inputs and stat values.', 'components-atoms', 1734, 1342, 'Atoms: Missing, Pending, Submitted and Flagged tags, icons, buttons in their states, tabs, date and uploader inputs, and stat values.'],
      ['Molecules', 'Upload areas, dialogs, the edit log, recent activity, open items and pipeline cards.', 'components-molecules', 4700, 2656, 'Molecules: the navigation, upload areas, Daily Discussion and Banner dialogs, edit logs, recent activity, open items, filters and pipeline cards.'],
      ['Organisms', 'Parsed views, day summaries, data tables, submitted entries and the error log.', 'components-organisms', 7533, 4403, 'Organisms: parsed-view headers, day summaries with edit logs, hourly and monthly data tables, submitted entries, upload dialogs and the error log.'],
    ],
  },

  final: {
    label: 'Final designs',
    head: 'Five pages, every state.',
    screens: [
      { name: 'Dashboard', head: 'Today, at a glance.', body: 'Entry status, pipeline health, open items and recent activity on one screen, with upload one click away.',
        img: 'final-dashboard', imgW: 1640, imgH: 2348, alt: 'The dashboard, and the same page with the Upload File dialog open.' },
      { name: 'Today’s entry', head: 'Upload, check, submit.', body: 'Staff drop in the day’s sheet. Every value is checked, flagged cells are marked in place, and the day’s summary and edit log follow.',
        img: 'final-todays-entry', imgW: 4720, imgH: 3472, alt: 'Nine states of Today’s entry: empty, uploading, file rejected, parsed views with and without flags, the submitted and flagged day views, and the Daily Discussion dialog.' },
      { name: 'Past entries', head: 'Every day, one click away.', body: 'Filter by date range and uploader, open any day, and re-upload a corrected sheet.',
        img: 'final-past-entries', imgW: 4720, imgH: 2348, alt: 'Six states of Past entries: the submitted entries list, a submitted and a flagged day, no matching entries, the Re-Upload File dialog and the Daily Discussion dialog.' },
      { name: 'Historical import', head: 'Replace the record, with care.', body: 'Admins upload the full archive, review it month by month, and compare the current and new datasets before replacing them.',
        img: 'final-historical-import', imgW: 4720, imgH: 3472, alt: 'Seven states of Historical import: empty, uploading, file rejected, parsed views with and without flags, the Replace Historical Dataset dialog, and the imported archive with its edit log.' },
      { name: 'Pipeline status', head: 'Know when the data stops.', body: 'WeatherLink’s status, 90 days of uptime and an error log with each retry and its outcome.',
        img: 'final-pipeline-status', imgW: 1640, imgH: 1224, alt: 'Pipeline status: WeatherLink’s status card, a 90-day uptime bar and the error log.' },
    ],
  },

  // Result: left out for now at the owner's request. Uncomment and fill in when it's ready.
  // outcome: { label: 'Outcome', head: '', body: '', pillars: [], after: '' },

  demo: {
    label: 'Walkthrough',
    head: 'See it in motion.',
    video: 'demo.mp4', poster: 'demo-poster-1200.webp', w: 1600, h: 1140,
    caption: 'A walkthrough of all five pages, from the dashboard to pipeline status.',
  },
};
