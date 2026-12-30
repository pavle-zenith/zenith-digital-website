import { caseStudies, hero } from "./home";
import { euros, packageSentences, priceLine, websiteAndSeoPath, websiteInAWeekPath, websitePackage, weekGuarantee } from "./packages";
import { BOOK_ID, GUARANTEE_ID, HERO_ID, searchAscent } from "./search-ascent";

/**
 * /services/website-in-a-week, the sales page of Website in a week (owner, 30 Dec
 * 2026: "same formula" as The Search Ascent's page). Judge it by calls booked.
 *
 * The idea behind it: small websites get stuck waiting for the client's words,
 * so we write them from one short form, build one website at a time, and give
 * the money back if we're late.
 *
 * NO PRICE, PAGE COUNT OR TERM IS TYPED HERE. They come from content/packages.ts.
 * The guarantee must say the same as content/legal.ts and content/llms.txt.
 * The made-up business is the Search Ascent page's bookkeeper.
 */

const week = websitePackage("week");
const zenith = websitePackage("zenith");
const ascent = websitePackage("ascent");
const days = parseInt(week.delivery, 10);
const { refund, perMonth } = weekGuarantee;
/** "2 rounds of revisions" -> 2 */
const rounds = Number(week.list.find((l) => /revisions/.test(l))?.match(/\d+/)?.[0]);
const support = week.list.find((l) => /support/.test(l))?.match(/\d+ days/)?.[0];
if (refund !== week.price) throw new Error("website-in-a-week: the refund is no longer the whole price");
if (!rounds || !support) throw new Error("website-in-a-week: the package's list lost its revisions or its support line");

export { BOOK_ID, GUARANTEE_ID, HERO_ID };

const book = { label: "Book my free call", href: `#${BOOK_ID}` };
/** When the clock starts, the same words everywhere on the page. */
const starts = "Your week starts on the first free Monday after we have your answers and photos.";

/** AI-generated: never caption one as a real climb or place. A changed file needs a new name. */
const pictures = "/website-in-a-week";

