import { minimumMonths as minimumOf, monthlyWorkOnly, packageSentences, packages, websitePackage } from "@/content/packages";
import { pPricing } from "@/content/partnerships";
import { wixStudio, perMonthYearly } from "@/content/comparisons/vendors";
import { landingPackage, landingPages } from "@/content/service-pages/landing-pages";
import { seoAeoPpc } from "@/content/service-pages/seo-aeo-ppc";
import { migrationWhy, websiteMigration } from "@/content/service-pages/website-migration";
import { wixStudioDevelopment } from "@/content/service-pages/wix-studio-development";
import { wixStudioWebsiteDesign } from "@/content/service-pages/wix-studio-website-design";
import { COST_CALCULATOR_PATH } from "@/content/tools/status";
import type { CtaLink } from "@/lib/types";

/**
 * /pricing and /pricing.md (pricing page brief, 20 Nov 2026; the three packages
 * since 29 Dec 2026).
 *
 * NO PRICE IS TYPED HERE. Every figure is read from where it already lives, so
 * changing a package in content/packages.ts changes the homepage, /pricing and
 * /pricing.md together:
 *   - The Search Ascent, The Zenith, Website in a week: content/packages.ts
 *   - landing page: content/service-pages/landing-pages.ts `landingPackage`
 *   - migration, development, SEO: each service page's `pricing`
 *   - agencies: content/partnerships.ts `pPricing`
 *   - the Wix plan in "not included": content/comparisons/vendors.ts
 * What's typed here is the page's own copy, and labels for the two services
 * with no published number (development and SEO), quoting their pages.
 *
 * Owner, 29 Dec 2026: The Search Ascent is billed monthly with a 6-month minimum,
 * The Zenith is 50% to start and 50% at launch, Website in a week is paid upfront.
 * The Zenith costs the same on Wix Studio, custom code or Shopify. Website in a
 * week is Wix Studio or custom code, never Shopify. The "not included" list is
 * his from 20 Nov 2026.
 */

/** ISO date of the last change to this page's prices or copy. */
export const PRICING_UPDATED = "2026-12-30";

const ascent = websitePackage("ascent");
const zenith = websitePackage("zenith");
const week = websitePackage("week");

/** "From €1,250" -> "1250" for schema offers; null when there's no number. */
export function priceAmount(price: string): string | null {
  const digits = price.replace(/[^\d]/g, "");
  return digits || null;
}

const lower = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

const minimumMonths = minimumOf(ascent.terms);
/** What The Search Ascent's minimum adds up to: "€3,540". Only for the answer to "How do I pay?", never beside a price (owner, 30 Dec 2026). */
const minimumTotal = `€${(Number(priceAmount(ascent.price)) * minimumMonths).toLocaleString("en-GB")}`;

// ---------------------------------------------------------------------------
// What's included: the three packages side by side, in the cards' order.
//
// Written out, not worked out: the packages don't build on each other any more,
// so nothing carries across by itself. A row may only say what a package's own
// list says. The website that comes with The Search Ascent is The Zenith, so
// those two share every row about the website except who owns it from when.
// The landing page isn't a column: its inclusions are a different list.

export type MatrixRow = {
  label: string;
  /** One cell per package: true (tick), false (not in this one), or a value. */
  cells: (boolean | string)[];
};

const FREE_SUPPORT = "30 days free";

export const includedMatrix = {
  heading: "What's included",
  intro: `The three packages side by side. The website that comes with ${ascent.name} is ${zenith.name}.`,
  columns: [ascent, zenith, week].map((p) => p.name),
  groups: [
    {
      label: "Price",
      rows: [
        { label: "Price", cells: [ascent, zenith, week].map((p) => `${p.price} ${p.per}`) },
        { label: "How you pay", cells: [ascent.terms, zenith.terms, week.terms] },
      ],
    },
    {
      label: "Your website",
      rows: [
        { label: "Live in", cells: [ascent.delivery, zenith.delivery, `${week.delivery}, once we have your answers and photos`] },
        { label: "Pages", cells: [ascent, zenith, week].map((p) => `Up to ${p.pages}`) },
        {
          label: "Built on",
          cells: ["Wix Studio, custom code or Shopify", "Wix Studio, custom code or Shopify", "Wix Studio or custom code"],
        },
        { label: "Planned around what your buyers search for", cells: [true, true, false] },
        { label: "Every word written for you", cells: [true, true, "From your answers"] },
        { label: "Easy to edit yourself, no developer needed", cells: [true, true, true] },
        { label: "A contact form that emails you", cells: [true, true, true] },
        { label: "Bookings and automations connected", cells: [true, true, false] },
        {
          label: "Google and AI search",
          cells: ["Set up to be found", "Set up to be found", "Page titles and descriptions"],
        },
        { label: "Google Business Profile audit", cells: [true, true, true] },
        { label: "Works on every phone", cells: [true, true, true] },
        { label: "Rounds of revisions", cells: ["3", "3", "2"] },
        { label: "Support after launch", cells: ["Every month", FREE_SUPPORT, FREE_SUPPORT] },
        { label: "Domain and hosting", cells: ["Included", "Paid by you", "Paid by you"] },
        { label: "The site is yours", cells: [`After month ${minimumMonths}`, "At launch", "At launch"] },
      ],
    },
    {
      label: "Every month",
      rows: ascent.list
        // Support has its own row above.
        .filter((line) => !/support/i.test(line))
        .map((label) => ({ label, cells: [true, false, false] })),
    },
  ] as { label: string; rows: MatrixRow[] }[],
};

