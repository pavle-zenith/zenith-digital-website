import { websiteInAWeekPath, websitePackage } from "../packages";
import type { CtaLink } from "@/lib/types";
import type { ServicePageContent } from "./types";

/**
 * /services/landing-pages
 * Targets: landing page design agency · wix landing page · campaign landing
 * pages.
 *
 * Owner, 29 Dec 2026: €399 for one page, €299 more for a second, and two is the
 * most. Three or more is a website: Website in a week (content/packages.ts).
 * Included: the copy, the design, one form that emails the client, conversion
 * tracking for Google and Meta and 1 round of revisions. CRM, booking tools and
 * extra page versions are quoted separately. `landingPrices` below is the one
 * place those numbers live; the calculator, the feed and the FAQs read it. The
 * partner rate is in content/partnerships.ts.
 *
 * Testimonial note: the handoff asked for a second Flynn pull here, but there
 * is only one real Flynn quote on record and page 3 uses it. Rather than split
 * or reword a client's actual words, this page carries John Smyth's real quote,
 * which also matches the agency-overflow buyer named in `whoFor`.
 */

const ctas: CtaLink[] = [
  { label: "Book a call", href: "/book-a-call", variant: "primary" },
  {
    label: "Free website audit",
    href: "/free-website-audit",
    variant: "secondary",
  },
];

const week = websitePackage("week");

/** Landing page prices (owner, 29 Dec 2026). Amounts in EUR. */
export const landingPrices = {
  first: 399,
  second: 299,
  /** 3 or more pages is a website: Website in a week covers up to 5. */
  maxPages: 2,
} as const;

const price = `€${landingPrices.first}`;
const secondPrice = `€${landingPrices.second}`;

/** The price in one sentence, for the FAQs across the site. */
export const landingSentence = `A landing page is ${price}, plus ${secondPrice} for a second.`;
/** Where three or more pages go. */
const threeOrMore = `For three or more, ${week.name} covers up to ${week.pages} pages for ${week.price}`;

/** The turnaround: the hero chip and the In short read it. */
const liveIn = "Live in about a week";

