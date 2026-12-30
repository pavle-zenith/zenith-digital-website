import { euros, minimumMonths, monthlyWorkOnly, packageSentences, pageOneGuarantee, websiteAndSeoPath, websitePackage } from "./packages";
import { caseStudies, hero } from "./home";

/**
 * /services/website-and-seo, the sales page of The Search Ascent (owner's brief,
 * 30 Dec 2026). Judge it by calls booked.
 *
 * NO PRICE, COUNT OR TERM IS TYPED HERE. They come from content/packages.ts, and
 * the sums are worked out below. The terms must say the same as content/legal.ts.
 * Never promise a ranking, a lead or a date on this page. The one exception is the
 * guarantee (content/packages.ts), which says who pays if the results don't come.
 */

const ascent = websitePackage("ascent");
const zenith = websitePackage("zenith");

/** "€3,540" */
const money = (n: number) => `€${n.toLocaleString("en-GB")}`;

const months = minimumMonths(ascent.terms);
const total = euros(ascent.price) * months;
const website = euros(zenith.price);
const work = total - website;
const keepMonths = minimumMonths(monthlyWorkOnly.terms);

/** New pages and articles a month, from the package's own list. The first go out in month 2. */
const PER_MONTH = Number(ascent.list[0].match(/^(\d+) new/)?.[1]);
if (!PER_MONTH) throw new Error("search-ascent: the package's list no longer starts with the new pages");
/** How many are out by the end of a month. */
const publishedBy = (month: number) => PER_MONTH * Math.max(0, month - 1);

/** Every button on this page leads to its own booking section, never to another page. */
export const BOOK_ID = "book";
export const HERO_ID = "hero";
export const GUARANTEE_ID = "guarantee";

const { searches: agreed, atLeast, month: checked } = pageOneGuarantee;
/** What a result is, in one breath. */
const aResult = `at least ${atLeast} of the ${agreed} searches we agree with you are on Google's first page`;
/** A homepage case study by its slug: its client, logo and picture. */
function study(slug: string) {
  const found = caseStudies.items.find((c) => c.slug === slug);
  if (!found) throw new Error(`search-ascent: no "${slug}" case study on the homepage`);
  return found;
}

const book = { label: "Book my free call", href: `#${BOOK_ID}` };

/** Said once on the page, in the promise card. */
const onceWeHave = "once we have what we need from you";

/** The pictures are AI-generated: never caption one as a real climb or place. A changed file needs a new name. */
const pictures = "/search-ascent";
const site = (file: string, name: string) => ({ src: `${pictures}/sites/${file}.webp`, name });

/** The line above Google's results, in both made-up searches. */
const googleKinds = ["All", "Maps", "Images", "News"];