// ---------------------------------------------------------------------------
// Other services: price and what decides it, each read from its own page.

const dev = wixStudioDevelopment.pricing;
const seo = seoAeoPpc.pricing;
const [agencyMonthly, agencyFixed, agencyReferral] = pPricing.tiers;
/** Lower-cases a title's first letter for mid-sentence use, unless it starts an acronym ("CMS"). */
const midSentence = (title: string) =>
  /^[A-Z][a-z]/.test(title) ? title.charAt(0).toLowerCase() + title.slice(1) : title;
const decides = (drivers: { title: string }[]) =>
  drivers.map((d, i) => (i === 0 ? d.title : midSentence(d.title))).join(", ");

export const otherServices = {
  heading: "Other services",
  intro: "Priced on their own pages, collected here. Where there's no published number, the page says why.",
  columns: { service: "Service", price: "Price", decides: "What decides it" },
  driversLabel: "What decides it",
  link: "See the service",
  prev: "Previous service",
  next: "Next service",
  rows: [
    {
      service: "Website migration",
      icon: "transfer",
      badge: "One-time",
      drivers: websiteMigration.pricing.drivers.map((d) => d.title),
      price: websiteMigration.pricing.from ?? "",
      priceNote: migrationWhy,
      decides: decides(websiteMigration.pricing.drivers),
      href: "/services/website-migration",
      offer: true,
    },
    {
      service: "Landing page",
      icon: landingPackage.icon,
      badge: "One-time",
      drivers: landingPages.pricing.drivers.map((d) => d.title),
      price: landingPages.pricing.from ?? "",
      priceNote: landingPages.pricing.fromNote ?? "",
      decides: decides(landingPages.pricing.drivers),
      href: "/services/landing-pages",
      offer: true,
    },
    {
      service: "Wix Studio development",
      icon: "braces",
      badge: "Quoted",
      drivers: dev.drivers.map((d) => d.title),
      // No published number: the page's own note says it's fixed in the
      // technical proposal ("You get a fixed number in the technical proposal").
      price: "Fixed in a technical proposal",
      priceNote: "",
      decides: decides(dev.drivers),
      href: "/services/wix-studio-development",
      offer: false,
    },
    {
      service: "SEO, AEO and PPC",
      icon: "search",
      badge: "Ongoing",
      drivers: seo.drivers.map((d) => d.title),
      // The fixed monthly option is a package, or the monthly work alone for a
      // website that stays. Ads and bigger campaigns have no published number:
      // the scope follows the budget and the audit.
      // This service is for a website that stays; a new one with it is The Search Ascent (owner, 30 Dec 2026).
      price: `${monthlyWorkOnly.price} ${monthlyWorkOnly.per}`,
      priceNote: `If you keep the website you have. With a new one included, it's ${ascent.name}, ${ascent.price} ${ascent.per}. Ads and bigger campaigns are quoted.`,
      decides: decides(seo.drivers),
      href: "/services/seo-aeo-ppc",
      offer: true,
    },
    {
      service: "For agencies",
      icon: "handshake",
      badge: "Partners",
      // The three partner tracks, each with its own price.
      drivers: [agencyFixed, agencyMonthly, agencyReferral].map(
        (t) => `${t.name}: ${t.priceLead ? `${lower(t.priceLead)} ${t.price}` : `${lower(t.price)} ${t.priceNote}`}`,
      ),
      // Owner, 29 Dec 2026: "Landing pages €299", never "from €299 per build".
      price: `${agencyFixed.priceLead} ${agencyFixed.price}`,
      // The three tracks are the card's list, so no separate note.
      priceNote: "",
      driversLabel: "Three ways to work with us",
      decides: "White-label landing pages, a monthly production slot, or referral. Bigger builds are quoted",
      href: "/partnerships",
      offer: true,
    },
  ],
};

// ---------------------------------------------------------------------------
// Copy around the figures.

/** The arithmetic from the Wix Studio design page, lifted once, unchanged. */
const worthIt = (() => {
  const quote = wixStudioWebsiteDesign.pricing.pullQuote ?? "";
  const sentence = quote.split(": ")[1]?.split(". ")[0] ?? "";
  return sentence ? `${sentence.charAt(0).toUpperCase()}${sentence.slice(1)}.` : "";
})();

/** "The price is agreed before we start and it doesn't move unless you add scope." */
const scopeRule = `${wixStudioWebsiteDesign.pricing.note.split(". ")[0]}.`;

