// =============================================================
//  MES APPLIS : tout le texte des pages /projects/rvn et /projects/handover.
//  Chaque fait vient du code ou des documents de ~/rvn et ~/handover, relus le
//  25 décembre 2026. Avant de changer un chiffre, le vérifier là-bas.
//  À ne pas écrire : « plus précis que Garmin », « validé par un DJ ».
// =============================================================

export interface Choice { need: string; choice: string; instead: string; why: string }
export interface Problem { title: string; problem: string; answer: string }
export interface Integration { name: string; text: string; status: "live" | "built" | "next" }

export const STATUS: Record<Integration["status"], string> = {
  live: "Live",
  built: "Built, not released",
  next: "Next",
};

// --- Cartes « My latest developments » (accueil et /portfolio) ---
export const apps = [
  {
    id: "rvn",
    name: "RVN",
    href: "/projects/rvn",
    card: "/assets/portfolio-rvn.webp",
    alt: "RVN, my training app: the website, the cycle page and the daily session on a phone",
    line: "A training plan that adapts to your day.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Garmin data"],
  },
  {
    id: "handover",
    name: "Handover",
    href: "/projects/handover",
    card: "/assets/portfolio-handover.webp",
    alt: "Handover, my app to learn DJing: the website, a playable lesson and the mix on a phone",
    line: "Learn to DJ, even without decks.",
    stack: ["Next.js", "TypeScript", "Web Audio", "Web MIDI", "Drizzle"],
  },
];