export const landingPages: ServicePageContent = {
  slug: "landing-pages",
  publish: true,
  updated: "2026-12-30",
  seo: {
    // "In a week" belongs to Website in a week's page (owner, 30 Dec 2026).
    title: `Wix Landing Page Design, ${price} | Zenith Digital`,
    description:
      "Conversion-first Wix landing pages designed, written, and live in about a week, for €399. 15+ built for MOD Digital's campaigns.",
  },

  hero: {
    name: "Landing pages",
    h1: "Landing pages built to convert the traffic you're already paying for",
    subhead:
      "Conversion-first campaign pages designed, written, and live in about a week. 15+ built for MOD Digital's campaigns, driving €1M+ in client revenue.",
    chips: [
      "15+ campaign pages for MOD",
      "€1M+ campaign revenue",
      liveIn,
    ],
    ctas,
  },

  inShort: `Zenith Digital designs and builds campaign landing pages in Wix Studio, copy included, for businesses running paid ads, with each page's headline matched to the ad that sends the traffic. A page goes ${liveIn.toLowerCase()} from the brief, with its form and conversion tracking tested before launch. Prices are fixed: ${price} for one page, plus ${secondPrice} for a second. ${threeOrMore}.`,

  whoFor: {
    heading: "Who needs a dedicated page",
    intro:
      "If any of these describe your current setup, a campaign page will out-earn the homepage you're pointing at now.",
    items: [
      {
        title: "Your ads point at the homepage",
        body: "The ad promised one specific thing and the page that opens offers eleven. Visitors who clicked with intent land somewhere general and have to hunt for what brought them there.",
        anim: "ad-mismatch",
        card: {
          label: "Ad destination",
          value: "Homepage",
          valueNote: "Eleven offers, one promise",
          rows: [
            { text: "The ad promised one specific thing", state: "warn" },
            { text: "Visitors hunt for what brought them there", state: "bad" },
            { text: "The intent is there on arrival", state: "good" },
          ],
        },
      },
      {
        title: "You're launching an offer or a campaign",
        body: "A new product, a seasonal push, a webinar, or a lead magnet. It needs a page of its own with a single argument, and it needs it before the campaign date, not after.",
        anim: "campaign-date",
        card: {
          label: "Campaign date",
          value: "Fixed",
          valueNote: "The page has to exist before it",
          rows: [
            { text: "A launch, a seasonal push, or a webinar", state: "warn" },
            { text: "Needs a single argument, not a menu", state: "warn" },
            { text: "The offer itself is decided", state: "good" },
          ],
        },
      },
      {
        title: "You're an agency short on build capacity",
        body: "Client campaigns are booked and the build queue is full. We produce pages under your brand at partner rates, which is covered properly on the partnerships page.",
        anim: "build-queue",
        card: {
          label: "Build queue",
          value: "Full",
          valueNote: "Client campaigns already booked",
          rows: [
            { text: "More demand than production capacity", state: "warn" },
            { text: "Pages produced under your brand", state: "good" },
            {
              text: "Partner rates, covered on the partnerships page",
              state: "good",
            },
          ],
        },
      },
    ],
  },
  stakes: {
    heading: "What the homepage is costing your campaigns",
    intro:
      "If ads are running, you already own this problem. The only question is its size.",
    items: [
      {
        icon: "card",
        title: "You're already paying for the traffic",
        body: "The click costs the same whether it lands on a page built to convert it or on your homepage. The only variable is how much of what you bought you keep.",
      },
      {
        icon: "split",
        title: "A homepage introduces, it doesn't close",
        body: "Every campaign click that lands on a general-purpose page has to find its own way to the offer it clicked for. Most don't, and the platform charges you for them anyway.",
      },
      {
        icon: "gauge",
        title: "Mismatch is fined at both ends",
        body: "Ad platforms reward pages that match the ad with cheaper clicks and better placement. A mismatched page pays more per click and converts fewer of them. Same budget, twice the penalty.",
      },
    ],
  },

  outcomes: {
    heading: "What a dedicated page does for the campaign",
    intro:
      "Same ads, same budget, same audience. The page is the only variable that changes.",
    items: [
      {
        title: "You keep more of the traffic you already bought",
        body: "The click costs what it costs whether it lands somewhere built to convert it or on a homepage offering eleven other things. This is the cheapest lever in the whole campaign, and it's usually the one nobody pulled.",
        image: "/portfolio/knode.jpg",
        imageAlt: "The Knode AI site",
      },
      {
        title: "The campaign launches on its date",
        body: "About a week from brief to live means the page is ready before the ads are, rather than the ads waiting or running to a placeholder. Campaign calendars stop bending around the build queue.",
        image: "/portfolio/fortlauderdale.jpg",
        imageAlt: "The FoxStays dock rental site",
      },
      {
        title: "Every offer gets its own argument",
        body: "One page, one promise, matched to the ad that sent them. Visitors stop having to work out which part of your business the thing they clicked on lives in.",
        image: "/services/web-design.webp",
        imageAlt: "The ATW Trucking site",
      },
      {
        title: "Testing stops being a project",
        body: "A new headline or offer is a duplicated page and a swapped block, not a rebuild. Extra versions are quoted separately, so you pay only for the tests you run.",
        image: "/portfolio/scottishluxury.jpg",
        imageAlt: "The Scottish Luxury Experience site",
      },
    ],
  },

  included: {
    heading: "What you get",
    intro:
      "Six things, one fixed price. There's no separate copy invoice at the end.",
    items: [
      {
        icon: "type",
        title: "Copy written for you",
        group: "Copy & design",
        body: "Written around one action, in the order a sceptical visitor needs it: the promise, the proof, the objection handling, then the ask. Headline language matched to the ad that sent them.",
      },
      {
        icon: "palette",
        title: "Design matched to your brand",
        group: "Copy & design",
        body: "Built to look like it belongs to your business, not to a page builder. Existing brand assets are used where they exist, and where they don't we work from the site you already have.",
      },
      {
        icon: "gauge",
        title: "Build and speed pass",
        group: "Build & form",
        body: "Assembled in Wix Studio and compressed hard. Paid traffic is the least patient traffic you buy, and a page that loads slowly wastes the click before anyone reads it.",
      },
      {
        icon: "mail",
        title: "One form that emails you",
        group: "Build & form",
        body: "Every enquiry lands in your inbox the moment it's sent, tested with real submissions before the page goes live. Need it in a CRM or a booking tool as well? That's quoted separately.",
      },
      {
        icon: "chart",
        title: "Conversion tracking for Google and Meta",
        group: "Track & refine",
        body: "Set up and tested so the campaign can optimise against actual leads instead of clicks, and so you can see which section people stop at.",
      },
      {
        icon: "pen",
        title: "1 round of revisions",
        group: "Track & refine",
        body: "You see the page before it goes live and send your changes in one go. We make them, then it launches. You've already signed off the copy and layout by then, so the changes stay small.",
      },
    ],
  },

  process: {
    heading: "One week, day by day",
    intro:
      "The whole point of this service is speed, so the timeline is published in days rather than phases.",
    image: "/services/landing-pages.webp",
    imageAlt: "A campaign page built for Hunting Brook Gardens, top to bottom",
    cta: { label: "Book a call", href: "/book-a-call", variant: "primary" },
    steps: [
      {
        title: "Brief",
        focus: ["The offer", "Traffic source", "What counts as a conversion"],
        duration: "Day 1",
        body: "Thirty minutes on the offer, the audience, the traffic source, and what counts as a conversion. If you have ad copy already, we work backward from it.",
      },
      {
        title: "Copy and wireframe",
        focus: ["Conversion copy", "Greyscale layout", "Your sign-off"],
        duration: "Days 2 to 3",
        body: "The argument gets written and laid out in greyscale for your sign-off. Changing the pitch is cheap here and expensive once it's designed.",
      },
      {
        title: "Design and build",
        focus: ["Wix Studio build", "Your form", "Speed pass"],
        duration: "Days 4 to 6",
        body: "Designed and built straight into Wix Studio on a live staging URL, with your form connected and the speed pass done as part of the build.",
      },
      {
        title: "Live and tracked",
        focus: ["Your domain", "Tracking verified", "Traffic the same day"],
        duration: "Day 7",
        body: "Published on your domain with tracking verified end to end. You send traffic the same day and see conversions attributed correctly from the first click.",
      },
    ],
  },

  // Case-study rows: four per page, each with real stats and a distinct
  // client voice (see the wix-studio page's note). Katie Hailey returns
  // once a quote from her is on record.
  workSlugs: ["mod-digital", "knode-ai", "belistria", "just-stay"],

  pricing: {
    heading: "What a landing page costs",
    from: price,
    fromNote: `for one page, plus ${secondPrice} for a second`,
    ownPrice: { timeline: "About a week" },
    note: `Two pages is the most we build this way. ${threeOrMore}. Agencies reselling under their own brand pay the partner rate on the partnerships page instead.`,
    drivers: [
      {
        title: `A second page (${secondPrice})`,
        body: "A second page shares the first one's design, so it costs less.",
      },
      {
        title: "CRM or booking tools (quoted)",
        body: "The form emails you. Sending enquiries to a CRM or a booking calendar as well is quoted separately.",
      },
      {
        title: "Extra page versions (quoted)",
        body: "More than one version of a page, to test a headline or an offer, is quoted separately.",
      },
    ],
    cta: {
      label: "Brief a landing page",
      href: "/book-a-call",
      variant: "primary",
    },
    ctaSecondary: {
      label: "Partner rates for agencies",
      href: "/partnerships",
      variant: "secondary",
    },
  },

  unique: {
    kind: "explainer",
    heading: "Why campaign traffic converts on a page of its own",
    intro:
      "The homepage and the landing page are answering different questions, which is why sending paid clicks to the first one leaks money.",
    left: {
      title: "A homepage introduces the company",
      body: "It has to serve everyone at once: the buyer comparing options, the candidate reading about the team, the existing client hunting for a phone number. So it opens with who you are, offers a navigation bar full of exits, and asks for several different things. That's the correct job for organic visitors who arrived curious. It's the wrong job for someone who clicked a specific promise thirty seconds ago.",
    },
    right: {
      title: "A landing page closes one argument",
      body: "It repeats the exact promise from the ad in the first line, so the visitor knows immediately they're in the right place. It removes the navigation, because every other link is a way to leave. It carries one call to action, repeated, and orders proof to answer objections in the sequence they occur. Fewer choices, one path, and every section pushing the same way.",
    },
    closing:
      "Three things do most of the work: message match between ad and headline, a single action instead of a menu, and a page fast enough that the click isn't wasted before it renders. None of them require a bigger budget, only a page built for the job.",
  },

  faq: {
    heading: ["Landing pages,", "answered quickly"],
    subhead: "Fittingly, given the whole service is measured in days.",
    ctas,
    items: [
      {
        q: "How fast can a landing page go live?",
        a: "About a week from brief to live, and that's the working timeline rather than a best case. Day one is the brief, days two and three are copy and wireframe, days four to six are design and build, and day seven is launch with tracking verified.",
      },
      {
        q: "What does a landing page cost?",
        a: `${price} for one page, plus ${secondPrice} for a second. That covers the copy, the design, one form that emails you, conversion tracking for Google and Meta, and 1 round of revisions. CRM, booking tools and extra page versions are quoted separately. Agencies reselling under their own brand pay the partner rate listed on the partnerships page.`,
      },
      {
        q: "Do you write the copy?",
        a: "Yes, and it's included rather than an add-on. If your team already has the messaging, we'll build around it instead, which takes a day out of the timeline.",
      },
      {
        q: "Can it live on my existing domain?",
        a: "Yes. Most pages go live as a path on your main domain, which keeps the domain authority and the tracking in one place. A subdomain or a separate domain also works if the campaign calls for it.",
      },
      {
        q: "Do you A/B test?",
        a: "The page is built so that testing a new headline or offer means duplicating it and swapping one block. Extra versions are quoted separately. Running and reading the tests can sit inside a campaign engagement, or your team can run them.",
      },
      {
        q: "What if I need three or more?",
        a: `Then a small website is the better buy. ${week.name} covers up to ${week.pages} pages for ${week.price}, live ${week.delivery} after we have your answers and photos. Agencies running page after page for clients, like MOD Digital with 15+ so far, work with us as partners instead.`,
      },
    ],
  },

  related: {
    heading: "Related services",
    items: [
      {
        label: "SEO, AEO & PPC",
        href: "/services/seo-aeo-ppc",
        image: "/services/seo-aeo.webp",
        desc: "The campaigns that send traffic to the page, managed alongside it.",
      },
      {
        label: week.name,
        href: websiteInAWeekPath,
        image: "/services/web-design.webp",
        desc: `Need three pages or more? Get a whole website of up to ${week.pages} for ${week.price}.`,
      },
      {
        label: "White-label for agencies",
        href: "/partnerships",
        desc: "Partner pricing, unbranded deliverables, and a dedicated channel.",
      },
    ],
  },

  finalCta: {
    heading: ["Stop paying for clicks", "that land nowhere"],
    paragraph:
      "Tell us the offer and where the traffic comes from. We'll tell you what the page needs and what it costs, on a 20-minute call.",
    cta: { label: "Book a call", href: "/book-a-call" },
    ctaSecondary: { label: "Free website audit", href: "/free-website-audit" },
  },

  schema: {
    description:
      "Conversion-first campaign landing page design and build on Wix Studio. Copy, design, one form that emails you, conversion tracking for Google and Meta, and 1 round of revisions, live in about a week.",
    priceFrom: String(landingPrices.first),
  },
};

/**
 * The landing page as a package, for /pricing, /llm-info and the calculator.
 * Built from this page's own fields so no price, timeline or inclusion is
 * restated: the price and its note from `pricing`, the timeline from the hero
 * chip, the features from `included`, the summary from the hero subhead's
 * first sentence.
 */
const landingTimeline = landingPages.hero.chips.find((c) => /week/i.test(c));

export const landingPackage = {
  name: "Landing page",
  icon: "split",
  summary: `${landingPages.hero.subhead.split(". ")[0]}.`,
  price: landingPages.pricing.from ?? "",
  priceNote: landingPages.pricing.fromNote ?? "",
  timeline: landingTimeline ?? "",
  features: landingPages.included.items.map((item) => item.title),
};