export const pricingPage = {
  seo: {
    title: "Website design pricing: published, fixed | Zenith Digital",
    description: `Published, fixed website prices: ${week.name} ${week.price}, ${zenith.name} ${zenith.price}, or ${ascent.name} at ${ascent.price} ${ascent.per}, website included.`,
  },
  hero: {
    eyebrow: "Pricing",
    h1: "Website prices, published",
    lead: "Fixed prices, agreed in writing before we start. Pay for the website once, or pay monthly and we keep working on Google and AI search too.",
    ctas: [
      { label: "Book a call", href: "/book-a-call" },
      { label: "Free website audit", href: "/free-website-audit", variant: "secondary" },
    ] as CtaLink[],
  },
  inShort: {
    label: "In short",
    // 40 to 60 words or so, quoted by AI answers. Built from the packages.
    text: `${packageSentences.week} ${packageSentences.zenith} ${packageSentences.ascent} The ${zenith.price} website is included.`,
    machineLink: { label: "Machine-readable version", href: "/pricing.md" },
  },
  packages: {
    heading: "Three packages",
    intro: packages.intro,
  },
  notIncluded: {
    heading: "What's not in the price",
    intro: `Platform and third-party costs, paid by you directly to the provider, so you own every account. With ${ascent.name}, your domain and hosting are included.`,
    // Owner, 20 Nov 2026: confirmed. Platform, domain, paid apps and ad spend
    // are paid by the client directly to the provider.
    items: [
      {
        title: "The platform plan",
        body: `Wix Studio from ${perMonthYearly(wixStudio.plans.basic.perMonth)}, a Shopify plan, or hosting for a custom build.`,
      },
      { title: "Your domain", body: "registered in your name, renewed yearly." },
      { title: "Paid apps and plugins", body: "only the ones you choose to add." },
      { title: "Ad spend", body: "paid to the ad platforms, separate from any campaign management." },
    ],
    link: { label: "What each platform costs to run", href: "/compare" },
    estimate: { label: "Estimate your year-one cost", href: COST_CALCULATOR_PATH },
  },
  payment: {
    heading: "How payment works",
    // One line per package, in the cards' order.
    schedule: [
      { name: ascent.name, note: `${ascent.price} ${ascent.per}`, due: lower(ascent.terms) },
      { name: zenith.name, note: `${zenith.price} ${zenith.per}`, due: zenith.terms },
      { name: week.name, note: `${week.price} ${week.per}`, due: lower(week.terms) },
    ],
    // content/faq.ts "How do payments work?": "No financing, no interest".
    noFinancing: "No financing and no interest on any of them",
    icons: ["calendar", "card", "receipt", "lock"],
    whenLabel: "When you pay",
    scopeRule,
  },
  worthIt: {
    heading: "Is it worth it?",
    text: worthIt,
  },
  faq: {
    heading: ["Pricing questions,", "answered straight"],
    subhead: "If yours isn't here, ask on a call.",
    items: [
      {
        q: "How much does a website cost with Zenith Digital?",
        a: "", // filled below from inShort
      },
      {
        q: "Do prices differ between Wix Studio, custom code and Shopify?",
        a: `${zenith.name} costs the same on all three: Wix Studio, custom code (Next.js with Sanity) or Shopify. ${week.name} is on Wix Studio or in custom code, so a Shopify store starts at ${zenith.name}, ${zenith.price}. The platform plan, hosting or Shopify subscription is separate, and you pay it directly.`,
      },
      {
        q: "What isn't included in the price?",
        a: "", // filled below from notIncluded
      },
      {
        q: "How do I pay?",
        a: `${week.name} is paid upfront. ${zenith.name} is ${zenith.terms}. ${ascent.name} is ${lower(ascent.terms)}: ${ascent.price} a month, so ${minimumTotal} over the first ${minimumMonths} months, with no website fee upfront. No financing and no interest.`,
      },
      {
        q: "Who owns the website?",
        a: `You do. With ${zenith.name} and ${week.name}, the site is yours at launch. With ${ascent.name}, where the website comes with the monthly price, it's yours after month ${minimumMonths}. If you stop then, we transfer the domain and hosting to you.`,
      },
      {
        q: "What happens after the free support period?",
        a: `${zenith.name} and ${week.name} include 30 days of free support after launch. After that, call us when you need something, or move to ${ascent.name}, where support is part of every month.`,
      },
      {
        q: "Do your prices ever change mid-project?",
        a: `No. ${scopeRule} You approve the fixed price before we begin.`,
      },
    ],
  },
  finalCta: {
    heading: ["Know your number", "before the call ends"],
    paragraph:
      "A free 20-minute call. Tell us what the site has to do, and you'll leave with a fixed price and a launch date.",
    cta: { label: "Book a call", href: "/book-a-call" },
    ctaSecondary: { label: "Free website audit", href: "/free-website-audit" },
  },
};

pricingPage.faq.items[0].a = pricingPage.inShort.text;
pricingPage.faq.items[2].a = `Platform and third-party costs, which you pay directly so you own every account: the platform plan (Wix Studio from ${perMonthYearly(wixStudio.plans.basic.perMonth)}, a Shopify plan, or hosting for a custom build), your domain, any paid apps or plugins you add, and ad spend. With ${ascent.name}, your domain and hosting are included.`;