// =============================================================
//  RVN
// =============================================================
export const rvn = {
  meta: "RVN, my training app for runners and triathletes: architecture, technical choices, integrations, hosting and what I learned.",
  eyebrow: "My own app · Full-stack and data · Since September 2026",
  title: "A training plan that adapts to your day.",
  sub: "RVN reads your training, your nights and how you feel, then keeps, moves or swaps the session you had planned. It always tells you why.",
  ctas: [
    { label: "Try the demo", href: "https://rvn-website.vercel.app/today" },
    { label: "Visit the website", href: "https://rvn-website.vercel.app/" },
  ],
  facts: [
    ["3", "sports in one plan"],
    ["1,200+", "automated tests"],
    ["27", "written decisions"],
    ["2", "languages"],
  ],
  brief: {
    lead: "I’m a triathlete. My plan knew about my sessions, and nothing about the other 22 hours of my day.",
    text: [
      "A short night, a deadline or a sore shin changes what you should do today. My watch measured a lot of it, my calendar knew the rest, and the plan ignored both.",
      "So I built the app I wanted: product, design, data model, training engine and deployment. It runs in production, by invitation for now, and I train with it.",
    ],
  },
  morning: {
    title: "Same plan, different morning",
    sub: "Tuesday’s plan never changes: run, 50 minutes, zone 4. Pick how the athlete wakes up and see what the engine does with it.",
    note: "Answers computed by the RVN engine, for a made-up athlete.",
    planned: "Run, 50 min, zone 4",
    // Sorties réelles du moteur (rvn-website/src/data/site.json, règle adapt@5)
    options: [
      { label: "Good morning", signals: [], verdict: "Go", session: "Run, 50 min, zone 4", when: "Today", why: "All signals in range: go as planned." },
      { label: "Stressful week", signals: ["Tiredness 4 of 5", "Heavy workload"], verdict: "Moved", session: "Run, 50 min, zone 4", when: "Wednesday", why: "Key session moved to Wednesday: recover first." },
      { label: "Sore shin", signals: ["Pain: shin"], verdict: "Swapped", session: "Swim, 50 min, zone 4", when: "Today", why: "Keep the cardio, spare the shin: swim instead at the same effort." },
      { label: "Shin still sore, day 2", signals: ["Pain: shin, second day"], verdict: "Protected", session: "Swim, 50 min, zone 2", when: "Today", why: "Protect the shin: swim instead, easy effort only." },
    ],
  },
  pipeline: {
    title: "From a watch file to a decision",
    sub: "Data only moves one way. Each layer can be rebuilt from the one before it, so a bug in a formula never damages what the watch recorded.",
    steps: [
      { name: "Sources", tech: "Garmin, Apple Watch, Strava archive, check-in", text: "Sessions, sleep, heart rate variability and steps come from the watch. Pain, mood, workload and cycle come from a short morning check-in, because no watch can see them." },
      { name: "Raw", tech: "SHA-256, file registry", text: "Every file is kept as it arrived, under its own fingerprint. Importing it twice changes nothing." },
      { name: "App", tech: "PostgreSQL, Prisma, Zod", text: "One session, several sources. The same run from Garmin and Strava is recognised by the watch’s own file ID and counted once." },
      { name: "Analytics", tech: "SQL views", text: "One row per day and per athlete, holding only what was known that morning. This is the table my models learn from." },
      { name: "Engine", tech: "Pure TypeScript, versioned rules", text: "Load, then plan, then the daily call. Every answer is saved with its inputs and the version of the rules, so I can replay it." },
      { name: "Screens", tech: "Next.js, React, Recharts", text: "A web app you can install on a phone, with its own mobile layout, in English and French." },
    ],
  },
  choices: {
    title: "What I chose, and what I turned down",
    sub: "I had one rule from day one: the project must cost nothing to run. It made most of these choices more interesting.",
    rows: [
      { need: "Decisions", choice: "Rules you can read", instead: "A language model writing the plan", why: "A model can write “45 min at 75%” without any calculation behind it. With rules, the same morning always gives the same answer, and I can test it." },
      { need: "Database", choice: "PostgreSQL on Neon", instead: "Supabase", why: "Supabase’s free plan pauses a project after a week without activity. Neon wakes up by itself, and its branches let me try a migration on a copy first." },
      { need: "Analytics", choice: "Three layers in one Postgres", instead: "A separate warehouse", why: "BigQuery or Snowflake would be a second system to feed, secure and pay for, for a few thousand rows." },
      { need: "Mobile", choice: "An installable web app", instead: "A native iOS app", why: "One codebase and no yearly developer fee. No health data is cached on the phone." },
      { need: "Apple Watch", choice: "A free iPhone Shortcut", instead: "A paid export app", why: "Apple has no web API for health data, so the iPhone has to send it. The Shortcuts app does it for free." },
      { need: "Hosting", choice: "Vercel and Neon, in Sydney", instead: "The default US region", why: "The app sits next to its database, and both sit next to me." },
    ] as Choice[],
  },
  problems: {
    title: "Four problems that shaped the code",
    items: [
      { title: "The same run, twice", problem: "My watch also sends its sessions to Strava. Import both and every kilometre counts double.", answer: "Two recordings merge by themselves only when the watch’s file ID matches exactly. Anything less certain waits for a human." },
      { title: "6 am in Sydney is yesterday", problem: "In UTC, an early run in Sydney belongs to the day before. Every daily total would be wrong.", answer: "Each session stores its instant in UTC and its local date, side by side." },
      { title: "A model that sees the future", problem: "Some values, like Garmin’s resting heart rate, are only final in the evening. Used as a morning signal, they make a model look better than it is.", answer: "Morning and evening values live in separate columns. A test changes tomorrow’s data and checks that this morning does not move." },
      { title: "A deploy ahead of its database", problem: "If the new code goes live before the migration, the app breaks.", answer: "The fix is built, but not in production yet. Migrations run only after the tests pass, and the build waits for them. If they fail, the old version stays online." },
    ] as Problem[],
  },
  prediction: {
    title: "I test my model against my own races",
    text: [
      "RVN also predicts running races. It measures your critical speed, learns how you climb, then runs the course piece by piece.",
      "Each race is predicted with only what was known the day before. My watch assumes a flat course, which explains most of its error. Once I correct it for climbing, it does just as well as my model.",
      "It is nine races and one runner. That is a start, not proof, and the website says so.",
    ],
    chart: "Average error on the same nine races",
    bars: [
      { label: "My watch, corrected for climbing", value: 7.9 },
      { label: "RVN", value: 8.7, main: true },
      { label: "My watch, as it comes", value: 26.8 },
    ],
    link: { label: "How the model works", href: "https://rvn-website.vercel.app/race" },
  },
  integrations: {
    title: "What it connects to",
    items: [
      { name: "Garmin Connect", text: "Personal API, with the key encrypted in AES-256-GCM", status: "live" },
      { name: "Apple Health", text: "Sleep, heart rate variability and steps, sent by an iPhone Shortcut", status: "live" },
      { name: "Strava archive", text: "Past years, read from FIT and GPX files", status: "live" },
      { name: "GitHub Actions", text: "Types, tests, build, security audit and migrations on every push", status: "live" },
      { name: "Claude, through MCP", text: "Ask questions about your training. Read-only, and it quotes the engine’s numbers", status: "built" },
      { name: "Photo of the fridge", text: "An image model names the food, RVN’s own rules pick the meals", status: "built" },
    ] as Integration[],
  },
  takeaway: {
    lead: "The hard part was deciding what the app is allowed to say.",
    text: [
      "A review of 78 studies found that the phase of the menstrual cycle has a trivial effect on performance, on average. So RVN gives no training rule by phase. It shows each woman her own numbers, with their uncertainty.",
      "I tested a heat factor too. It made predictions worse, so it stayed out. Next comes a pilot with more women, and an agreement with Garmin before any public launch, because its personal API is meant for your own data.",
    ],
  },
};

