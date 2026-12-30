import { comparison } from "@/content/home";
import { fx } from "@/content/fx";
import { packageSentences, websiteInAWeekPath, websitePackage } from "@/content/packages";
import { pricingPage } from "@/content/pricing";
import { migrationWhy, websiteMigration } from "@/content/service-pages/website-migration";
import { sServices } from "@/content/services";
import { marketRanges } from "@/content/tools/market";
import { priceBook } from "@/content/tools/price-book";
import { COST_CALCULATOR_PATH } from "@/content/tools/status";
import {
  defaultInput,
  estimate,
  formatPrice,
  money,
  type ExtraKey,
  type Need,
  type PlatformKey,
  RULES,
} from "@/lib/website-cost";

/**
 * /tools/website-cost-calculator: the page's words (cost calculator brief,
 * 20 Nov 2026). No price is typed here either: every figure in the short
 * answer and the FAQ comes from the price book (content/tools/price-book.ts)
 * through the same estimate function the calculator runs, so the prose and
 * the widget can't disagree.
 *
 * `calculatorCopy` crosses to the client island, so it is plain strings.
 */

/** ISO date of the last change to this page's figures. */
export const COST_CALCULATOR_UPDATED = "2026-12-29";

const b = priceBook;

/** A client mockup from the services slider, by its image: no retyped client names. */
function mockup(image: string) {
  const slide = sServices.flatMap((s) => s.slides).find((s) => s.image === image);
  if (!slide) throw new Error(`website-cost: no services slide "${image}"`);
  return { image: slide.image, client: slide.client };
}
const ascent = websitePackage("ascent");
const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

/** "30 days", from the one-time packages' support line. */
const supportDays = websitePackage("week").list.find((l) => /support/i.test(l))?.match(/(\d+ days)/)?.[1] ?? "";
if (!supportDays) throw new Error("website-cost: Website in a week lost its support line");
/**
 * A plan's year exactly as the vendor prices it, for prose: "US$144". (The
 * calculator rounds every figure to 10; the short answer and FAQ quote the
 * vendor's own number.)
 */
const usdYear = (...plans: { perMonth: number }[]) =>
  money(plans.reduce((sum, p) => sum + p.perMonth, 0) * 12, "USD");
const wixYear = usdYear(b.plans.wixBasic);
const yearOf = (platform: PlatformKey, extras: ExtraKey[] = []) =>
  platform === "shopify"
    ? usdYear(b.plans.shopifyBasic)
    : platform === "custom"
      ? usdYear(b.plans.vercelPro, b.plans.sanityFree)
      : usdYear(extras.includes("store") ? b.plans.wixStandard : b.plans.wixBasic);

/* ------------------------------------------------------------------ *
 * The calculator's words (client island)
 * ------------------------------------------------------------------ */

