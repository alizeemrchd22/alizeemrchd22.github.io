// =============================================================
//  MES APPLIS : tout le texte des pages /projects/rvn et /projects/handover.
//  Chaque fait vient du code ou des documents de ~/rvn et ~/handover, relus le
//  25 décembre 2026. Avant de changer un chiffre, le vérifier là-bas.
//  À ne pas écrire : « plus précis que Garmin », « validé par un DJ ».
// =============================================================

export interface Tour {
  title: string;
  sub: string;
  items: { title: string; text: string; phones?: boolean; shots: { src: string; alt: string }[] }[];
}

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
  meta: "RVN, my training app for runners and triathletes: the real screens, how the data travels, and how I test its race predictions.",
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
  // Captures du 25 décembre 2026 : version en production (5494e79), base locale jetable, athlète fictive.
  // Ne jamais les refaire depuis le compte d'Alizée : ce sont des données de santé.
  tour: {
    title: "Inside the app",
    sub: "Real screens, filled with a made-up athlete. Select one to see it full size.",
    items: [
      { title: "The whole week on one page", text: "Sessions done and planned, sleep, steps, volume by sport and training load. The call for today sits right next to them.",
        shots: [{ src: "rvn-home.webp", alt: "RVN’s home page: the week, the volume by sport, the training load and today’s call" }] },
      { title: "A check-in, then the call", text: "You say how you feel in a few taps, and everything is optional. RVN answers with one session and the signals behind it.", phones: true,
        shots: [{ src: "rvn-checkin.webp", alt: "The check-in on a phone: how I feel today" }, { src: "rvn-today-phone.webp", alt: "Today’s call on a phone, with its reasons" }] },
      { title: "The cycle, without false precision", text: "Phase, next period and fertile window. Forecast days are paler than the days you logged, and a gauge shows how precise the estimate is.",
        shots: [{ src: "rvn-cycle.webp", alt: "The cycle page: a ring of days, the current phase and the precision of the estimate" }] },
      { title: "Training and life on one calendar", text: "Sessions, races, life constraints and cycle share the same month. Each layer can be switched off.",
        shots: [{ src: "rvn-calendar.webp", alt: "The calendar: sessions, races, life constraints and cycle in one month" }] },
      { title: "A load you can follow", text: "The last 7 days against the last 28, day by day, so a sudden jump in training is easy to see.",
        shots: [{ src: "rvn-load.webp", alt: "The load page: acute and chronic load over 90 days, and their ratio" }] },
    ],
  } as Tour,
  pipeline: {
    title: "From a watch file to a decision",
    sub: "Data only moves one way. Each layer can be rebuilt from the one before it, so a bug in a formula never damages what the watch recorded.",
    steps: [
      { name: "Sources", tech: ["Garmin", "Apple Watch", "Strava archive", "Check-in"], text: "Sessions, sleep, heart rate variability and steps come from the watch. Pain, mood, workload and cycle come from a short morning check-in, because no watch can see them." },
      { name: "Raw", tech: ["SHA-256", "File registry"], text: "Every file is kept as it arrived, under its own fingerprint. Importing it twice changes nothing." },
      { name: "App", tech: ["PostgreSQL", "Prisma", "Zod"], text: "One session, several sources. The same run from Garmin and Strava is recognised by the watch’s own file ID and counted once." },
      { name: "Analytics", tech: ["SQL views"], text: "One row per day and per athlete, holding only what was known that morning. This is the table my models learn from." },
      { name: "Engine", tech: ["TypeScript"], text: "Load, then plan, then the daily call. Every answer is saved with its inputs and the version of the rules, so I can replay it." },
      { name: "Screens", tech: ["Next.js", "React", "Recharts"], text: "A web app you can install on a phone, with its own mobile layout, in English and French." },
    ],
  },
  prediction: {
    title: "I test my model against my own races",
    text: [
      "RVN also predicts running races, with only what was known the day before. My watch assumes a flat course. Once I correct it for climbing, it does just as well as my model.",
      "It is nine races and one runner: a start, not proof.",
    ],
    chart: "Average error on the same nine races",
    bars: [
      { label: "My watch, corrected for climbing", value: 7.9 },
      { label: "RVN", value: 8.7, main: true },
      { label: "My watch, as it comes", value: 26.8 },
    ],
    link: { label: "How the model works", href: "https://rvn-website.vercel.app/race" },
  },
  takeaway: {
    lead: "The hard part was deciding what the app is allowed to say.",
    text: [
      "A review of 78 studies found that the phase of the menstrual cycle has a trivial effect on performance, on average. So RVN gives no training rule by phase. It shows each woman her own numbers, with their uncertainty.",
      "Next comes a pilot with more women, and an agreement with Garmin before any public launch.",
    ],
  },
};

// =============================================================
//  HANDOVER
// =============================================================
export const handover = {
  meta: "Handover, my app to learn DJing without decks: watch and hear a real lesson, then see the training, gig and production screens.",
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
    text: ["Handover plays the same transition in a loop and lights up the right control on the right beat. Then you do it yourself."],
  },
  // Filmé dans l'appli le 25 décembre 2026, avec le son de l'appli. Morceaux fabriqués par Handover.
  lesson: {
    title: "This is a lesson",
    sub: "The bass moves from one track to the other. The app tells you what to do, and when.",
    button: "Play with sound",
    video: "/assets/projects/handover-lesson.mp4",
    poster: "/assets/projects/handover-lesson.webp",
    alt: "Recording of a Handover lesson: two waveforms scroll, the next move is announced and the deck’s volume and bass controls move by themselves",
  },
  screens: {
    title: "And the rest of the app",
    items: [
      { name: "Training", text: "Pick a move and repeat it until it sticks.", image: "/assets/projects/handover-training.webp", alt: "Training page: illustrated cards for cuts, fades, the bass swap, EQs, filters, echo, loops and drops" },
      { name: "My gigs", text: "Put your tracks in order. The app suggests how to go from one to the next.", image: "/assets/projects/handover-gig.webp", alt: "A 15-minute example set, with a suggested transition between each track and an energy curve" },
      { name: "Production", text: "Build your own track in the browser, then mix it.", image: "/assets/projects/handover-prod.webp", alt: "Track editor: a 16-step grid with kick, clap, hats, bass, chords and melody" },
    ],
  },
  takeaway: {
    lead: "I am the beginner this app is for. That turned out to be useful.",
    text: [
      "Every time I got lost, I changed the lesson. I designed it and built it with Next.js, TypeScript and the browser’s own Web Audio. Your music never leaves your device.",
      "Next, a DJ has to validate the transitions before I open the app.",
    ],
  },
};
