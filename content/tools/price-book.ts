import { sanity, shopify, vercel, wixStudio } from "@/content/comparisons/vendors";
import { euros, minimumMonths, monthlyWorkOnly, websitePackage, type WebsitePackage } from "@/content/packages";
import { landingPackage, landingPrices } from "@/content/service-pages/landing-pages";
import { migrationTimeline, websiteMigration } from "@/content/service-pages/website-migration";
import { localAmount } from "@/lib/currency";
import type { PriceBook } from "@/lib/website-cost";

/**
 * Every price the cost calculator uses, read from where it is published
 * (cost calculator brief, 20 Nov 2026). Nothing here is typed: change a
 * package in content/packages.ts, a landing price in landing-pages.ts or a plan in
 * vendors.ts, and the calculator, its default estimate, the short answer
 * and the FAQ all follow. Built on the server and handed to the client
 * island as plain data.
 */

const ascent = websitePackage("ascent");
const zenith = websitePackage("zenith");
const week = websitePackage("week");

const oneTime = ({ name, price, terms, delivery, pages }: WebsitePackage) => ({ name, price, terms, delivery, pages });

const plan = (p: { name: string; perMonth: number }) => ({ name: p.name, perMonth: p.perMonth });

export const priceBook: PriceBook = {
  currency: "EUR",
  week: oneTime(week),
  zenith: oneTime(zenith),
  ascent: { name: ascent.name, perMonth: euros(ascent.price), minimumMonths: minimumMonths(ascent.terms), delivery: ascent.delivery },
  // The migration price is its own page's. Up to 5 pages it's the "from" price;
  // past that, or with the bigger extras, it's what The Zenith costs. Unchanged
  // on purpose: the owner sets migration prices separately (29 Dec 2026).
  migration: {
    name: websiteMigration.hero.name,
    price: websiteMigration.pricing.from ?? "",
    priceNote: websiteMigration.pricing.fromNote ?? "",
    pages: week.pages,
    upTo: zenith.price,
  },
  landing: {
    name: landingPackage.name,
    first: landingPrices.first,
    second: landingPrices.second,
    maxPages: landingPrices.maxPages,
    priceNote: landingPackage.priceNote,
    timeline: landingPackage.timeline,
  },
  migrationTimeline,
  plans: {
    wixBasic: plan(wixStudio.plans.basic),
    wixStandard: plan(wixStudio.plans.standard),
    shopifyBasic: plan(shopify.plans.basic),
    vercelPro: plan(vercel.plans.pro),
    sanityFree: plan(sanity.plans.free),
  },
};

// Every price needs its pounds and dollars. Without this, a changed price would quietly
// stay in euros for everyone in the UK and the US: now the build stops and says which.
for (const price of [ascent.price, zenith.price, week.price, monthlyWorkOnly.price, priceBook.migration.price]) {
  localAmount(euros(price), "GBP");
}
localAmount(landingPrices.first, "GBP");
localAmount(landingPrices.second, "GBP");

/** Where each platform price was read, for the "How we estimate" sources. */
export const planSources = [
  { name: "Wix Studio", href: wixStudio.source.href, checked: wixStudio.source.checked },
  { name: "Shopify", href: shopify.source.href, checked: shopify.source.checked },
  { name: "Vercel", href: vercel.source.href, checked: vercel.source.checked },
  { name: "Sanity", href: sanity.source.href, checked: sanity.source.checked },
];