export const searchAscent = {
  slug: websiteAndSeoPath.split("/").at(-1)!,
  path: websiteAndSeoPath,
  /** ISO date of the last change to this page's facts. */
  updated: "2026-12-30",

  seo: {
    title: `Website and SEO Package, ${ascent.price} a Month | Zenith Digital`,
    description: `A new website, live in ${ascent.delivery}, and monthly SEO for one price. ${ascent.price} a month, no website fee upfront, and ${PER_MONTH} new pages and articles every month.`,
  },
  schema: {
    name: "Website and SEO package",
    description: `${ascent.name}: ${ascent.lead.charAt(0).toLowerCase()}${ascent.lead.slice(1)} A website of up to ${ascent.pages} pages, planned, written, designed and built in ${ascent.delivery}, then ${PER_MONTH} new SEO pages and blog articles every month, improvements to existing pages, technical SEO, AI search tracking and a report. Domain and hosting are included. If fewer than ${atLeast} of ${agreed} searches agreed with the client are on Google's first page after month ${checked}, the client stops paying and the work continues for free until they are.`,
    price: euros(ascent.price),
    minimumMonths: months,
  },

  hero: {
    /** The page's only <h1>, in the small label, as on the homepage: what people search for. The big line under it sells. */
    h1: "Website and SEO Package",
    /** The first sentence keeps its own line when there's room (AscentHero.tsx). */
    headline: "Get a new website. Then get found on Google and ChatGPT.",
    line: `We build it in ${ascent.delivery}, then publish ${PER_MONTH}\u00a0new pages and articles every month.`,
    offer: `${ascent.price} ${ascent.per}, no website fee upfront.`,
    cta: book,
    proof: hero.proof,
    guarantee: { label: `No results by month\u00a0${checked}? We work for free.`, href: `#${GUARANTEE_ID}` },
    /** Three climbers at a summit under an empty pale sky, AI-generated. The video is the same picture with mist drifting over it. */
    still: `${pictures}/hero-peak.webp`,
    video: `${pictures}/hero-peak.mp4`,
  },

  /** The hero's window (HeroTabs.tsx): four scenes that act the package out. All but the first are made up, so they're labelled. */
  tabs: {
    label: "What you get, in four short scenes",
    example: "Example",
    pause: "Pause",
    play: "Play",
    /** Behind all four scenes. Snow at night, AI-generated. */
    ground: "/book-a-call/snow-night.webp",
    items: [
      { id: "website", label: "Your new website", short: "Website" },
      { id: "ads", label: "Your ads convert more", short: "Ads", example: true },
      { id: "google", label: "Found on Google", short: "Google", example: true },
      { id: "chat", label: "Named by ChatGPT", short: "ChatGPT", example: true },
    ],
    /** Real client websites, column by column. MOD Digital's own site stays out: it sells a similar offer. */
    website: {
      alt: "A wall of 16 websites we built for clients",
      badge: hero.proof.label,
      columns: [
        [
          site("katie-hailey", "Katie Hailey"),
          site("highland-fling", "Highland Fling"),
          site("genroks-ai", "Genroks AI"),
          site("bradsells", "BradSells"),
        ],
        [
          site("clubby-cocktails", "Clubby Cocktails"),
          site("scottish-luxury-experience", "Scottish Luxury Experience"),
          site("knode-ai", "Knode AI"),
          site("yacht-junky", "Yacht Junky"),
        ],
        [
          site("gorogue", "GoRogue"),
          site("minded", "Minded"),
          site("belistria", "Bel'Istria"),
          site("redwolf-electrical", "Redwolf Electrical"),
        ],
        [
          site("tennilytics", "Tennilytics"),
          site("hunting-brook", "Hunting Brook Gardens"),
          site("fort-lauderdale-dock-rental", "Fort Lauderdale Dock Rental"),
          site("tcn", "TCN"),
        ],
      ],
    },
    /** Ads themselves aren't in the package: this is what the website does for the ones you run. */
    ads: {
      alt: "An example ad: someone clicks it, the website says the same thing as the ad, and three enquiries come in",
      tag: "Sponsored",
      you: "Your Business",
      /** The ad and the page say the same words. */
      offer: "Bookkeeping for law firms",
      price: "One fixed monthly price",
      photo: "/free-audit/example-office.webp",
      fields: [
        { label: "Your name", typed: "Alex" },
        { label: "What do you need?", typed: "Monthly books" },
      ],
      button: "Get a quote",
      sent: "Sent",
      enquiry: "New enquiry",
      from: ["From your Google ad", "From your Instagram ad", "From your Facebook ad"],
    },
    google: {
      alt: "An example Google search: your business moves up past three competitors and gets the click",
      home: "Google",
      search: "Google Search",
      query: "bookkeeper for law firms",
      kinds: googleKinds,
      you: "Your Business",
      /** Yours is the only one about law firms, and that's why it climbs. */
      title: "Bookkeeping for law firms",
      rivals: [
        { name: "Competitor 1", title: "Bookkeeping for any business" },
        { name: "Competitor 2", title: "Online bookkeeper, monthly plans" },
        { name: "Competitor 3", title: "Accounting and tax services" },
      ],
    },
    chat: {
      alt: "An example question to ChatGPT where your business is one of the names in the answer",
      question: "Who's a good bookkeeper for my law firm?",
      answer: "Here are three worth calling:",
      rival: "Competitor",
      you: "Your Business",
      site: "yourbusiness.com",
      where: [
        { label: "ChatGPT", named: true },
        { label: "Google AI", named: true },
        { label: "Perplexity, not yet", named: false },
      ],
    },
  },

  /** Beside the site's usual row of logos. */
  trust: "Businesses that already trust us",

  /** Two searches that end with someone else (BuyersSearching.tsx). Both are made up. */
  searching: {
    heading: ["Your buyers are searching right now.", "They're finding someone else."],
    line: "People call the names they find. If yours isn't there, you never hear about it.",
    image: `${pictures}/ranges-night.webp`,
    example: "Example",
    you: "Your website",
    google: {
      title: "When they search Google",
      query: "bookkeeper for small business",
      kinds: googleKinds,
      results: [
        { name: "Competitor 1", title: "Bookkeeping for small businesses" },
        { name: "Competitor 2", title: "Small business bookkeeper" },
        { name: "Competitor 3", title: "Online bookkeeping, monthly plans" },
      ],
      gap: "Pages 2 and 3, where nobody looks",
      place: "Page 4",
    },
    chat: {
      title: "When they ask ChatGPT",
      others: ["Competitor 1", "Competitor 2", "Competitor 3"],
      question: "Who's a good bookkeeper for a small business?",
      answer: "Here are three worth a look:",
      gap: "Nobody else gets a mention",
      place: "Not mentioned",
    },
    cta: { label: "Find out why, on a free call", href: `#${BOOK_ID}` },
  },

  /**
   * Why that happens, and what we do instead, in three cards (KeepsGrowing.tsx;
   * owner, 30 Dec 2026). They count the pages we publish, never visitors, so
   * they promise nothing we don't control. The searches are made up, so that
   * card says "Example". The pictures are ice and snow close up, AI-generated.
   */
  growing: {
    heading: ["Most websites stop at launch.", "Yours keeps growing."],
    example: "Example",
    others: {
      title: "The project ends at launch",
      body: `The site goes live and everyone moves on. ${months}\u00a0months later it still has the same pages.`,
      image: "/home/glacier-dark.webp",
      panel: "Most websites",
      live: { when: "Launch day", what: "Live" },
      after: ["Month 2", "Month 4", `Month ${months}`],
      nothing: "Nothing new",
    },
    buyers: {
      title: "Your buyers keep searching",
      body: "They look up prices, places and problems. If you have no page on it, they find someone else.",
      image: "/book-a-call/snow-night.webp",
      panel: "What they search for",
      searches: ["bookkeeper cost", "bookkeeper near me", "help with VAT return", "switch bookkeeper"],
      missing: "No page",
    },
    ours: {
      title: "Yours grows every month",
      body: `We publish ${PER_MONTH} new pages and articles a month, each on something buyers search for.`,
      image: "/home/ice-night.webp",
      panel: "Your website",
      rows: [
        { when: "Launch day", what: "Live" },
        { when: "Month 2", what: `${publishedBy(2)} new pages` },
        ...[4, months].map((month) => ({ when: `Month ${month}`, what: `${publishedBy(month)} new so far` })),
      ],
    },
  },

  /** What the price buys, shown (EverythingItTakes.tsx). The three websites are real clients'; the rest is a made-up bookkeeper. */
  everything: {
    heading: ["Everything it takes to get found,", "done for you every month"],
    cta: book,
    example: "Example",
    cards: {
      website: {
        title: "A new website, built to bring in enquiries",
        line: `Planned, written, designed and built in ${ascent.delivery}`,
        worth: `Worth ${zenith.price}`,
        image: `${pictures}/ranges-day.webp`,
        /** Left, right, front. */
        shots: [
          { src: `${pictures}/site-scottish-luxury.webp`, alt: "The Scottish Luxury Experience website" },
          { src: `${pictures}/site-genroks.webp`, alt: "The Genroks website" },
          { src: `${pictures}/site-hunting-brook.webp`, alt: "The website of Jimi Blake's Plantsperson's Course at Hunting Brook Gardens" },
        ],
      },
      pages: {
        title: `${PER_MONTH} new pages and articles`,
        line: "Written and published every month",
        image: `${pictures}/ridge-ranges.webp`,
        kicker: "New article",
        article: "What does a bookkeeper cost for a law firm?",
        list: {
          title: "This month",
          rows: [
            { icon: "file-text", label: "Costs", status: "Live", done: true },
            { icon: "file-text", label: "Law firms", status: "Live", done: true },
            { icon: "file-text", label: "VAT", status: "Live", done: true },
            { icon: "file-text", label: "Builders", status: "Writing" },
          ],
        },
      },
      ai: {
        title: "AI search tracking",
        line: "See if ChatGPT names you",
        image: `${pictures}/ranges-dusk.webp`,
        question: "Who's a good bookkeeper for a law firm?",
        business: "Your Business",
        answer: "works with law firms and lists its monthly prices.",
        source: "yourbusiness.com",
        named: "You were named",
        checked: "Checked this month, example",
      },
      found: {
        title: "More ways for buyers to find you",
        line: "Every page answers something they search for",
        image: `${pictures}/route-ranges.webp`,
        searches: ["bookkeeper for law firms", "bookkeeper cost", "help with VAT return", "switch bookkeeper"],
        site: "Your website",
        enquiry: "New enquiry",
        from: "From your contact form",
      },
      technical: {
        title: "Technical SEO",
        line: "Handled in the background",
        image: `${pictures}/ranges-night.webp`,
        state: "Healthy",
        rows: [
          { icon: "gauge", label: "Loading speed", status: "Good", done: true },
          { icon: "refresh-cw", label: "Broken links", status: "Fixed", done: true },
        ],
      },
      report: {
        title: "A report you'll understand",
        line: "In plain words, monthly",
        image: `${pictures}/ranges-day.webp`,
        month: "Month 3",
        rows: [
          { icon: "file-text", label: "What we did", status: "Ready", done: true },
          { icon: "calendar", label: "What's next", status: "Ready", done: true },
        ],
      },
      support: {
        title: "Website support",
        line: "Real people, so just ask",
        image: `${pictures}/ridge-ranges.webp`,
        question: "Can you change our opening hours for January?",
        from: "Zenith Digital",
        answer: "Done, it's live. We updated your Google listing too.",
      },
    },
  },

  /**
   * Three rows in the homepage's own cards (CaseStudies.tsx). "with MOD Digital"
   * stays in the labels: those results come from ads plus our pages, not from
   * search work.
   */
  results: {
    heading: "Real clients. Real numbers.",
    intro: "Sales, bookings and being found. That's what a website is for.",
    panelImage: caseStudies.panelImage,
    items: [
      {
        ...study("belistria"),
        // First because it's the only one of the three on this kind of package.
        title: "This package in real life: a new website, then monthly work on Google and AI search",
        /**
         * Approved by the client (owner, 30 Dec 2026). Google Search Console,
         * belistria.eu, 1 October to 27 December: shown 3,543 times in 2025 and
         * 13,989 in 2026, clicked 136 times and 199. The older figures on other
         * pages (257%, the AI visibility scores) don't belong here.
         */
        stats: [
          { value: "Almost 4x", label: "Times shown on Google, year on year" },
          { value: "+46%", label: "Clicks from Google, year on year" },
        ],
      },
      {
        ...study("scottish-luxury-experience"),
        title: "The website behind luxury trips across Scotland, live in four weeks",
        stats: [
          { value: "$521k", label: "Booked trips in 7 months, with ads by MOD Digital" },
          { value: "48x", label: "Return on ad spend" },
        ],
      },
      {
        client: "Hunting Brook Gardens",
        slug: "hunting-brook-gardens",
        // No logo in the repo, so the card writes the name.
        logo: "",
        thumb: "/portfolio-blocky/hunting-brook-gardens.webp",
        liveUrl: "",
        title: "The landing pages that sell Jimi Blake's garden courses and events",
        stats: [
          { value: "€140k", label: "Course and event sales, with ads by MOD Digital" },
          { value: "7+", label: "Landing pages built" },
        ],
      },
    ],
    more: [
      { value: "€1M+", label: "in client campaign sales, on pages we built", by: "With MOD Digital" },
      { value: "10+", label: "ISO projects closed since launch", by: "Genroks AI" },
      { value: "3 weeks", label: "from kickoff to a live 10-page website", by: "Knode AI" },
    ],
    source: "Bel'Istria figures: Google Search Console, 1\u00a0October to 27\u00a0December, 2026 against 2025.",
  },

  /** The videos, then the written ones. The words are content/testimonials-data.ts's; `n` keeps the first n sentences. */
  clients: {
    heading: "Don't take our word for it.",
    headingEnd: "Press play.",
    /** Ice at night, AI-generated. */
    image: "/home/ice-night.webp",
    /** `pick`: which sentence of the quote stands under the video. */
    videos: [
      { id: "jack-shorrock", pick: 1 },
      { id: "flynn-blackie", pick: 1 },
      { id: "john-smyth", pick: 0 },
    ],
    written: {
      heading: "And in writing",
      label: "Written testimonials, row",
      rows: [
        [
          { id: "uros-stanimirovic", n: 2 },
          { id: "jim-steele", n: 1 },
          { id: "marko-georgievski", n: 1 },
          { id: "ben-hall" },
          { id: "anna-magyulan", n: 2 },
          { id: "bates-green", n: 1 },
          { id: "les-marie", n: 1 },
          { id: "erin-camp" },
        ],
        [
          { id: "ivan-belobrajdic" },
          { id: "david-connel" },
          { id: "ivana-lesevic", n: 2 },
          { id: "nick-timaskovs" },
          { id: "evy-hansen", n: 2 },
          { id: "traci-alexander", n: 1 },
          { id: "joshua-christopher", n: 1 },
          { id: "blake-bowles", n: 1 },
        ],
      ] as { id: string; n?: number }[][],
      link: { label: "Read all the testimonials", href: "/testimonials" },
    },
    cta: { label: "I want this for my business", href: `#${BOOK_ID}` },
  },

  /** One step per camp on the mountain (SixMonths.tsx). `published` counts what we publish, never rankings. */
  climb: {
    heading: [`Your first ${months} months,`, "mapped out"],
    line: "What we do at each step, and what you can expect from it.",
    note: `How fast it moves depends on your market. If you have no results after month ${checked}, we work for free until you do.`,
    image: `${pictures}/route-ranges.webp`,
    counter: { label: "New pages and articles live", none: "From month 2" },
    expect: "What you can expect",
    steps: [
      {
        when: `First ${ascent.delivery}`,
        title: "We plan, write, design and build",
        body: "We agree the pages with you first, then write and design them.",
        expect: "You see it early and tell us what to change",
        published: 0,
      },
      {
        when: `Day ${parseInt(ascent.delivery, 10)}`,
        title: "Your new website goes live",
        body: `Up to ${ascent.pages} pages, set up to be found on Google and in AI answers.`,
        expect: "A site that's ready to take enquiries",
        published: 0,
      },
      {
        when: "Month 2",
        title: "The search work starts",
        body: `Your first ${publishedBy(2)} new pages and articles go live, and we start tracking AI answers.`,
        expect: "New pages start showing up on Google",
        published: publishedBy(2),
      },
      {
        when: "Month 4",
        title: "It adds up",
        body: `${publishedBy(4)} new pages for buyers to land on, and your older ones get better too.`,
        expect: "First leads from search can start coming in",
        published: publishedBy(4),
      },
      {
        when: `Month ${months}`,
        title: `${publishedBy(months)} new ways to find you`,
        body: `We check your ${agreed} searches together, and go through what moved and what comes next.`,
        expect: "You see which pages bring people in",
        published: publishedBy(months),
      },
      {
        when: `After month ${months}`,
        title: "The website is yours",
        body: "Carry on month to month, or stop with 30 days' notice.",
        expect: "You decide what happens next",
        published: publishedBy(months),
      },
    ],
  },

  /** Two windows right before the price. `instead` is where to go, or why, on a line of its own. */
  fit: {
    heading: "Is this for you?",
    /** Dark snow, as behind the hero's window. AI-generated. */
    image: "/book-a-call/snow-night.webp",
    good: {
      label: "You're a great fit if",
      points: [
        { icon: "search", text: "People search for what you sell" },
        { icon: "handshake", text: "One new client is worth good money to you" },
        { icon: "calendar", text: "You have room for more work" },
        { icon: "clipboard", text: "You want it done for you, not one more thing to learn" },
        { icon: "clock", text: `You can give it ${months} months` },
      ],
    },
    not: {
      label: "It's not for you if",
      points: [
        { text: "You need leads this week", instead: "Ads are faster, and we run those too" },
        { text: "You only need a website", instead: `That's ${zenith.name}, ${zenith.price} once` },
        { text: "You want to be number one on Google next month", instead: "Nobody can sell you that" },
        { text: "Nobody searches for what you sell yet" },
        { text: "You're looking for the cheapest option" },
      ],
    },
  },

  goodbye: {
    lead: "Say goodbye to",
    items: [
      "a website nobody visits",
      "a big bill upfront",
      "writing it all yourself",
      "a site that never changes",
      "reports you can't read",
    ],
  },

  pricing: {
    heading: ["Website and search work.", "One monthly price."],
    /** Never the six-month total here: only the monthly price and the minimum (owner, 30 Dec 2026). */
    line: "No big website bill upfront. What\u00a0is\u00a0one new client worth to you?",
    /** Cracked ice, close to black. AI-generated. */
    image: "/home/glacier-dark.webp",
    main: {
      name: ascent.name,
      line: "A new website, then monthly work to get it found.",
      price: ascent.price,
      per: ascent.per,
      under: `Website included. ${months}-month minimum.`,
      cta: book,
      /** Short on purpose (owner, 30 Dec 2026). The whole list is in "Everything it takes" and on /pricing. */
      lists: [
        { title: "Your website", points: [`Up to ${ascent.pages} pages`, `Live in ${ascent.delivery}`, "Domain and hosting"] },
        {
          title: "Then, every month",
          points: [`${PER_MONTH} new pages and articles`, "SEO and AI search tracking", "Report and website support"],
        },
      ],
      note: { title: `The website alone is ${zenith.price}`, body: `Here it's included, and yours after month ${months}.` },
    },
    side: {
      /** What its button picks in the message form. Without one it's a plain link. */
      plan: "keep" as string | undefined,
      name: "Already have a website?",
      line: "Get the monthly work on its own.",
      price: monthlyWorkOnly.price,
      per: monthlyWorkOnly.per,
      under: `${keepMonths}-month minimum.`,
      cta: { label: "Ask about this plan", href: `#${BOOK_ID}` },
      lists: [
        { title: "Every month", points: [`${PER_MONTH} new pages and articles`, "SEO and AI search tracking", "Monthly report"] },
      ],
      note: { title: "Not sure which one?", body: "We'll tell you on the call." },
    },
    terms: [
      { title: "If you leave early", body: "The months left in your minimum are due." },
      { title: `After month ${months}`, body: "Stop with 30 days' notice. The domain and hosting move to you." },
      { title: "What's extra", body: "Only ads, paid from your own ad account." },
    ],
  },

  /** Everything in the package, under its price (Included.tsx). The website that comes with it is The Zenith, audit included. */
  included: {
    heading: ["All of this,", `for ${ascent.price} ${ascent.per}`],
    region: "What you get",
    prev: "Previous parts of the package",
    next: "Next parts of the package",
    /** What comes at the start, then what comes every month. One line each, so the titles line up. */
    items: [
      { icon: "responsive", title: "A new website", body: `Up to ${ascent.pages} pages, worth ${zenith.price}.` },
      { icon: "pen", title: "Every word written", body: "You check it, we change it." },
      { icon: "form", title: "Forms and bookings", body: "Every enquiry lands in your inbox." },
      { icon: "globe", title: "Domain and hosting", body: "Paid for, and set up for you." },
      { icon: "map-pin", title: "Google Business Profile audit", body: "What to fix so more people call you." },
      { icon: "search", title: "Your search plan", body: `The ${agreed} searches you want to show up for.` },
      { icon: "file-text", title: `${PER_MONTH} new pages and articles`, body: "Written and published every month." },
      { icon: "refresh-cw", title: "Better existing pages", body: "The ones you have keep improving." },
      { icon: "gauge", title: "Technical SEO", body: "Speed, errors and indexing, handled." },
      { icon: "sparkles", title: "AI search tracking", body: "See if ChatGPT names you." },
      { icon: "chart", title: "A clear report", body: "What we did and what moved, monthly." },
      { icon: "support", title: "Website support", body: "Need a change? Just ask us." },
    ],
  },

  /** What we do if it doesn't work (PageOneGuarantee.tsx). The searches in the window are a made-up bookkeeper's. */
  guarantee: {
    heading: [`No results by month ${checked}?`, "We work for free until there are."],
    line: `A result means ${aResult}. You choose them with us, and people really search for them. If they aren't there, you stop paying and we keep working until they are.`,
    cta: book,
    /** Snow at dusk, as on the audit page's "Audit performed by" card. AI-generated. */
    image: "/free-audit/snow-ridges.webp",
    check: {
      alt: `An example check after month ${checked}: only 2 of ${agreed} agreed searches are on Google's first page, so month ${checked + 1} costs nothing`,
      title: `Checked after month ${checked}`,
      example: "Example",
      rows: [
        { search: "bookkeeper near me", page: 1 },
        { search: "bookkeeper cost", page: 1 },
        { search: "help with VAT return", page: 2 },
      ],
      more: `And ${agreed - 3} more, not on page one yet`,
      next: `Month ${checked + 1}`,
      why: `2 of ${agreed} on page one`,
      price: ascent.price,
      free: "€0",
    },
    terms: {
      text: `Comes with ${ascent.name}. It counts when your ${months} payments are made and we could publish the work we planned.`,
      label: "Read the terms",
      href: "/terms",
    },
  },

  promise: {
    title: "What we promise, and what nobody can",
    ours: [
      `Your website live in ${ascent.delivery}, ${onceWeHave}`,
      `${PER_MONTH} new pages and articles every month after launch`,
      `No results by month ${checked}? We work for free until there are`,
    ],
    nobody:
      "Nobody controls Google or ChatGPT, so nobody can promise you the number one spot. What we can promise is that you won't pay while you wait.",
  },

  /** The schema on the page is built from these, so the two always match. */
  faq: {
    heading: ["Before you book,", "you're probably asking"],
    ctas: [],
    items: [
      {
        q: `Why not just pay ${zenith.price} for the website?`,
        a: `If you only need a website, do that. ${ascent.name} costs ${money(work)} more over ${months} months and adds the work that helps people find it: ${publishedBy(months)} new pages and articles by month ${months}, better existing pages, technical SEO, AI search tracking and a monthly report.`,
      },
      {
        q: "Why not hire a web designer and an SEO agency?",
        a: "You can. Then you have two companies and two bills, and when it isn't working, each can point at the other. We build the website and do the monthly work, so there's one team to ask.",
      },
      {
        q: "How long until I see results?",
        a: `Months, not weeks. Your website goes live in ${ascent.delivery} and the monthly work starts then. On competitive searches, movement typically takes three to six months.`,
      },
      {
        q: `What if there are no results after month ${checked}?`,
        a: `Then we work for free. In your first month you choose ${agreed} searches with us, in writing. They have to be ones people really search for. If fewer than ${atLeast} of them are on Google's first page after month ${checked}, you stop paying and the monthly work goes on until they are. It comes with ${ascent.name}, once your ${months} payments are made and we could publish the work we planned.`,
      },
      {
        q: "What is AI search?",
        a: "It's when someone asks ChatGPT, Gemini, Perplexity or Google a question and gets an answer instead of a list of links. Those answers name only a few businesses. We write your pages so these tools can tell what you do, where and for whom.",
      },
      {
        q: "What if I want to stop?",
        a: `Before month ${months}, the remaining months of the minimum are due. After that you can stop with 30 days' notice. The website is yours, and we transfer the domain and hosting to you. From then on you pay for those yourself.`,
      },
      {
        q: "How much work is it for me?",
        a: "Very little. We ask about your business at the start, because you know it best. Then we plan, write and publish it all, and you tell us what to change.",
      },
      {
        q: "How much does a website with SEO cost?",
        a: `With us, ${ascent.price} ${ascent.per}. That covers a new website of up to ${ascent.pages} pages, the monthly SEO work, and your domain and hosting. The minimum is ${months} months, so ${money(total)} in total, with no website fee upfront. If you already have a website, the monthly work on its own is ${monthlyWorkOnly.price} ${monthlyWorkOnly.per}.`,
      },
      {
        q: "Are Google Ads included?",
        a: "No. We run Google and Meta ads too, and quote them separately.",
      },
    ],
  },

  booking: {
    heading: ["Pick a time.", "See where you stand."],
    line: "In a free 20-minute call, you'll see:",
    /** Said to them before they book, so check these before every call. */
    learn: [
      { icon: "search", text: "Where you show up today" },
      { icon: "users", text: "Who shows up instead" },
      { icon: "compass", text: "What we'd do first" },
    ],
    image: `${pictures}/climb-summit.webp`,
    call: {
      title: "Book a call",
      line: "20 minutes on Google Meet, with Pavle.",
      /** "{day}" and "{time}" are the visitor's choice. */
      confirm: "Book {day} at {time}",
      times: "Open times",
    },
    message: {
      image: "/book-a-call/snow-night.webp",
      title: "Rather leave a message?",
      line: "Fill this in and we'll reply the same day.",
      plan: {
        label: "Which plan",
        none: "Choose one",
        /** `keep` is what "Ask about this plan" picks. */
        options: [
          { id: "ascent", label: ascent.name, price: `${ascent.price} ${ascent.per}` },
          { id: "keep", label: "I already have a website", price: `${monthlyWorkOnly.price} ${monthlyWorkOnly.per}` },
          { id: "unsure", label: "Not sure yet", price: "" },
        ],
      },
      message: { label: "How can we help?", placeholder: "What you do, and what you'd like more of." },
      success: "Got it. We'll reply to the email address you gave us, the same day.",
      submit: "Send message",
    },
    ticks: ["No obligation", "Same-day proposal", "Fixed price"],
    audit: { text: "Not ready to talk?", label: "Get a free website audit", href: "/free-website-audit" },
  },

  /** Phones only, once the hero is gone (PriceBar.tsx). */
  bar: { price: `${ascent.price} ${ascent.per}`, note: "website included", cta: book },
};

/** For the pages that point here: the price of keeping your own website, said once. */
export const keepYourWebsite = {
  text: packageSentences.monthlyWorkOnly,
  link: { label: "Need a new website too?", href: websiteAndSeoPath },
};
