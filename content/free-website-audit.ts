/**
 * /free-website-audit and its two follow-on steps, /free-website-audit/details
 * and /free-website-audit/thank-you (build brief, 28 Dec 2026). All copy lives
 * here; nothing marketing-facing is hardcoded in JSX.
 *
 * TOKENS. Strings may carry `{site}` and `{verb}`. `{site}` becomes the domain
 * the visitor typed once it is a valid address, and "your website" until then.
 * `{verb}` comes from the chosen goal ("get in touch", "book with you", ...).
 * components/sections/free-audit/Filled.tsx does the replacing.
 *
 * Every audit is done by hand, so nothing here shows a score, a scan, a
 * progress bar or a result.
 */

export type AuditGoal = "enquiries" | "bookings" | "sales" | "found";

export type AuditSource = "instagram" | "youtube";

/** Shown wherever `{site}` appears until a valid address is typed. */
export const SITE_FALLBACK = "your website";

/** Shown on step 2 and 3 when no address came through. */
export const SITE_PLACEHOLDER = "yourwebsite.com";

export const auditMeta = {
  title: "Free Website Audit: SEO, Speed & Conversion | Zenith Digital",
  description:
    "A free SEO, speed and conversion audit of your website, reviewed by experts. You get a short video, three fixes in order, and whether you need a new site.",
};

export const AUDIT_PATHS = {
  landing: "/free-website-audit",
  details: "/free-website-audit/details",
  thanks: "/free-website-audit/thank-you",
} as const;

/** One row of the "We'll try to ..." path card. */
export type PathStep = { text: string; question: string };

/**
 * The four goals. Order is the order of the buttons. `found` is labelled
 * "Visitors": it's the goal of people who want more traffic from Google.
 */
export const auditGoals: Record<
  AuditGoal,
  { label: string; verb: string; note: string; path: PathStep[] }
> = {
  enquiries: {
    label: "Enquiries",
    verb: "get in touch",
    note: "What do you want me to do next?",
    path: [
      { text: "Lands on {site}", question: "Right place?" },
      { text: "Finds the right page", question: "Easy to find?" },
      { text: "Looks for proof", question: "Any reviews?" },
      { text: "Gets in touch", question: "How many taps?" },
    ],
  },
  bookings: {
    label: "Bookings",
    verb: "book with you",
    note: "Can I book from here, right now?",
    path: [
      { text: "Lands on {site}", question: "Right place?" },
      { text: "Checks prices", question: "Are they there?" },
      { text: "Reads about you", question: "Any reviews?" },
      { text: "Books", question: "How many taps?" },
    ],
  },
  sales: {
    label: "Sales",
    verb: "buy from you",
    note: "Where do I start shopping?",
    path: [
      { text: "Lands on {site}", question: "Right place?" },
      { text: "Finds a product", question: "Easy to find?" },
      { text: "Checks delivery", question: "Any surprises?" },
      { text: "Pays", question: "How many taps?" },
    ],
  },
  found: {
    label: "Visitors",
    verb: "find you on Google",
    note: "Would Google know what this page is about?",
    path: [
      { text: "Searches on Google", question: "Do you show up?" },
      { text: "Reads your result", question: "Worth a click?" },
      { text: "Lands on {site}", question: "Right place?" },
      { text: "Stays and reads", question: "Or goes back?" },
    ],
  },
};

export const GOAL_ORDER: AuditGoal[] = ["enquiries", "bookings", "sales", "found"];
/** The goal the landing page's cards open on. Not a choice until it's clicked. */
export const DEFAULT_GOAL: AuditGoal = "enquiries";
/** The thank-you page's `{verb}` when no goal was chosen. */
export const NO_GOAL_VERB = "get in touch";

/** Pavle's pictures for this flow: the same photo as content/founder.ts, in this flow's own crops. */
export const auditPeople = {
  face: "/free-audit/pavle-face.webp",
  faceAlt: "Pavle Maodus",
  portrait: "/free-audit/pavle-portrait.webp",
};

// 1. Hero
export const auditHero = {
  // Owner, 28 Dec 2026. Two rows from tablet up, three on phones.
  heading: "Free SEO, performance & conversion audit for your website, reviewed by experts",
  subhead:
    "We'll go through your site like a customer would and send you a short video: what's putting people off, the three fixes to make first, and whether you need a new site at all.",
  checks: ["Completely free", "No sales call obligation", "Certified experts", "Done in 48hrs"],
  /** Drifting cloud over the mountain. The poster is its first frame. */
  peak: {
    poster: "/free-audit/audit-peak-poster.webp",
    video: "/free-audit/audit-peak.mp4",
  },
  proof: {
    label: "97+ websites analyzed",
    avatars: [
      "/avatars/ivan-belobrajdic.jpg",
      "/avatars/flynn-blackie.jpg",
      "/avatars/gemma-sole.jpg",
    ],
  },
};