// =============================================================
//  HANDOVER
// =============================================================
export const handover = {
  meta: "Handover, my app to learn DJing without decks: one score that drives the sound and the picture, in-browser audio, technical choices and limits.",
  eyebrow: "My own app · Web audio · December 2026",
  title: "Learn to DJ, even without decks.",
  sub: "See the move, hear it, then make it yourself on a deck drawn on screen. The website is online with a lesson you can play. The full app is not open yet.",
  ctas: [
    { label: "Play a lesson", href: "https://handover-opal-theta.vercel.app/en#lecon" },
    { label: "Visit the website", href: "https://handover-opal-theta.vercel.app/en" },
  ],
  facts: [
    ["66", "lessons"],
    ["92", "transitions to practise"],
    ["3", "real DJ setups"],
    ["3", "languages"],
  ],
  brief: {
    lead: "I wanted to learn to mix. I had no decks, and videos kept losing me.",
    text: [
      "A video shows a transition once, on the teacher’s gear and with the teacher’s tracks. You have to guess when to act, then find the same button on your own setup.",
      "Handover plays the same transition in a loop and lights up the right control on the right beat. Then you do it yourself, and it shows which moves came early or late.",
    ],
    image: "/assets/projects/handover-art.webp",
    imageAlt: "Handover’s illustration for the bass swap: a mixer seen from an angle in sunset colours",
  },
  score: {
    title: "One score plays everything",
    sub: "A transition is a short list of moves, written in beats. The sound, the waveforms and the decks all read that same list. Press play, or drag the line.",
    note: "The bass swap, as it is written in the app: five moves over 32 beats. Silent here, with sound on the Handover website.",
  },
  where: {
    title: "Your music never leaves your device",
    sub: "Your tracks are decoded, analysed and played in the browser. The server only keeps what fits in a few lines of text.",
    browser: {
      name: "In your browser",
      items: [
        ["Audio engine", "Web Audio, planned ahead on the audio clock"],
        ["Tempo and beats", "Worked out in a Web Worker, so the page never freezes"],
        ["Your tracks", "Kept in IndexedDB, on your device"],
        ["Your controller", "Read over USB with Web MIDI"],
      ],
    },
    server: {
      name: "On the server",
      items: [
        ["Your account", "Better Auth, email and password"],
        ["Your progress", "Lessons done, favourite setup"],
        ["Your gigs", "Titles, tempos and notes. Never audio"],
      ],
    },
    why: "It keeps hosting cheap, and it means I never store music I have no rights to.",
  },
  choices: {
    title: "What I chose, and what I turned down",
    sub: "Audio on the web comes with licences, contracts and browser gaps. Most of these choices start there.",
    rows: [
      { need: "Sound", choice: "The browser’s own Web Audio", instead: "An audio library", why: "No licence, no cost, and full control over the exact moment each sound starts." },
      { need: "Tempo detection", choice: "A custom algorithm", instead: "The well-known tools", why: "Their licences would have restricted what I could do with the app." },
      { need: "Slowing down", choice: "Time-stretching that restarts on each beat", instead: "Simply playing it slower", why: "At half speed the pitch stays the same and the kick stays sharp, so you can still hear what to copy." },
      { need: "A new DJ setup", choice: "A new data file", instead: "A new screen", why: "The engine does not know which deck it is on. That is how the same lesson plays on three setups." },
      { need: "Spotify", choice: "Read playlists only", instead: "Mixing from Spotify", why: "Its terms forbid mixing and analysing its tracks. So the app reads the titles and never asks for the sound." },
      { need: "Local database", choice: "PGlite, a Postgres in one folder", instead: "Docker", why: "Nothing to install, and the same schema will run on a hosted Postgres when the app opens." },
    ] as Choice[],
  },
  problems: {
    title: "Where the browser pushed back",
    items: [
      { title: "Sound and picture drift apart", problem: "Animations skip frames when a page is busy. A beat cannot.", answer: "The audio clock is the only clock. The sound is scheduled ahead, and the animation reads that clock without ever driving it." },
      { title: "Chrome cannot open AIFF", problem: "Many DJs keep their music in that format.", answer: "Handover has its own small reader, which turns the file into sound straight from its bytes." },
      { title: "Two tracks fill a phone’s memory", problem: "Two full tracks take about 300 MB once decoded, far too much for an iPhone.", answer: "Files are decoded one after the other, and anything longer than 20 minutes is refused before it can crash the page." },
      { title: "Safari has no MIDI", problem: "A real controller cannot talk to the page there.", answer: "The on-screen deck does the same job everywhere, and the app says plainly that a controller needs Chrome." },
    ] as Problem[],
  },
  integrations: {
    title: "What it connects to",
    items: [
      { name: "rekordbox", text: "Titles, tempos and cue points, from an XML export", status: "built" },
      { name: "Audius", text: "Free tracks from artists, playable on the decks without an account", status: "built" },
      { name: "USB controllers", text: "Web MIDI. Tested with a simulated device, not yet with a real one", status: "built" },
      { name: "Playlists", text: "Files from Apple Music, Shazam, Traktor and VirtualDJ", status: "built" },
      { name: "Vercel", text: "Hosts the website, in English, French and Spanish", status: "live" },
      { name: "Hosted Postgres", text: "Accounts and progress, for the day the app opens", status: "next" },
    ] as Integration[],
  },
  takeaway: {
    lead: "I am the beginner this app is for. That turned out to be useful.",
    text: [
      "Every time I got lost, I changed the lesson: one idea at a time, the deck always whole on screen, a single play button. More than 1,700 automated tests check the timing, the lessons and the translations.",
      "They cannot check taste. No DJ has validated the transitions yet, and that comes before I open the app. After that: a real controller, and people who have never touched a deck.",
    ],
  },
};
