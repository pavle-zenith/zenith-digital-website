import type { CtaLink } from "@/lib/types";

/**
 * /book-a-call: everything the page says. Its one job is getting a call
 * booked, so the calendar is on the first screen and everything under it
 * answers "why" or offers another way in.
 *
 * The calendar is ours and runs on Cal.com (lib/calcom.ts). Days, hours and
 * the length of a call are read from there, so none of them belong here.
 */

const EMAIL = "hello@thezenithdigital.com";
const WHATSAPP = "https://wa.me/381649760617";

// 1. The night hero
export const bookHero = {
  proof: {
    label: "100+ websites launched",
    avatars: [
      "/avatars/flynn-blackie.jpg",
      "/avatars/uros-stanimirovic.jpg",
      "/avatars/ivan-belobrajdic.jpg",
    ],
  },
  heading: "20 minutes. An honest look at your website.",
  subhead: "We review your site live, then send a fixed-price proposal the same day.",
  // AI-generated, like the site's other mountains. The video's first frame is
  // the still. Phones get the taller still and no video.
  backdrop: {
    poster: "/book-a-call/booking-peaks.webp",
    phone: "/book-a-call/booking-peaks-phone.webp",
    video: "/book-a-call/booking-peaks.mp4",
  },
  // Under the calendar, for anyone who won't book a slot
  others: [
    { icon: "mail", label: "Contact us via form", href: "#contact" },
    { icon: "whatsapp", label: "WhatsApp", href: WHATSAPP },
  ],
  // Google, not Trustpilot (owner, 29 Dec 2026). Never a score beside it. The
  // link is the "Google Business Profile" one in content/founder.ts.
  reviews: { label: "Reviews on Google", profile: "Google Business Profile" },
};

// 2. The booking card
export const booking = {
  /** The Cal.com event the calendar runs on. */
  calLink: "pavle-zenith/discovery-call",
  regionLabel: "Book your call",
  person: {
    name: "Pavle Maodus",
    role: "Founder, takes every call",
    photo: "/free-audit/pavle-headshot.webp",
  },
  title: "Free website call",
  /** {minutes} comes from Cal.com. */
  length: "{minutes} minutes",
  place: "Google Meet",
  promises: ["Your site reviewed live", "The fixes worth doing first", "No obligation, no pressure"],

  // The row along the top of the card on phones, where each step is a screen
  steps: { label: "Booking steps", day: "Date", time: "Time", details: "Details" },
  /** On phones, beside what was picked. The rest of the sentence is read out. */
  change: "Change",

  pick: {
    loading: "Loading open times",
    change: "Change the day",
    range: "{from} to {to}",
    previous: "Previous four weeks",
    next: "Next four weeks",
    today: "Today",
    keys: "Use the arrow keys to move between open days.",
    /** Read out for each open day, and when a day is picked. */
    open: { one: "{count} open time", other: "{count} open times" },
    parts: {
      early: "Early morning",
      morning: "Morning",
      afternoon: "Afternoon",
      evening: "Evening",
    },
    zone: "Your time zone",
    zoneNow: "{city}, {time} now",
    empty: {
      heading: "No open times in these four weeks",
      body: "Look further ahead, or send us a message and we'll find a time.",
      bodyLast: "Send us a message and we'll find a time.",
      next: "See the next four weeks",
      write: "Send a message",
    },
    noScript: "Pick a time on Cal.com",
  },

  details: {
    heading: "Your details",
    time: "{start} to {end}",
    zone: "{city} time",
    change: "Change the time",
    name: { label: "Your name", placeholder: "Jane Doe", error: "Add your name." },
    email: {
      label: "Email",
      placeholder: "jane@company.com",
      error: "That email doesn't look right. Check it, the call link goes there.",
      suggest: "Did you mean",
    },
    about: {
      label: "Your website, or what you need",
      hint: "(optional)",
      placeholder: "yourcompany.com, or a line about the site you're planning",
    },
    submit: "Book the call",
    pending: "Booking",
    note: "We'll email you the Google Meet link.",
  },

  problems: {
    taken: "Someone just took {time}. Pick another time. We kept your details.",
    offline: "You're offline. Check your connection, then try again.",
    // Cal.com didn't answer after the booking went out, so it may exist.
    unsure: `We haven't had a confirmation back. Check your inbox before you try again: if there's an invite, you're booked. If there isn't, email ${EMAIL}.`,
  },

  // Cal.com's own calendar, whenever ours can't do the job
  fallback: {
    body: "Here's Cal.com's own calendar instead. Same call, same times.",
    link: "Open it in a new tab",
  },

  booked: {
    heading: "You're booked.",
    subhead: "The invite and Google Meet link are on their way to your inbox.",
    add: "Add it to your calendar",
    calendars: { google: "Google", outlook: "Outlook", apple: "Apple" },
    move: "Move the call",
    cancel: "Cancel it",
    event: {
      title: "Website call with Zenith Digital",
      details: "We review your website live. The Google Meet link is in the invite we emailed you.",
      detailsWithLink: "We review your website live. Join here:",
      place: "Google Meet",
    },
    next: {
      heading: "What happens next",
      steps: [
        { title: "The call", text: "We go through your site, or the one you're planning, and tell you what we'd do." },
        {
          title: "Your proposal, the same day",
          text: "If we're a good fit: scope, timeline and one fixed price, in writing.",
        },
        { title: "A design you approve", text: "Nothing gets built until you're happy with it." },
      ],
      prepare: {
        lead: "Nothing to prepare.",
        text: "Got a website you like? Bring it.",
      },
    },
  },
};