export const websiteInAWeek = {
  path: websiteInAWeekPath,
  /** ISO date of the last change to this page's facts. */
  updated: "2026-12-30",

  seo: {
    title: `Website in a Week for Small Businesses, ${week.price} | Zenith Digital`,
    description: `A website of up to ${week.pages} pages, written, designed and live in ${week.delivery}, or you get your ${refund} back. ${week.price}, one time. You fill in one short form.`,
  },
  schema: {
    name: "Website in a week",
    description: `A small business website of up to ${week.pages} pages for ${week.price}, one time. Zenith Digital writes every page from one short form, designs and builds it, and puts it live in ${week.delivery}. The ${days} days start on an agreed Monday, once the client's answers and photos are in. If it isn't live in time, the client gets the full ${refund} back and keeps the website. A contact form, a Google Business Profile audit, ${rounds} rounds of changes and ${support} of support are included. Domain and hosting are paid by the client.`,
    price: euros(week.price),
  },

  hero: {
    /** The page's only <h1>, in the small label, as on the homepage. */
    h1: "Website in a Week",
    /** One sentence a line when there's room. */
    headline: `Your new website, live in ${week.delivery}. Or it's free.`,
    line: `Up to ${week.pages} pages, written, designed and built for you from one short form.`,
    offer: `${week.price}, one time.`,
    cta: book,
    proof: hero.proof,
    guarantee: { label: "Late? You get your money back.", href: `#${GUARANTEE_ID}` },
    /** One climber and a flag on a small summit. The video is the same picture with the flag waving and mist drifting. */
    still: `${pictures}/week-summit.webp`,
    video: `${pictures}/week-summit.mp4`,
  },

  /** The hero's window: four scenes from the form to the live website (WeekScenes.tsx). All made up, so all are labelled. */
  tabs: {
    label: "How it works, in four short scenes",
    example: "Example",
    pause: "Pause",
    play: "Play",
    ground: "/home/ice-night.webp",
    items: [
      { id: "answer", label: "You answer a short form", short: "You answer", example: true },
      { id: "write", label: "We write every page", short: "We write", example: true },
      { id: "check", label: "You ask for changes", short: "You check", example: true },
      { id: "live", label: `It's live in ${week.delivery}`, short: "It's live", example: true },
    ],
    /** The made-up website all four scenes build. */
    site: {
      address: "yourbusiness.com",
      name: "Your Business",
      title: "Bookkeeping for law firms",
      line: "One fixed monthly price, so you always know what you pay.",
      button: "Get a quote",
      photo: "/free-audit/example-office.webp",
    },
    answer: {
      alt: "An example form: three short questions are answered, a logo and photos are added, and it's sent",
      title: "Your answers",
      questions: [
        { q: "What do you do?", a: "Bookkeeping for law firms" },
        { q: "What does it cost?", a: "One fixed price a month" },
        { q: "What should people do next?", a: "Ask for a quote" },
      ],
      files: ["Logo", "Photos"],
      button: "Send",
      sent: "Sent. We take it from here.",
    },
    write: {
      alt: "An example website being written from those answers: the words appear on the homepage and five pages are ticked off",
      title: "Your pages",
      pages: ["Home", "Services", "Prices", "About", "Contact"],
      done: "Written",
    },
    check: {
      alt: "An example change: the client asks for their own photo on the homepage, and it's swapped",
      you: "You",
      ask: "Can we use our office photo here?",
      us: "Zenith Digital",
      answer: "Done. Have a look.",
      round: `Round 1 of ${rounds}`,
    },
    live: {
      alt: `An example week: seven days are ticked off, the website goes live and the first enquiry comes in`,
      days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      state: "Live",
      enquiry: "New enquiry",
      from: "From your contact form",
    },
  },

  trust: searchAscent.trust,

  /**
   * What the lack of a proper website costs (LookedUp.tsx): two examples that both
   * end with somebody else getting the call.
   */
  looked: {
    heading: ["People look you up before they call.", "What do they find today?"],
    line: "If your website is old, half-finished or missing, they call the next name on the list.",
    /** Mountain chains at night, AI-generated. */
    image: "/search-ascent/ranges-night.webp",
    example: "Example",
    google: {
      title: "When they find you on Google",
      query: "your business",
      name: "Your Business",
      kind: "Bookkeeper",
      rows: [
        { icon: "clock", what: "Opening hours", state: "Added", ok: true },
        { icon: "image", what: "Photos", state: "Added", ok: true },
        { icon: "globe", what: "Website", state: "Missing", ok: false },
      ],
      gap: "Nothing to click, so they go back",
    },
    website: {
      title: "When they open your website",
      address: "yourbusiness.com",
      headline: "Welcome to our new website",
      soon: "More coming soon",
      rows: [
        { icon: "calendar", what: "Last updated", state: "3 years ago" },
        { icon: "responsive", what: "On a phone", state: "Hard to read" },
        { icon: "mail", what: "Contact form", state: "Doesn't send" },
      ],
      gap: "Not sure you're still open, so they leave",
    },
    rival: { name: "Competitor 1", gets: "Gets the call" },
    cta: { label: "Fix this in a week", href: `#${BOOK_ID}` },
  },

  /** Why small websites drag on, and what we do about it (WhyItDrags.tsx). The first two are examples, and the quote is real. */
  drags: {
    heading: ["A small website doesn't take months to build.", "It takes months to finish."],
    example: "Example",
    write: {
      title: "You're asked to write it all",
      body: "You get a list of pages and a blank document. You also have a business to run, so it waits.",
      image: "/home/glacier-dark.webp",
      panel: "Still needed from you",
      rows: ["Homepage text", "About page", "Services", "Prices"],
      missing: "Missing",
    },
    queue: {
      title: "Your project waits in line",
      body: "Your website is one of many, so it only moves when somebody has the time.",
      image: "/book-a-call/snow-night.webp",
      panel: "Your project",
      rows: [
        { when: "Week 1", what: "Deposit paid" },
        { when: "Week 4", what: "First draft" },
        { when: "Week 8", what: "No news" },
        { when: "Week 12", what: "Nearly there" },
      ],
    },
    ours: {
      title: "One form, then one week",
      body: "We write the words, and we build one website at a time. That week, it's yours.",
      image: "/home/ice-night.webp",
      panel: "Your website",
      rows: [
        { when: "Words", what: "We write them" },
        { when: "Place in line", what: "First" },
        { when: "Your changes", what: `${rounds} rounds` },
        { when: "Live", what: `In ${week.delivery}` },
      ],
    },
    /** content/testimonials-data.ts */
    quote: "cody-atherton",
  },

  /** What the price buys, shown (WeekEverything.tsx). The three websites are real clients'; the rest is the made-up bookkeeper. */
  everything: {
    heading: ["Everything a small business website needs,", "done for you in one week"],
    cta: book,
    cards: {
      website: {
        title: `Up to ${week.pages} pages, designed for you`,
        line: "In your colours, with your photos",
        worth: `${week.price}, all in`,
        image: "/search-ascent/ranges-day.webp",
        /** Left, right, front. */
        shots: [
          { src: "/search-ascent/sites/katie-hailey.webp", alt: "Katie Hailey's website" },
          { src: "/search-ascent/sites/tennilytics.webp", alt: "The Tennilytics website" },
          { src: "/search-ascent/sites/redwolf-electrical.webp", alt: "The Redwolf Electrical website" },
        ],
      },
      words: {
        title: "Every word written",
        line: "From one short form",
        image: "/search-ascent/ridge-ranges.webp",
        kicker: "Homepage",
        article: "Bookkeeping for law firms, at one fixed price",
        list: {
          title: "Your pages",
          rows: [
            { icon: "file-text", label: "Home", status: "Written", done: true },
            { icon: "file-text", label: "Services", status: "Written", done: true },
            { icon: "file-text", label: "Prices", status: "Written", done: true },
            { icon: "file-text", label: "About", status: "Writing" },
          ],
        },
      },
      edit: {
        title: "Easy to change yourself",
        line: "No developer needed",
        image: "/search-ascent/ranges-dusk.webp",
        panel: "Your prices",
        row: { label: "Monthly bookkeeping", to: "€280" },
        others: [
          { label: "Yearly accounts", value: "€600" },
          { label: "First call", value: "Free" },
        ],
        saved: "Saved. It's live.",
      },
      enquiries: {
        title: "One place to send everyone",
        line: "And every enquiry lands in your inbox",
        image: `${pictures}/week-route.webp`,
        sources: [
          { icon: "search", text: "Google" },
          { icon: "image", text: "Instagram" },
          { icon: "mail", text: "Your emails" },
          { icon: "card", text: "Your business card" },
        ],
        site: "Your website",
        enquiry: "New enquiry",
        from: "In your inbox",
      },
      profile: {
        title: "Google Business Profile audit",
        line: "What to fix so more people call",
        image: "/search-ascent/ranges-night.webp",
        panel: "Your profile",
        rows: [
          { icon: "clock", label: "Opening hours", status: "Good", done: true },
          { icon: "image", label: "Photos", status: "Good", done: true },
          { icon: "tags", label: "Categories", status: "Fix this" },
          { icon: "globe", label: "Website link", status: "Added", done: true },
        ],
      },
      changes: {
        title: `${rounds} rounds of changes`,
        line: "On the Thursday and the Friday",
        image: "/search-ascent/ranges-day.webp",
        panel: "Your notes",
        rows: [
          { icon: "image", label: "Use our office photo", status: "Done", done: true },
          { icon: "type", label: "Shorter heading", status: "Done", done: true },
          { icon: "palette", label: "Darker blue", status: "Done", done: true },
        ],
      },
      support: {
        title: `${support} of free support`,
        line: "Real people, so just ask",
        image: "/search-ascent/ridge-ranges.webp",
        question: "Can you add our new phone number?",
        from: "Zenith Digital",
        answer: "Done, it's live on every page.",
      },
    },
  },

  /** One step per camp on the hill (SixMonths.tsx, with this picture's own route). */
  days: {
    heading: ["Monday to Monday,", "day by day"],
    line: "What we do each day, and the little we need from you.",
    note: starts,
    image: `${pictures}/week-route.webp`,
    expect: "What you do",
    steps: [
      { when: "Monday", title: "We plan and write", body: `Your form becomes the words for up to ${week.pages} pages.`, expect: "Nothing. Your form was your part" },
      { when: "Tuesday", title: "We design your homepage", body: "In your colours, with your logo, your photos and the real words in place.", expect: "Nothing today either" },
      { when: "Wednesday", title: "We build every page", body: "It works on every phone, and the contact form lands in your inbox.", expect: "Get on with your week" },
      { when: "Thursday", title: "You see the whole website", body: "On a private link, before anyone else does.", expect: "Look through it and tell us what to change" },
      { when: "Friday", title: "We make your changes", body: `You have ${rounds} rounds, so nothing has to be perfect the first time.`, expect: "One more look, then your yes" },
      { when: "Next Monday", title: "Your website is live", body: "Tested, on your own domain, with its page titles set up for Google and AI search.", expect: "Send people the link" },
    ],
  },

  /** Real projects that were quick. None of them was this package, and the line under them says so. */
  results: {
    heading: "Quick is normal for us.",
    intro: "Real websites, and how long each one took.",
    panelImage: caseStudies.panelImage,
    items: [
      {
        client: "Techtonnik",
        slug: "techtonnik",
        logo: "/logos-white/techtonnik.png",
        thumb: "/case-studies/techtonnik/card.webp",
        liveUrl: "https://www.techtonnik.com",
        title: "A software company's website, refreshed and moved to custom code",
        stats: [
          { value: "1 week", label: "Refresh included" },
          { value: "Every URL", label: "Kept, with the same titles" },
        ],
      },
      {
        client: "Katie Hailey",
        slug: "katie-hailey",
        logo: "",
        thumb: "/case-studies/katie-hailey/card.webp",
        liveUrl: "https://www.katiehailey.com",
        title: "Yoga, sound healing and retreats, with event booking she runs herself",
        stats: [
          { value: "1.5 weeks", label: "From her design to a live website" },
          { value: "Built in", label: "Booking for classes and retreats" },
        ],
      },
      {
        client: "STiLBY",
        slug: "stilby",
        logo: "/logos-white/stilby.png",
        thumb: "/case-studies/stilby/card.webp",
        liveUrl: "https://www.stilby.eu",
        title: "Websites to open up Montenegro and Slovakia",
        stats: [
          { value: "2 weeks", label: "To launch" },
          { value: "3", label: "Languages" },
        ],
      },
    ],
    source: `These were custom projects, priced on their own. ${week.name} is the smaller version, at a fixed price.`,
  },

  clients: {
    ...searchAscent.clients,
    videos: [
      { id: "flynn-blackie", pick: 1 },
      { id: "jack-shorrock", pick: 1 },
      { id: "john-smyth", pick: 0 },
    ],
    written: {
      ...searchAscent.clients.written,
      /** One row: the ones about speed and being easy to work with come first. */
      rows: [
        [
          { id: "cody-atherton" },
          { id: "evy-hansen" },
          { id: "ben-hall" },
          { id: "marko-georgievski", n: 1 },
          { id: "anna-magyulan", n: 2 },
          { id: "bates-green", n: 1 },
          { id: "traci-alexander", n: 1 },
          { id: "erin-camp" },
        ],
      ],
    },
  },

  fit: {
    heading: "Is this for you?",
    image: "/home/rock-night.webp",
    good: {
      label: "You're a great fit if",
      points: [
        { icon: "calendar", text: "You need a proper website soon" },
        { icon: "file-text", text: `${week.pages} pages can say what you do` },
        { icon: "pen", text: "You'd rather answer questions than write" },
        { icon: "clock", text: "You can check it on the Thursday and Friday" },
        { icon: "receipt", text: "You want one price, paid once" },
      ],
    },
    not: {
      label: "It's not for you if",
      points: [
        { text: "You need more pages, bookings or automations", instead: `That's ${zenith.name}, ${zenith.price} once` },
        { text: "You want to sell products online", instead: `Shops start at ${zenith.price}` },
        { text: "You want to climb on Google every month", instead: `That's ${ascent.name}, ${priceLine(ascent)}` },
        { text: "You need it by tomorrow" },
        { text: "You want to design it yourself" },
      ],
    },
  },

  goodbye: {
    lead: "Say goodbye to",
    items: ["chasing your designer", "writing it all yourself", "a half-finished website", "surprise invoices", "next month, maybe"],
  },

  pricing: {
    heading: ["One website.", "One price."],
    line: `${week.price} once. No monthly fee to us.`,
    image: "/home/glacier-dark.webp",
    /** Four starts a month, because we build one at a time (owner). */
    tag: `${perMonth} a month, one at a time`,
    main: {
      name: week.name,
      line: "Written, designed, built and live.",
      price: week.price,
      per: week.per,
      under: "Paid upfront. The website is yours.",
      cta: book,
      lists: [
        { title: "Your website", points: [`Up to ${week.pages} pages`, "Every word written for you", `Live in ${week.delivery}`] },
        { title: "And with it", points: ["Google Business Profile audit", `${rounds} rounds of changes`, `${support} of free support`] },
      ],
      note: { title: "What you pay for yourself", body: "Your domain and hosting, in your own name." },
    },
    side: {
      plan: undefined as string | undefined,
      name: "Want to be found on Google?",
      line: `${ascent.name}: a bigger website, then monthly work.`,
      price: ascent.price,
      per: ascent.per,
      under: "Website included. 6-month minimum.",
      cta: { label: "See how it works", href: websiteAndSeoPath },
      lists: [
        { title: "Everything here, plus", points: [`Up to ${ascent.pages} pages`, "4 new pages and articles a month", "Domain and hosting"] },
      ],
      note: { title: "Only need a bigger website?", body: `${zenith.name} has up to ${zenith.pages} pages for ${zenith.price}, once.` },
    },
    terms: [
      { title: "If we're late", body: `You get all ${refund} back, and we still finish the website.` },
      { title: `When the ${days} days start`, body: "On a Monday we agree on, once your answers and photos are in." },
      { title: "After launch", body: `${support} of free support. You can edit it yourself, no developer needed.` },
    ],
  },

  included: {
    heading: ["All of this,", `for ${week.price}`],
    prev: "Previous cards",
    next: "Next cards",
    items: [
      { icon: "responsive", title: "A new website", body: `Up to ${week.pages} pages, on Wix Studio or custom built.` },
      { icon: "pen", title: "Every word written", body: "From one short form you fill in." },
      { icon: "form", title: "A contact form", body: "Every enquiry lands in your inbox." },
      { icon: "search", title: "Ready for Google and AI", body: "Page titles and descriptions, set up." },
      { icon: "map-pin", title: "Google Business Profile audit", body: "What to fix so more people call you." },
      { icon: "gauge", title: "Works on every phone", body: "Checked before it goes live." },
      { icon: "brush", title: "Easy to edit yourself", body: "Text and photos, no developer needed." },
      { icon: "refresh-cw", title: `${rounds} rounds of changes`, body: "On the Thursday and the Friday." },
      { icon: "support", title: `${support} of support`, body: "Free, from the day it's live." },
      { icon: "key-round", title: "It's all yours", body: "The website, the words and the domain." },
    ],
  },

  /** The deadline promise (WeekGuarantee.tsx). Its window shows the case where we miss. */
  guarantee: {
    heading: [`Not live in ${week.delivery}?`, "You get your money back."],
    line: `All ${refund} of it, and we still finish your website. ${starts}`,
    cta: book,
    image: "/book-a-call/snow-night.webp",
    window: {
      alt: `An example of a missed deadline: on day ${days + 1} the website isn't live yet, the full ${refund} goes back, and we finish it anyway`,
      title: `Day ${days + 1}`,
      example: "Example",
      rows: [
        { icon: "globe", what: "Your website", state: "Not live yet" },
        { icon: "receipt", what: "Your refund", state: "Sent", done: true },
        { icon: "pen", what: "We keep building", state: "Free", done: true },
      ],
      total: "What it cost you",
      why: "And the website is still yours",
      price: week.price,
      free: "€0",
    },
    terms: {
      text: "The clock stops while we wait for your feedback or your domain login.",
      label: "Read the terms",
      href: "/terms",
    },
  },

  promise: {
    title: "What we promise, and what a week can't do",
    ours: [
      `Live in ${week.delivery}, or all ${refund} back`,
      "Every page written from your answers",
      "One website at a time, so yours gets the whole week",
    ],
    nobody: "A week can't put you at the top of Google. We set your pages up for it, and climbing takes monthly work.",
  },

  /** The schema on the page is built from these, so the two always match. */
  faq: {
    heading: ["Before you book,", "you're probably asking"],
    ctas: [],
    items: [
      {
        q: "Can a good website really be built in a week?",
        a: `Yes, when it's small and the words are ready. That's why it stops at ${week.pages} pages, why we write the words ourselves from your answers, and why we build one website at a time.`,
      },
      {
        q: "What do you need from me?",
        a: "One short form about your business, your logo and photos, and access to your domain if you have one. Then you look through the website on the Thursday and the Friday, and tell us what to change.",
      },
      {
        q: `When do the ${days} days start?`,
        a: `${starts} We build ${perMonth} a month, one at a time, and pick your Monday on the call.`,
      },
      {
        q: "What if you're late?",
        a: `You get all ${refund} back, and we still finish the website. The clock only stops while we wait for something from you, such as your feedback or your domain login.`,
      },
      {
        q: "How much does a 5-page website cost?",
        a: `With us, ${week.price}, once. That covers up to ${week.pages} pages, the writing, the design, the build and ${support} of support. You pay for your domain and hosting yourself, and there's no monthly fee to us.`,
      },
      {
        q: "Can I change the website myself later?",
        a: "Yes. You can edit the text and photos without a developer, whether it's built on Wix Studio or in custom code.",
      },
      {
        q: "What if I need more than 5 pages?",
        a: `Then ${zenith.name} is the better fit: up to ${zenith.pages} pages in ${zenith.delivery} for ${zenith.price}, with bookings and automations connected. Tell us what you need on the call and we'll say which one it is.`,
      },
      {
        q: "Will it show up on Google?",
        a: `We set up the page titles and descriptions so Google and AI tools can tell what you do. For searches a lot of businesses want, that's only the start: ${ascent.name} adds the monthly work, for ${priceLine(ascent)} with the website included.`,
      },
    ],
  },

  booking: {
    ...searchAscent.booking,
    heading: ["Pick a time.", "Then pick your Monday."],
    line: "In a free 20-minute call, we'll:",
    learn: [
      { icon: "check", text: `Check it fits in ${week.pages} pages` },
      { icon: "calendar", text: "Agree on your Monday" },
      { icon: "form", text: "Send you the form" },
    ],
    message: {
      ...searchAscent.booking.message,
      plan: {
        label: "Which website",
        none: "Choose one",
        options: [
          { id: "week", label: week.name, price: priceLine(week) },
          { id: "zenith", label: zenith.name, price: priceLine(zenith) },
          { id: "ascent", label: ascent.name, price: priceLine(ascent) },
          { id: "unsure", label: "Not sure yet", price: "" },
        ],
      },
      message: { label: "How can we help?", placeholder: "What you do, and when you'd like it live." },
    },
    ticks: ["No obligation", "Fixed price", "Money back if we're late"],
  },

  /** Phones only, once the hero is gone (PriceBar.tsx). */
  bar: { price: priceLine(week), note: `live in ${week.delivery}`, cta: book },
};

/** The package in one sentence, for pages that point here. */
export const weekSentence = packageSentences.week;
