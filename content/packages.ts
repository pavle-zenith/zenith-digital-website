import { COST_CALCULATOR_PATH } from "./tools/status";

/**
 * The three website packages (owner's brief, 29 Dec 2026), and the only place
 * their names, prices and contents are written. The homepage, /pricing, the cost
 * calculator, the service, industry and comparison pages, the schema and the
 * text files for AI all read them from here.
 *
 * In order: the recommended one (The Search Ascent), its neighbour, the small
 * one. A file of its own, with no other page's content in it, so anything can
 * import it without going round in a circle. The guarantee isn't here on
 * purpose: nothing about it may reach a visitor while it's off
 * (content/guarantee.ts).
 */
export type PackageId = "week" | "zenith" | "ascent";

/** The Search Ascent's own page, which its card leads to. */
export const websiteAndSeoPath = "/services/website-and-seo";
/** Website in a week's. */
export const websiteInAWeekPath = "/services/website-in-a-week";

export const packages = {
  heading: "Three ways to get a website, each at a fixed price",
  intro: "Pay once or pay monthly. Either way, you know the price before we start.",
  badge: "Recommended",
  /** The lead's scene, AI-generated: never caption it as a real climb or place. The
      still is the video's first frame. A changed file needs a new name. */
  scene: { still: "/home/search-ascent-loop.webp", video: "/home/search-ascent-loop.mp4" },
  /** The Zenith's, still and dark. */
  night: "/home/peak-night.webp",
  /** The ice behind the whole section. AI-generated too. */
  ground: "/home/ice-night.webp",
  /** Phones fold the two other lists behind this. */
  toggle: "What's included",
  items: [
    {
      id: "ascent" as PackageId,
      icon: "chart",
      name: "The Search Ascent",
      // The owner's line, word for word. It goes with the name wherever the name
      // first appears on a page.
      lead: "A new website, then monthly work on Google and AI search.",
      price: "€590",
      per: "a month",
      terms: "6-month minimum, paid monthly",
      /** The website that comes with it is The Zenith: same pages, same 30 days (owner, 30 Dec 2026). */
      pages: 12,
      delivery: "30 days",
      /** Said before the list: the website that comes with it. */
      included: {
        title: "Your €2,350 website is included.",
        // Domain and hosting come with this package only (owner, 30 Dec 2026). When a client
        // stops after the minimum we transfer both to them, and they pay from then on.
        body: "No website fee upfront, domain and hosting included, and it's yours after month 6.",
        then: "Then, every month:",
      } as { title: string; body: string; then: string } | null,
      list: [
        "4 new SEO pages and blog articles, written and published for you",
        "Your existing pages improved",
        "AI search tracking",
        "Technical SEO",
        "A monthly report",
        "Website support",
      ],
      /** A package with a page of its own: that's its main button, and the call comes second. */
      page: { label: "See how it works", href: websiteAndSeoPath } as { label: string; href: string } | null,
      cta: { label: "Book a call", href: "/book-a-call" },
    },
    {
      id: "zenith" as PackageId,
      icon: "mountain",
      name: "The Zenith",
      lead: "A website that gets you chosen over your competitors. Planned, written, designed and built for you in 30 days.",
      price: "€2,350",
      per: "one-time",
      terms: "50% to start, 50% at launch",
      pages: 12,
      delivery: "30 days",
      included: null as { title: string; body: string; then: string } | null,
      list: [
        "Up to 12 pages, planned around what your buyers search for",
        "Every word written for you",
        "Set up to be found on Google and in AI answers",
        "Bookings, forms and automations connected",
        "Easy to edit yourself, no developer needed",
        "Google Business Profile audit",
        "3 rounds of revisions",
        "30 days of free support",
        "You own everything",
      ],
      page: null as { label: string; href: string } | null,
      cta: { label: "Book a call", href: "/book-a-call" },
    },
    {
      id: "week" as PackageId,
      icon: "calendar",
      name: "Website in a week",
      lead: "A proper website for your business, written for you and live in a week.",
      price: "€750",
      per: "one-time",
      terms: "Paid upfront",
      pages: 5,
      delivery: "7 days",
      included: null as { title: string; body: string; then: string } | null,
      list: [
        "Up to 5 pages, on Wix Studio or custom built",
        "Every word written from one short form you fill in",
        "Live in 7 days, or you get your money back",
        "A contact form that emails you",
        // On either build: custom ones come with a simple editor for text and images.
        "Easy to edit yourself, no developer needed",
        "Works on every phone",
        "Page titles and descriptions set up for Google and AI search",
        "Google Business Profile audit",
        "2 rounds of revisions",
        "30 days of free support",
      ],
      page: { label: "See how it works", href: websiteInAWeekPath } as { label: string; href: string } | null,
      cta: { label: "Book a call", href: "/book-a-call" },
    },
  ],
  links: [
    { label: "Get a free website audit", href: "/free-website-audit" },
    // Shown once the calculator has a route (Packages.tsx).
    { label: "Estimate your year-one cost", href: COST_CALCULATOR_PATH },
  ],
  whiteLabel: {
    heading: "Agencies: resell our builds under your brand",
    paragraph:
      "White-label production for agencies and freelancers. Unbranded deliverables, NDA, a dedicated point of contact, and partner pricing that protects your margin.",
    ctas: [
      { label: "Explore white-label", href: "/partnerships" },
      { label: "Book a call", href: "/book-a-call" },
    ],
  },
};