/**
 * The example audit in the hero: every state, its copy and how long it stays,
 * in one place. Reorder, retime or rewrite here; components/sections/
 * free-audit/demo holds the rest: Markup.tsx for how a problem is singled
 * out, Score.tsx for the score, movement.ts for where things go,
 * demo.module.css for how they move.
 *
 * A made-up website, labelled as an example by its name and on its score. The
 * visitor's own domain never appears here: it would look as if we'd already
 * checked it.
 */
export type DemoTarget = "headline" | "menu" | "reviews";

/** The lines of the example score, top to bottom. */
export type DemoMetric = "conversions" | "visits" | "trust";

export type DemoState = {
  kind: "problem" | "fix" | "verdict";
  /** The part of the drawn website this state is about. */
  target?: DemoTarget;
  /** Index into `steps`. */
  step: number;
  /** How long it stays while playing, in ms. */
  ms: number;
  /**
   * The example score, each line out of 100. Every fix mostly lifts one of
   * them: messaging lifts visits, the CTA conversions, the reviews trust.
   */
  score: Record<DemoMetric, number>;
  label: string;
  title: string;
  text: string;
};

export const auditDemo = {
  name: "Example audit of a made-up website",
  cursor: "Pavle",
  /** The tabs: the only way through the demo. `short` is for phones. */
  steps: [
    { label: "Fix your messaging", short: "Messaging" },
    { label: "Add a clear CTA", short: "CTA" },
    { label: "Add trust", short: "Trust" },
    { label: "The verdict", short: "Verdict" },
  ],
  states: [
    {
      kind: "problem",
      target: "headline",
      step: 0,
      ms: 4400,
      score: { conversions: 32, visits: 38, trust: 35 },
      label: "The problem",
      title: "It never says what you do",
      text: "We read this twice and still didn't know what's on offer. Most people won't read it twice.",
    },
    {
      kind: "fix",
      target: "headline",
      step: 0,
      ms: 2800,
      score: { conversions: 44, visits: 81, trust: 48 },
      label: "The fix",
      title: "Now a stranger gets it",
      text: "One sentence changed. It says what you do, who it's for and how it's priced.",
    },
    {
      kind: "problem",
      target: "menu",
      step: 1,
      ms: 4400,
      score: { conversions: 44, visits: 81, trust: 48 },
      label: "The problem",
      title: "The way to book is hidden",
      text: "Contact is the last link in the menu. Someone ready to book has to go looking for it.",
    },
    {
      kind: "fix",
      target: "menu",
      step: 1,
      ms: 2800,
      score: { conversions: 85, visits: 81, trust: 55 },
      label: "The fix",
      title: "One clear button, in both places",
      text: "Same button in the menu and under the headline. Nobody has to hunt.",
    },
    {
      kind: "problem",
      target: "reviews",
      step: 2,
      ms: 4400,
      score: { conversions: 85, visits: 81, trust: 55 },
      label: "The problem",
      title: "Your reviews are in the footer",
      text: "They're good, and hardly anyone scrolls down that far to see them.",
    },
    {
      kind: "fix",
      target: "reviews",
      step: 2,
      ms: 2800,
      score: { conversions: 92, visits: 81, trust: 94 },
      label: "The fix",
      title: "Moved next to the button",
      text: "The reviews now sit right where people decide.",
    },
    {
      kind: "verdict",
      step: 3,
      ms: 6000,
      score: { conversions: 92, visits: 81, trust: 94 },
      label: "The verdict",
      title: "You need a new website",
      text: "The messaging, layout and proof all have to change, so a rebuild beats patching. If yours only needs a few fixes, we'll say that instead.",
    },
  ] as DemoState[],
  /** Made-up numbers for a made-up site: real audits are done by hand and don't come with a score. */
  score: {
    label: "Score",
    scale: "Out of 100",
    outOf: 100,
    lines: [
      { key: "conversions", label: "Conversions" },
      { key: "visits", label: "Visits" },
      { key: "trust", label: "Trust" },
    ] as { key: DemoMetric; label: string }[],
  },
  controls: { play: "Play the example", pause: "Pause the example" },
  /**
   * The made-up website: "Example & Co", a small accounting firm any business
   * owner recognises at a glance. A real page with a header, a photo, its
   * services and a footer. The headline, the menu and the reviews each have a
   * before and an after; the services are filler that makes it pass for a
   * real site.
   */
  site: {
    name: ["Example", "&", "Co"],
    photo: "/free-audit/example-office.webp",
    menu: { before: ["Home", "Services", "Blog", "News", "About", "Contact"], after: ["Services", "About"] },
    menuButton: "Book a call",
    headline: { before: ["Welcome to", "our website"], after: ["Bookkeeping and tax", "for small businesses"] },
    line: { before: "Passion. Quality. Excellence.", after: "One fixed monthly price. A real person answers." },
    button: { before: "Learn more", after: "Book a free call" },
    servicesHeading: "Our services",
    services: ["Bookkeeping", "Tax returns", "Payroll"],
    /** Only on the homepage, where the audit also covers AI search. In the order of `services`. */
    prices: { before: "Contact us", after: ["From £95 a month", "£180 each", "£4 a payslip"] },
    footer: ["© 2019 Example & Co", "Privacy"],
    reviews: "Rated by our clients",
  },
};

