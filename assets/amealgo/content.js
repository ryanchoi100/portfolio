/* =====================================================================================================
   AMEALGO CASE STUDY — ALL THE COPY, IN ONE PLACE. Built by csRender() in index.html when the Amealgo card in
   Projects is opened. Schema and rules: docs/case-study-system.md.
   Facts come only from the owner's brief and the team's Drive folder (the T2 report, the T6 testing instructions,
   the T8 final interface documentation, the final deck, the Figma exports and a prototype screen recording).
   The app began as BudgetBite and became Amealgo. No contact details from the documents appear here.
   ===================================================================================================== */
window.CASE_STUDIES = window.CASE_STUDIES || {};
window.CASE_STUDIES.amealgo = {
  assets: 'assets/amealgo/',
  theme: { accent: '#307A59' },   // Amealgo's green from its design style; type is Inter, shared by every case study
  hires: ['cover', 'screens-profile', 'screens-communities', 'screens-chat', 'screens-recipes', 'screens-create', 'design-style', 'after-chat', 'after-recipes'],

  hero: {
    kicker: 'HCI semester project · Case study',
    title: 'Amealgo · find your community',
    lede: 'A mobile app that helps college students feel <b>less lonely</b> by connecting them through <b>food</b>.',
    img: 'cover', imgW: 2400, imgH: 1500, alt: 'A grid of Amealgo phones tilted on a pale blue background: pinned and saved recipes, badges, a chicken noodle soup recipe, messages and sign-in.',
  },
  facts: [
    ['Scope', 'Reducing loneliness through food'],
    ['Client', 'HCI semester project'],
    ['Year', 'Fall 2025'],
    ['Industry', 'Loneliness'],
    ['Role', 'Team lead and main designer, about 90% of the screens'],
    ['Team', 'Oluwadamilare Akinsola, Thomas Aoun, Kadijah Keita, Ashley Yoon'],
  ],
  about: 'Affordable recipes, simple cooking tools and <b>food-based communities</b>, in one app designed in Figma.',

  nav: [
    ['cs-overview', 'Overview'], ['cs-context', 'Context'], ['cs-process', 'Approach'], ['cs-checklist', 'The app'],
    ['cs-system', 'Design style'], ['cs-pairs', 'Testing'], ['cs-final', 'Final designs'], ['cs-note', 'Reflection'], ['cs-demo', 'Walkthrough'],
  ],

  // Situation and Task, beside the deck's "scattered social spaces" phone
  context: {
    label: 'The context',
    head: 'Eating alone, on a budget.',
    body: 'Students juggle <b>limited time, money and kitchens</b>. Existing apps solve one need at a time, so we brought meals, cooking and connection into one place.',
    img: 'apps', w: 535, h: 1000,
    alt: 'A phone home screen full of social media apps: Messages, Twitter, Messenger, Pinterest, Instagram, YouTube, Tumblr, Facebook and TikTok.',
    caption: 'Food talk is spread across too many apps.',
  },

  process: {
    label: 'Approach',
    head: 'From grocery tracker to community.',
    body: 'It began as <b>BudgetBite</b>, a grocery-sale tracker. Interviews showed that <b>connection, not savings,</b> keeps students coming back. Our professor pushed us to justify every decision.',
    img: 'sketch-to-hifi', imgW: 1170, imgH: 1170,
    alt: 'Paper sketches of the community, profile, filter and messages screens beside their high-fidelity versions.',
    stats: [['10', 'tasks in high-fidelity testing'], ['7', 'fixes from testing']],
  },

  // what the app does, beside the community join cards
  checklist: {
    label: 'The app',
    head: 'Connect at your own comfort level.',
    items: [
      'Join <b>food-based communities</b> by taste, diet or culture.',
      'Get placed in a <b>biweekly mini-group</b>, a small, low-pressure circle.',
      'Answer the <b>Question of the Day</b> to start a conversation.',
      'Plan <b>grocery runs</b> together, or keep talking in DMs.',
    ],
    img: 'join-cards', w: 608, h: 396,
    alt: 'Two community cards with Join buttons: Meatlovers and Gluten-free, 500 members each.',
  },

  system: {   // beside the team's design style board
    label: 'Design style',
    head: 'Mulish, green and white.',
    body: '<b>Mulish</b> in four weights, a deep green with white, and soft grays for surfaces.',
    img: 'design-style', w: 1202, h: 1202,
    alt: 'Amealgo’s design style: Mulish in Regular, Medium, Semibold and Bold, and a palette of deep green #307A59, black #000000, three light greens and three grays.',
  },

  // usability testing: before and after, from the T8 documentation
  pairs: {
    layout: 'tabs',
    label: 'Usability testing',
    head: 'Testing showed where students got lost.',
    lofiTag: 'Before', hifiTag: 'After',
    items: [
      { name: 'Chat', head: 'One chat, not two.', body: 'Testers couldn’t tell “Chat” from “Group.” We merged them and put <b>your group</b> at the top of Chat.',
        lofi: ['before-chat', 640, 1000, 'Before: the community with separate Home, Chat and Group tabs, showing the group chat.'],
        hifi: ['after-chat', 1280, 2000, 'After: Home and Chat only, with My Group Chat pinned at the top of Chat.'] },
      { name: 'My Recipes', head: 'Recipes where people look.', body: 'Testers looked for their recipes on Home, not in Profile. We added <b>My Recipes</b> to Home.',
        lofi: ['before-recipes', 640, 1000, 'Before: the home screen with Popular communities and Recommended for You, and no recipes.'],
        hifi: ['after-recipes', 1280, 2000, 'After: the home screen with a My Recipes row above Popular communities.'] },
    ],
  },

  final: {
    layout: 'tabs',
    label: 'Final designs',
    head: 'A clearer path to connection.',
    body: 'In testing, the final prototype showed <b>easier navigation</b>, features that were easier to find and a more cohesive flow.',
    screens: [
      { name: 'Communities', head: 'A question a day.', body: 'Each community has a Question of the Day, featured recipes and its favorites.',
        img: 'screens-communities', imgW: 2400, imgH: 1500, alt: 'Three community screens: the Asian community home with the Question of the Day, its answers, and the community’s favorites.' },
      { name: 'Chat & groups', head: 'Small groups, easy to find.', body: 'Your biweekly group sits on top, with friends and groups a tap apart.',
        img: 'screens-chat', imgW: 2400, imgH: 1500, alt: 'The mini-group chat (“Hey guys! Want to go shop at Whole Foods this week?”), the friends list and the community groups.' },
      { name: 'Recipes', head: 'Cook it, then share it.', body: 'Ingredients and steps, with a share sheet for DMs and other apps.',
        img: 'screens-recipes', imgW: 2400, imgH: 1500, alt: 'A chicken noodle soup recipe on its Ingredients and Instructions tabs, and the share overlay.' },
      { name: 'Create', head: 'Start a community or a recipe.', body: 'One Create screen for both, plus filters by type, time and servings.',
        img: 'screens-create', imgW: 2400, imgH: 1500, alt: 'Creating a Korean community, creating a tteokbokki recipe, and the recipe filters.' },
      { name: 'Profile', head: 'Badges for showing up.', body: 'Badges reward first chats, joining a community and answering prompts.',
        img: 'screens-profile', imgW: 2400, imgH: 1500, alt: 'A profile with badges and recipes, the badges screen, and a pinned recipe with saved recipes.' },
    ],
  },

  // reflection, from the deck's "What we would do differently"
  note: {
    label: 'Reflection',
    head: 'What we’d do differently.',
    cards: [
      ['Test ideas earlier.', 'Before refining screens users might not want.'],
      ['Stay on the social side.', 'Features that drifted from the purpose were cut.'],
      ['Build communities first.', 'They’re the core, and waiting caused last-minute fixes.'],
    ],
    img: 'community-preview', w: 397, h: 805,
    alt: 'The Asian community preview: 1.2K members, a Join button, the description and the Question of the Day.',
    caption: 'The community preview, added after testing.',
  },

  demo: {
    label: 'Walkthrough',
    head: 'See it in motion.',
    body: 'A run through the Figma prototype.',
    phone: true,
    video: 'walkthrough.mp4', poster: 'walkthrough-poster-1200.webp', w: 600, h: 1236,
    alt: 'A screen recording of the Amealgo prototype: signing in, onboarding, communities, chat, recipes and filters.',
    caption: 'The Figma prototype.',
  },
};