export const calculatorCopy = {
  inputs: {
    heading: "Your website",
    currency: "Currency",
  },
  need: {
    n: "01",
    title: "What you need",
    options: [
      { key: "new", label: "New website" },
      { key: "migration", label: "Migration" },
      { key: "landing", label: "Landing page" },
    ] satisfies { key: Need; label: string }[],
  },
  pages: {
    n: "02",
    title: "Pages",
    landingTitle: "Landing pages",
    one: "page",
    many: "pages",
    fewer: "Fewer pages",
    more: "More pages",
    /** "4 or more pages is a website: Website in a week covers up to 5." */
    switchedPages: `${b.landing.maxPages + 1} or more pages is a website: ${b.week.name} covers up to ${b.week.pages}.`,
    switchedExtra: "A blog or an online store needs a website, so this is now a new website.",
    over: `Over ${b.zenith.pages} pages is scoped on the call.`,
  },
  platform: {
    n: "03",
    title: "Platform",
    options: [
      { key: "wix", label: "Wix Studio" },
      { key: "custom", label: "Custom code" },
      { key: "shopify", label: "Shopify" },
    ] satisfies { key: PlatformKey; label: string }[],
    hint: `Same prices on Wix Studio and custom code. Shopify starts at ${b.zenith.name}.`,
  },
  extras: {
    n: "04",
    title: "Extras",
    // Notes show only under a ticked extra.
    items: [
      { key: "cms", label: "Blog, or pages you add yourself", note: "New posts and pages, added without a developer" },
      {
        key: "integrations",
        label: "Integrations and automations",
        note: "CRM, booking and email, connected to the tools you already use",
      },
      {
        key: "copy",
        label: "Copywriting, planned around what buyers search for",
        note: "Every word written for you",
      },
      { key: "store", label: "Online store", note: `Up to ${RULES.storeProducts} products in ${b.zenith.name}` },
      { key: "languages", label: "Multiple languages", note: "Scoped on the call" },
    ] as { key: ExtraKey; label: string; note: string }[],
    products: "Products",
    productsOver: `Over ${RULES.storeProducts} products is scoped on the call.`,
    included: "Included",
    quoted: "Quoted",
  },
  after: {
    n: "05",
    title: "After launch",
    support: `${supportDays} of free support, included.`,
    supportMonthly: "Website support every month, included.",
    // The lead always goes with the name.
    monthly: { label: `Pay monthly with ${ascent.name}`, note: ascent.lead, per: " a month" },
  },
  estimate: {
    heading: "Year-one estimate",
    bar: { build: "Build", platform: "Platform plan" },
    build: "Design and build",
    platform: "Platform plan",
    months: "12 months",
    extras: "Extras",
    after: "After launch",
    supportLabel: "Website support",
    timeline: "Typical timeline",
    total: "Year one",
    included: "Included",
    none: "None",
    quoted: "Quoted",
    support: `${supportDays} free`,
    /** The Search Ascent's rows: "Website and monthly work", "12 months at €590". */
    monthly: {
      build: "Website and monthly work",
      bar: "Monthly",
      at: "12 months at",
      /** Around the price: "Your €2,350 website is included." */
      included: ["Your", "website is included."],
      minimum: `The minimum is ${b.ascent.minimumMonths} months:`,
      support: "Every month",
    },
    timelineQuoted: "Set on the call",
    rangeNote: "The exact price is fixed on the call.",
    overPages: `Over ${b.zenith.pages} pages`,
    overProducts: `Over ${RULES.storeProducts} products`,
    customStore: "A store on custom code needs a commerce backend",
    quotedItems: {
      build: "The build",
      platform: "The commerce backend",
      integrations: "Integrations and automations",
      languages: "Multiple languages",
    },
    scoped: { one: "is scoped on the call.", many: "are scoped on the call." },
    // "your domain, paid apps and plugins, and ad spend": a serial comma,
    // because one item already has an "and" in it.
    notIncluded: `Not included: ${pricingPage.notIncluded.items
      .filter((i) => !/platform/i.test(i.title))
      .map((i) => lower(i.title))
      .join(", ")
      .replace(/, ([^,]*)$/, ", and $1")}.`,
    /** Paid monthly, the domain is in the price. */
    notIncludedMonthly: "Not included: paid apps and plugins, and ad spend.",
    cta: { label: "Get an exact price", href: "/book-a-call" },
    secondary: { label: "See every price", href: "/pricing" },
    approx: "≈ converted or rounded.",
    footnote: "We invoice in euros, pounds or dollars. The exact figure in your currency is fixed in your proposal.",
  },
  mobileBar: { label: "Year one", button: "Breakdown" },
  market: {
    heading: "The same site, three ways to buy it",
    intro: "Your estimate next to what freelancers and agencies charge, all on one scale.",
    scale: "Scale",
    labels: { prev: "Previous option", next: "Next option", region: "The same site, three ways to buy it" },
    rowLabels: {
      who: "Who does the work",
      build: "Design and build",
      timeline: "Timeline",
      fixed: "Fixed price",
      migration: "SEO-safe migration",
      support: "Support after launch",
    },
    zenith: {
      name: "Zenith Digital",
      icon: "mountain",
      badge: "Your estimate",
      // The same words as the case studies page's comparison.
      who: comparison.sameTeam,
      landingNote: "One-time, fixed in writing",
      quotedNote: "Scoped on the call",
      fixed: "In writing, before we start",
      migration: `Redirect map and ${supportDays} of Search Console monitoring`,
      support: `${supportDays} of support, and you own every account`,
    },
    freelancer: {
      name: "Freelancer",
      icon: "user",
      basis: marketRanges.freelancer.basis,
      rows: {
        who: "Usually one person",
        build: "Varies by freelancer",
        timeline: "Varies",
        fixed: "Sometimes, often hourly",
        migration: "Varies, ask for a redirect plan",
        support: "Usually billed by the hour",
      },
    },
    agency: {
      name: "Typical agency",
      icon: "building",
      basis: marketRanges.agency.basis,
      rows: {
        who: "A team, often with an account manager",
        build: "Varies with scope",
        timeline: "Usually weeks to months",
        fixed: "Often, after a paid discovery",
        migration: "Often included, check the scope",
        support: "Usually a retainer",
      },
    },
    footnote:
      "Market ranges are what's published for UK small-business sites in 2026. Sources at the bottom of the page.",
  },
};