/** The one-field website form, in the hero and again in the closing section. */
export const siteField = {
  label: "Your website address",
  placeholder: SITE_PLACEHOLDER,
  submit: "Get my free audit",
  errors: {
    invalid: "That doesn't look like a web address. Try yourwebsite.com",
    email: "That's an email address. We need your website first.",
    social: "That's a social profile. We need your website, like yourwebsite.com",
  },
};

// 2. What we'll be looking for (goal buttons, four cards)
export const lookingFor = {
  // The space after "looking" is a no-break one, so it never splits from "for".
  heading: "What we'll be looking\u00a0for on {site}",
  goalsLabel: "You want more",
  // The four photos were generated for these cards (Higgsfield, 28 Dec 2026)
  // and cooled to match the hero's mountain. No real place, no people.
  strangers: {
    image: "/free-audit/cards/peak.webp",
    url: "{site}",
    // The second question is the goal's `note`.
    question: "Would I know what you do in five seconds?",
    title: "We'll meet you as strangers",
    body: "We open {site} like someone who has never heard of you, and tell you the exact moment we'd have left.",
  },
  path: {
    image: "/free-audit/cards/ridgeline.webp",
    // The rows are the goal's `path`.
    title: "We'll try to {verb}",
    body: "On a phone, the way most of your visitors would. Every extra tap, dead end and unclear button goes in the video.",
  },
  ai: {
    image: "/free-audit/cards/ranges.webp",
    // Made up, about the same made-up firm as the hero's example. Never put
    // the visitor's own address here: it would read as a result for their site.
    exampleLabel: "Example of a question and an AI answer:",
    question: "Is Example & Co any good?",
    answer: "They do bookkeeping and tax for small businesses. I can't tell where they're based or what they charge.",
    title: "We'll ask Google and AI about you",
    body: "Can they tell what you do, where you do it, and why someone should pick you?",
  },
  speed: {
    image: "/free-audit/cards/spindrift.webp",
    label: "Loading on a phone",
    // Longest first; the first is the one we'd point at. Widths are percent of
    // the panel, not a measurement of any site, so no numbers are shown.
    bars: [
      { label: "Images", width: 100 },
      { label: "Scripts", width: 72 },
      { label: "Fonts", width: 50 },
      { label: "Text", width: 34 },
    ],
    title: "We'll time it on a phone",
    body: "If it's slow, we'll tell you what's causing it and whether it's worth fixing.",
  },
};

/**
 * 3. The same ground in plain words, for search engines and AI assistants as
 * much as for people who skim past pictures.
 */