export type WebsitePackage = (typeof packages.items)[number];

/**
 * The monthly work without a new website, for people who keep the one they have
 * (owner, 29 Dec 2026). Not a package: it's offered on /services/website-and-seo
 * and /services/seo-aeo-ppc, and never as a fourth card.
 */
export const monthlyWorkOnly = {
  price: "€390",
  per: "a month",
  terms: "3-month minimum, paid monthly",
};

/**
 * The Search Ascent's guarantee (owner, 30 Dec 2026). That package only: we
 * built those websites, so we control what decides the result. `searches` are
 * agreed with the client in the first month; if fewer than `atLeast` of them are
 * on Google's first page after `month`, they pay nothing until they are. Say
 * what counts as a result wherever the guarantee is mentioned in full. The
 * terms are in content/legal.ts and must say the same, and so must content/llms.txt:
 * the numbers in both are typed by hand.
 */
export const pageOneGuarantee = { searches: 10, atLeast: 3, month: 6 };

/**
 * Website in a week's guarantee (owner, 30 Dec 2026): not live in 7 days, and
 * the client gets all of it back and keeps the website. The 7 days start on an
 * agreed Monday, once their answers and photos are in, and stop while we wait
 * for them. `perMonth`: one website at a time, so four starts a month. The terms
 * are in content/legal.ts and must say the same, and so must content/llms.txt.
 */
export const weekGuarantee = { refund: "€750", perMonth: 4 };

/** What a Website in a week client pays for their domain and hosting, together (owner, 30 Dec 2026). llms.txt has it typed by hand. */
export const weekRunningCost = "€120 a year";

/** One package by its id, so no page has to know the order or the name. */
export function websitePackage(id: PackageId): WebsitePackage {
  const found = packages.items.find((p) => p.id === id);
  if (!found) throw new Error(`packages: no "${id}" package`);
  return found;
}

/** "€590 a month", "€2,350 one-time": the price as it's said in one breath. */
export const priceLine = (p: WebsitePackage) => `${p.price} ${p.per}`;

/** "6-month minimum, paid monthly" -> 6. */
export function minimumMonths(terms: string): number {
  const n = Number(terms.match(/(\d+)-month minimum/)?.[1]);
  if (!n) throw new Error(`packages: no minimum term in "${terms}"`);
  return n;
}

/** "€2,350" -> 2350, for schema, the product feed and the calculator. */
export function euros(price: string): number {
  const n = Number(price.replace(/[^\d]/g, ""));
  if (!n) throw new Error(`packages: no euro amount in "${price}"`);
  return n;
}

/**
 * The packages in full sentences, for the short answers and FAQs that AI answers
 * quote. The Search Ascent never goes without its line.
 */
const [ascent, zenith, week] = (["ascent", "zenith", "week"] as const).map(websitePackage);
const lowerFirst = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

export const packageSentences = {
  zenith: `${zenith.name} is ${zenith.price} for up to ${zenith.pages} pages in ${zenith.delivery}, with every word written for you.`,
  week: `${week.name} is ${week.price} for up to ${week.pages} pages, written for you from one short form and live in ${week.delivery}, or you get your money back.`,
  ascent: `${ascent.name} is ${priceLine(ascent)} with a ${minimumMonths(ascent.terms)}-month minimum: ${lowerFirst(ascent.lead)}`,
  monthlyWorkOnly: `If you keep the website you have, the monthly work on its own is ${monthlyWorkOnly.price} ${monthlyWorkOnly.per} with a ${minimumMonths(monthlyWorkOnly.terms)}-month minimum.`,
};