export type CalculatorCopy = typeof calculatorCopy;

/* ------------------------------------------------------------------ *
 * The page around it (server)
 * ------------------------------------------------------------------ */

const def = estimate(defaultInput(b), b);

export const costCalculatorPage = {
  path: COST_CALCULATOR_PATH,
  seo: {
    title: "Website cost calculator: year-one price | Zenith Digital",
    description:
      "Estimate your website's year-one cost: build, platform plan and timeline on Wix Studio, custom code or Shopify. Our published prices next to market ranges.",
  },
  hero: {
    eyebrow: "Free tool",
    h1: "Website cost calculator",
    lead: "Pick what you need, your pages and a platform to see what year one costs. Every figure is our published price, a vendor list price or a market range.",
  },
  inShort: {
    label: "Short answer",
    // "A 5-page website with Zenith Digital costs €750 to build, plus the
    // platform plan (Wix Studio from US$144 a year). Up to 12 pages, ..."
    text: `A ${def.build.pages}-page website with Zenith Digital costs ${lower(formatPrice(def.build.price, "EUR"))} to build, plus the platform plan (Wix Studio from ${wixYear} a year). Up to ${b.zenith.pages} pages, with every word written for you and your bookings and automations connected, is ${b.zenith.price}.`,
  },
  breadcrumb: { home: "Home", tools: "Tools", page: "Website cost calculator" },
  drivers: {
    heading: "What drives the cost",
    intro: "Four things move the number. Each has its own page.",
    // The looping strip beside the tabs: real client sites from the services
    // slider, one or two per thing that moves the price.
    mockups: [
      "/service-slides/design-sle.webp",
      "/service-slides/dev-yacht-junky.webp",
      "/service-slides/migration-belistria.webp",
      "/service-slides/landing-mod-digital.webp",
      "/service-slides/design-bianomics.webp",
      "/service-slides/migration-genroks.webp",
      "/service-slides/landing-hunting-brook.webp",
      "/service-slides/design-atw-trucking.webp",
    ].map(mockup),
    items: [
      {
        icon: "layers",
        title: "Pages and templates",
        body: `Up to ${b.week.pages} pages is ${b.week.name}, up to ${b.zenith.pages} is ${b.zenith.name}. Past ${b.zenith.pages}, it's scoped on the call.`,
        links: [
          { label: "See every price", href: "/pricing" },
          { label: b.week.name, href: websiteInAWeekPath },
        ],
      },
      {
        icon: "compass",
        title: "The platform",
        body: `${b.week.name} costs the same on Wix Studio or in custom code. ${b.zenith.name} costs the same on those two and on Shopify. What changes is the plan you pay the platform.`,
        links: [
          { label: "Compare platforms", href: "/compare" },
          { label: "What Wix Studio costs", href: "/blog/wix-studio-pricing" },
        ],
      },
      {
        icon: "transfer",
        title: "Migration",
        body: `Moving platforms starts ${lower(b.migration.price)}. ${migrationWhy}`,
        links: [{ label: "How a migration works", href: "/services/website-migration" }],
      },
      {
        icon: "split",
        title: "Landing pages",
        body: `One page is ${money(b.landing.first, "EUR")} and a second adds ${money(b.landing.second, "EUR")}, ${lower(b.landing.timeline)}. Three or more is ${b.week.name}.`,
        links: [{ label: "Landing pages", href: "/services/landing-pages" }],
      },
    ],
  },
  faq: {
    heading: ["Website costs,", "answered"],
    subhead: "Every answer uses the same published prices as the calculator.",
    items: [
      {
        q: "How much does a small business website cost in 2026?",
        a: `With Zenith Digital, a website of up to ${b.week.pages} pages costs ${b.week.price} (${b.week.name}) and one of up to ${b.zenith.pages} pages, written for you, costs ${b.zenith.price} (${b.zenith.name}), fixed in writing. Add the platform plan, from ${wixYear} a year on Wix Studio. ${packageSentences.ascent} Published UK ranges for a 5-page site run ${marketRanges.text.freelancer5} with a freelancer and ${marketRanges.text.agency5} with an agency.`,
      },
      {
        q: "What does a website cost to run each year?",
        a: `Mostly the platform plan: Wix Studio ${b.plans.wixBasic.name} is ${wixYear} a year (${b.plans.wixStandard.name}, ${yearOf("wix", ["store"])}, for a store), Shopify ${b.plans.shopifyBasic.name} is ${yearOf("shopify")} billed yearly, and a custom-code site on Vercel ${b.plans.vercelPro.name} with Sanity's free plan is ${yearOf("custom")}. Add your domain, renewed yearly, and any paid apps you choose. With ${ascent.name}, domain and hosting are included. Work after the ${supportDays} of free support is optional.`,
      },
      {
        q: "How long does it take to build a website?",
        a: `With Zenith Digital, ${b.week.name} (up to ${b.week.pages} pages) is live ${b.week.delivery} after we have your answers and photos, ${b.zenith.name} (up to ${b.zenith.pages} pages) takes ${b.zenith.delivery}, and a landing page is ${lower(b.landing.timeline)}. A migration takes ${b.migrationTimeline}.`,
      },
      {
        q: "How is a website migration priced?",
        a: `${b.migration.price} up to ${b.migration.pages} pages, ${b.migration.upTo} up to ${b.zenith.pages}, quoted above that. ${websiteMigration.pricing.note}`,
      },
      {
        q: "Do prices differ between Wix Studio, custom code and Shopify?",
        a: `${b.zenith.name} costs the same on all three. ${b.week.name} is on Wix Studio or in custom code, so a Shopify site starts at ${b.zenith.price}. The platform plan differs: Wix Studio ${b.plans.wixBasic.name} is ${wixYear} a year, Vercel ${b.plans.vercelPro.name} with Sanity ${b.plans.sanityFree.name} is ${yearOf("custom")}, and Shopify ${b.plans.shopifyBasic.name} is ${yearOf("shopify")}. Vendor plans are billed in US dollars.`,
      },
      {
        q: "Is this calculator a quote?",
        a: "No. It's an estimate built from our published prices and the vendors' list prices. The exact price is fixed in writing on a call before any work starts, in euros, pounds or dollars.",
      },
      {
        q: "What does the estimate leave out?",
        a: `Your domain, any paid apps or plugins you add, and ad spend, which you pay directly so you own every account. With ${ascent.name}, domain and hosting are included. Multiple languages, stores over ${RULES.storeProducts} products and sites over ${b.zenith.pages} pages are scoped on the call.`,
      },
    ],
  },
  finalCta: pricingPage.finalCta,
  /**
   * Related cards, shown once the /resources hub has a route (resources hub
   * brief, 23 Nov 2026): the hub, then any published planning resources.
   */
  related: {
    heading: "Keep planning",
    hub: { kind: "Free resources", label: "Guides, tools and checklists", href: "/resources", icon: "layers" },
  },
  sources: {
    summary: "How we estimate and where the numbers come from",
    ours: { label: "Our prices", text: "The packages and services on our pricing page.", link: { label: "Pricing", href: "/pricing" } },
    plans: { label: "Platform plans", text: "Vendor list prices in US dollars, each read on the vendor's own page." },
    fx: {
      label: "Exchange rates",
      text: `ECB euro reference rates, ${new Date(fx.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}: 1 EUR = ${fx.perEuro.USD} USD, ${fx.perEuro.GBP} GBP. Converted figures are rounded to the nearest 10.`,
    },
    market: { label: "Market ranges" },
    closing: "Market ranges are fixed, not scaled by us. Third-party figures are what those sources publish, not our own research.",
  },
};