export const auditCovers = {
  heading: "What does a free website audit cover?",
  // Generated (Higgsfield, 28 Dec 2026). No real place, no people.
  // The \\u2060 below keeps "first-time" on one line.
  image: "/free-audit/north-summit.webp",
  // On the photo: two real checks for each subject, ticked off in turn. It's
  // what we go through, not a result, so it never sits beside the visitor's
  // own address. Keep each one short enough for one line on a phone.
  checklist: "Audit checklist",
  items: [
    {
      icon: "enquiries",
      title: "Enquiries",
      text: "Unclear buttons, missing proof, and anything that gets in the way of contacting you.",
      checks: ["One clear button on every page", "Contact form works on a phone"],
    },
    {
      icon: "search",
      title: "Search and AI",
      text: "Page titles, structure, and whether Google and ChatGPT can tell what you do.",
      checks: ["Heading structure is correct", "Every page has its own title"],
    },
    {
      icon: "speed",
      title: "Speed",
      text: "What's slow on a phone, what's causing it, and which fixes are worth doing.",
      // 800ms is Google's "good" mark for the first response, not for a finished page
      checks: ["Starts loading in under 800ms", "Images are sized for phones"],
    },
    {
      icon: "trust",
      title: "Design and trust",
      text: "Whether you look credible in the first few seconds.",
      checks: ["Reviews sit next to the button", "Looks right on every screen"],
    },
    {
      icon: "copy",
      title: "Copy",
      text: "What your headlines tell a first-\u2060time visitor, and where they lose them.",
      checks: ["Headline says what you do", "Buttons say what happens next"],
    },
  ],
} as const;

// 4. Who it's for
export const auditFor = {
  heading: "Who this helps most",
  cells: [
    {
      icon: "inbox",
      title: "People visit, but hardly anyone gets in touch",
      text: "You've changed a few things yourself and nothing moved. We'll show you where people give up.",
    },
    {
      icon: "redesign",
      title: "You're planning a redesign",
      text: "Find out what needs fixing before you pay for anything. It may be less than you think.",
    },
    {
      icon: "agency",
      title: "You run an agency",
      text: "You want a second opinion on a client's site, or a stronger case for your pitch.",
      link: { label: "See partnerships", href: "/partnerships" },
    },
  ],
  notFor: {
    text: "Not the right fit: sites that aren't live yet.",
    link: { label: "Book a call instead.", href: "/book-a-call" },
  },
};

// 5. The website field again, in the shared CTA banner (owner, 28 Dec 2026).
// The three Wix badges come from the homepage's hero.
export const auditCta = {
  heading: ["Find out what to fix\u00a0first"],
  paragraph: "A short video with your top three fixes.",
  checks: auditHero.checks,
  scene: "range" as const,
};

// 6. Before and after: real projects, never presented as audits. The list of
// projects is `transformationPlacements.freeAudit` in content/transformations.ts.
export const auditTransformation = {
  heading: "Before and after",
  support: "Real client projects. Drag to compare.",
};

export const auditQuote = { id: "jim-steele", label: "Website client" };

// 7. Audit performed by (owner, 28 Dec 2026)
export const auditBy = {
  // Our own mark, white, lifted from app/icon.png.
  mark: "/free-audit/zenith-mark.webp",
  markSize: { width: 186, height: 176 },
  heading: "Audit performed by Zenith\u00a0Digital",
  body: "We're a web design and development studio. We go through your site the way we'd go through a client's, and Pavle checks every audit himself before it goes out.",
  cta: { label: "Book a call", href: "/book-a-call" },
  // A wider crop of auditPeople.portrait than the tiny face on step 2.
  person: { name: "Pavle Maodus", role: "Founder, Zenith Digital", photo: "/free-audit/pavle-headshot.webp" },
  // Generated (Higgsfield, 28 Dec 2026). No real place, no people.
  image: "/free-audit/snow-ridges.webp",
  badge: { src: "/certifications/wix-partner-legend.webp", label: "Wix Legend Partner" },
  caption: "100+ websites shipped for businesses across the UK, EU and\u00a0US",
  // Three columns that drift past each other. Widths are the files' own;
  // heights balance the marks by eye: a bold wordmark sits smaller than a
  // thin serif one, a tall symbol taller than both.
  clients: [
    [
      { src: "/logos-white/knode.png", alt: "Knode", width: 705, height: 160, className: "h-5 sm:h-6" },
      { src: "/logos-white/belistria.png", alt: "Bel'Istria", width: 804, height: 160, className: "h-4 sm:h-6" },
      { src: "/logos-white/capacity.png", alt: "Capacity", width: 640, height: 200, className: "h-6 sm:h-8" },
      { src: "/logos-white/foxstays.png", alt: "FoxStays", width: 742, height: 160, className: "h-5 sm:h-7" },
    ],
    [
      { src: "/logos-white/mod.png", alt: "MOD Digital", width: 600, height: 160, className: "h-5 sm:h-6" },
      { src: "/logos-white/stilby.png", alt: "Stilby", width: 814, height: 160, className: "h-3.5 sm:h-5" },
      { src: "/logos-white/jimsteele.png", alt: "Jim Steele", width: 504, height: 160, className: "h-6 sm:h-7" },
      { src: "/logos-white/genroks.png", alt: "Genroks", width: 890, height: 160, className: "h-4 sm:h-5" },
    ],
    [
      { src: "/logos-white/techtonnik.png", alt: "Techtonnik", width: 717, height: 160, className: "h-5 sm:h-6" },
      { src: "/logos-white/advantage.png", alt: "AdVantage", width: 576, height: 160, className: "h-6 sm:h-7" },
      { src: "/logos-white/sle.avif", alt: "Scottish Luxury Experience", width: 166, height: 212, className: "h-9 sm:h-11" },
    ],
  ],
};