// 3. What the call covers: the live page's six boxes, with something in them
// for people who don't have a website yet (owner, 29 Dec 2026).
export const callCovers = {
  heading: "What we cover in 20 minutes will save you months, headaches, and thousands of euros",
  items: [
    {
      icon: "audit",
      title: "An honest site audit",
      body: "We'll open your site and show you the three biggest places it's losing you leads. No\u00a0softening, no fluff.",
    },
    {
      icon: "design",
      title: "Or a plan for your first site",
      body: "No website yet? We'll map the pages you need, the platform that fits, and what can wait until later.",
    },
    {
      icon: "competitor",
      title: "A competitor evaluation",
      body: "We'll share what we're seeing from competitors: what's working, what's dated, and where the bar actually sits right now.",
    },
    {
      icon: "seo",
      title: "An SEO & AI discoverability check",
      body: "We'll flag what limits your visibility in search results and AI-generated answers, or what a new site needs to show up in them.",
    },
    {
      icon: "proposal",
      title: "A same-day proposal",
      body: "If we're a good fit, a detailed written proposal lands in your inbox the same day: scope, deliverables, timeline, fixed price. No\u00a0chasing required.",
    },
    {
      icon: "keep",
      title: "Yours to keep, regardless",
      body: "Everything we cover on the call is yours. Use it whether you hire us or not. The call is useful by design, not conditional on you signing anything.",
    },
  ],
};

// 4. Clients, on the homepage's mountain, as a slider. People with a video play
// it; the others are a photo. Their words come from testimonials-data.ts.
export const callClients = {
  heading: "What clients said after we launched their website",
  people: [
    // His runs to twice the others' length, so only the first sentence.
    { id: "finlay-wellington", sentences: 1 },
    { id: "ivan-belobrajdic" },
    { id: "uros-stanimirovic" },
    { id: "jim-steele" },
    { id: "flynn-blackie" },
    { id: "les-marie" },
    { id: "john-smyth" },
    { id: "stevan-radovanovic" },
    { id: "jack-shorrock" },
  ] as { id: string; sentences?: number }[],
};

// 5. FAQ (call-specific; the general FAQ lives on the homepage). The page's
// FAQ schema reads the same list.
export const bookFaq = {
  heading: ["Before you book"],
  ctas: [{ label: "Pick a time", href: "#calendar", variant: "primary" } as CtaLink],
  items: [
    {
      q: "Who is this call for?",
      a: "Founders and business owners who have a website that isn't converting the way it should, are considering a new build, or want to migrate from another platform. If you're not sure whether your site is the problem, that's exactly what the call is for.",
    },
    {
      q: "Is it actually free? What's the catch?",
      a: "There's no catch. The call is free, the advice is real, and everything we cover is yours to keep. If we're a good fit, we'll send a proposal the same day. If we're not, you still leave with a clear picture of what to fix.",
    },
    {
      q: "What should I prepare before the call?",
      a: "Nothing. Bring your website URL and 20 minutes. If you have goals or problem areas in mind, great, but we'll find the issues either way.",
    },
    {
      q: "How quickly will I know what it costs?",
      a: "Same day. If we're a good fit you'll get a written proposal with scope, deliverables, timeline, and a fixed price within hours of the call, not weeks.",
    },
  ],
};

// 6. The contact form, last on the page: the way in for anyone who won't book
export const bookContact = {
  heading: "Rather write?",
  paragraph: "Send the details and we'll come back with a written answer, the same day.",
  image: "/book-a-call/snow-night.webp",
  direct: [
    { icon: "mail", label: EMAIL, href: `mailto:${EMAIL}` },
    { icon: "whatsapp", label: "WhatsApp", href: WHATSAPP },
  ],
  fields: {
    name: { label: "Your name", placeholder: "Jane Doe" },
    email: { label: "Email", placeholder: "jane@company.com" },
    phone: { label: "Phone", hint: "(optional)", placeholder: "+381 64 123 4567" },
    website: { label: "Website", hint: "(optional)", placeholder: "yourcompany.com" },
    message: {
      label: "What do you need?",
      placeholder:
        "A rebuild, a migration off WordPress, help with rankings. A sentence or two is plenty.",
    },
    // A one-line human check instead of a minimum message length (owner,
    // 25 Nov 2026). The server accepts `answers`, case-insensitive.
    check: {
      label: "Quick check: what's 2 + 2?",
      placeholder: "Your answer",
      answers: ["4", "four"],
    },
  },
  submit: "Send message",
  success:
    "Got it. We'll reply to the email address you gave us, the same day.",
  errorFallback: `You can also email ${EMAIL} directly.`,
};

// 7. Shown in place of everything under the card once a call is booked. The
// cards themselves come from content/case-studies.ts.
export const afterBooking = {
  heading: "While you wait, see what we've built",
  slugs: ["knode-ai", "belistria"],
  link: { label: "All case studies", href: "/case-studies" },
};