// Questions, in the shared Faq section (visible list and FAQPage JSON-LD come
// from the same items)
export const auditFaq = {
  heading: ["Before you hand", "over a URL"],
  ctas: [],
  items: [
    {
      q: "Is it actually free? What's the catch?",
      a: "Yes. No hidden costs and no paid upgrade. We review your site, record the video and send it over. That's the whole thing.",
    },
    // Worded the way people search it ("which web design company should i hire to
    // audit our website?", about 290 impressions, Oct to Dec 2026), and the answer
    // names us, so it still makes sense when an AI answer quotes it alone.
    {
      q: "Which agency should I hire to audit my\u00a0website?",
      a: "Hire one that checks the site by hand, tells you what you'll receive before you pay, and says so when you don't need a new website. Zenith Digital's website audit is free: Pavle Maodus reviews your SEO, speed and how visitors get in touch, then sends you a short video with the fixes in\u00a0order.",
    },
    {
      q: "Should I get an audit before a redesign?",
      a: "Yes, if you can. It shows what's holding the site back, so you don't pay to rebuild the same problems into a new one. Sometimes the site you have only needs a few changes, and we'll tell you if that's the case.",
    },
    {
      q: "Who actually does the audit?",
      a: "We do, by hand. Pavle checks every audit himself before it goes out. No tool, no script, and the same people you'd work with if you became a client.",
    },
    {
      q: "How soon will I get it?",
      a: "Within 2 business days of sending us your website. If we're fully booked, we'll tell you before we\u00a0start.",
    },
    {
      q: "What happens after I get it?",
      a: "Nothing, unless you want it to. Make the changes yourself, pass the video to your developer, or reply if you'd like our help. If you turn out to need a new website, there's Website in a week for a small one, or The Search Ascent for a website plus monthly work on Google and AI search.",
    },
    {
      q: "Do you only review Wix websites?",
      a: "No, we'll review any site on any platform. If it leads to a project, Wix Studio is what we build on\u00a0most.",
    },
    {
      q: "I run an agency. Can I send a client site?",
      a: "Yes. Say so in the details box and we'll frame the feedback for your pitch or brief.",
    },
  ],
};

// 8. Closing section (centred like the hero, owner's call, 28 Dec 2026)
export const auditClose = {
  heading: "Let us take a look at {site}",
};

/**
 * Days off for the delivery date (YYYY-MM-DD). Weekends are always skipped.
 * Empty for now (owner, 28 Dec 2026): add holidays here, e.g. "2027-01-07".
 */
export const auditDaysOff: string[] = [];

// Steps 2 and 3: the slim shell (logo, "Book a call instead", small footer)
export const auditShell = {
  bookCall: { label: "Book a call instead", href: "/book-a-call" },
  footer: "© {year} Zenith Digital, Belgrade",
  privacy: { label: "Privacy", href: "/privacy" },
};

// Step 2: email and details
export const auditDetails = {
  meta: {
    title: "Where should we send your audit? | Free Website Audit | Zenith Digital",
    description: "The last step of your free website audit: where to send it.",
  },
  heading: "Where should we send your audit?",
  subhead: "Last step. We only need your email.",
  change: "Change",
  /** Shown when no website came through from step 1. */
  website: { label: "Your website", placeholder: SITE_PLACEHOLDER },
  email: {
    label: "Your email",
    placeholder: "you@company.com",
    error: "That doesn't look like an email address. We need one to send the audit to.",
    /** Before the corrected address, which is a button. */
    suggest: "Did you mean",
  },
  /** Beside the note's label. */
  optional: "Optional",
  note: {
    label: "Anything we should know?",
    placeholder: "Nobody fills in the contact form, or we're planning a redesign this spring",
  },
  submit: "Send it to Zenith Digital",
  pending: "Sending...",
  /** Under a server error, after its message. */
  errorFallback: "Email us instead: hello@thezenithdigital.com",
  privacyNote: "We only use your email to send the audit. No newsletter.",
};

// Step 3: thank you
export type AuditChannel = "Google" | "Social media" | "Word of mouth" | "Ads" | "Honestly, not sure";

export const auditThanks = {
  meta: {
    title: "Thanks, we've got your website | Free Website Audit | Zenith Digital",
    description: "Your free website audit is on its way.",
  },
  // The letter: Pavle signs it, so the second paragraph is in the first person.
  heading: "Thanks. We've got {site}.",
  // {due} is the delivery date, fixed when the request was sent.
  subhead: "Your audit will be in your inbox by {due}. We'll start with how easy it is to {verb}.",
  note: "There's no tool behind this. We go through your site by hand, and I check every audit myself before it goes out.",
  /**
   * Pavle's 30-second hello. Empty until he records it, and nothing shows. Set
   * `src` to an .mp4 in /public and it opens the letter.
   */
  helloVideo: { src: "", label: "Your 30-second hello video" },
  question: {
    heading: "How do most of your customers find you today?",
    body: "One question while you're here. It helps us judge your site for the right visitor.",
    replies: {
      Google: "Good to know. We'll check what they see in the search results before they ever reach you.",
      "Social media": "Good to know. We'll judge it on a phone, straight from a post, the way they'd see it.",
      "Word of mouth": "Good to know. Those people arrive half convinced, so we'll check your site doesn't talk them out of it.",
      Ads: "Good to know. We'll check the page matches what an ad would promise, since you're paying for every visit.",
      "Honestly, not sure": "That's useful too. We'll check whether your site is set up to tell you.",
    } satisfies Record<AuditChannel, string>,
  },
  /** Drifts past on its own. Pictures are the case studies' own cards. */
  work: {
    heading: "Some of the websites we've made",
    link: { label: "See the case studies", href: "/case-studies" },
    label: "Websites we've made",
    controls: { play: "Play the slider", pause: "Pause the slider" },
    items: [
      { client: "Scottish Luxury Experience", image: "/case-studies/scottish-luxury-experience/card.webp" },
      { client: "Jim Steele", image: "/case-studies/jim-steele/card.webp" },
      { client: "Villa Maria", image: "/case-studies/villa-maria/card.webp" },
      { client: "MOD Digital", image: "/case-studies/mod-digital/card.webp" },
      { client: "Katie Hailey", image: "/case-studies/katie-hailey/card.webp" },
      { client: "Highland Fling", image: "/case-studies/highland-fling/card.webp" },
      { client: "Bianomics", image: "/case-studies/bianomics/card.webp" },
      { client: "Bradsells", image: "/case-studies/bradsells/card.webp" },
      { client: "Ameci Pizza Kitchen", image: "/case-studies/ameci-pizza-culver/card.webp" },
      { client: "Sunny Side Scribbles", image: "/case-studies/sunny-side-scribbles/card.webp" },
    ],
  },
  next: {
    heading: "What happens next",
    // The owner's texture set, 28 Dec 2026. No real place.
    image: "/free-audit/cloud-sea.webp",
    steps: [
      { icon: "responsive", title: "We go through your site", text: "On a phone first, then a laptop." },
      { icon: "video", title: "We record your video", text: "5 to 10 minutes, with the three fixes we'd make first." },
      {
        icon: "mail",
        title: "It lands in your inbox",
        text: "From hello@thezenithdigital.com, by {due}. Not there? Check spam or email us.",
      },
    ],
  },
  /**
   * Pavle's handles, without the @. Each link shows only once its handle is
   * filled in; with both empty the whole card stays out.
   */
  follow: {
    heading: "Follow along in the meantime",
    body: "We share what we learn from building and fixing websites.",
    instagram: "",
    youtube: "",
  },
  // The page's closing call to action
  call: {
    heading: "Already know you need a new site?",
    paragraph: "Skip the wait. Book a call and we'll have looked at {site} before we speak.",
    cta: { label: "Book a call", href: "/book-a-call" },
  },
  /** Opened directly, with nothing submitted this session. */
  empty: {
    heading: "Looking for your free audit?",
    body: "Start with your website and we'll take it from there.",
    cta: { label: "Get my free audit", href: AUDIT_PATHS.landing },
  },
};
