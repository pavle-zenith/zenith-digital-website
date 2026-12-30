import { test } from "node:test";
import assert from "node:assert/strict";

import { bookIn, defaultInput, estimate, formatPrice, formatShown, yearOne } from "./website-cost.ts";
import { priceBook } from "../content/tools/price-book.ts";
import { euros, websitePackage } from "../content/packages.ts";
import { landingPrices } from "../content/service-pages/landing-pages.ts";
import { migrationTimeline } from "../content/service-pages/website-migration.ts";
import { fx } from "../content/fx.ts";

/**
 * The calculator's cases from the cost calculator brief (20 Nov 2026), on the
 * three packages since 29 Dec 2026. The expected figures are the published
 * prices as the site states them today.
 */

const ascent = websitePackage("ascent");
const zenith = websitePackage("zenith");
const week = websitePackage("week");
const at = (over) => estimate({ ...defaultInput(priceBook), ...over }, priceBook);
/** The same, in another currency, the way the calculator does it. */
const abroad = (currency, over = {}) => estimate({ ...defaultInput(priceBook), ...over }, bookIn(priceBook, currency));
const eur = (e) => formatShown(yearOne(e, "EUR"));

test("default: new website, 5 pages, Wix Studio is Website in a week on Wix Studio Basic", () => {
  const e = at({});
  assert.equal(e.build.tier, "week");
  assert.equal(e.build.name, week.name);
  assert.equal(e.build.pages, 5);
  assert.equal(formatPrice(e.build.price, "EUR"), "€750");
  assert.equal(e.platform.name, "Wix Studio Basic");
  // US$144 rounds to US$140 in dollars too (owner: round all three currencies).
  assert.equal(formatPrice(e.platform.price, "USD"), "≈$140");
  // US$144 at 1.0597 is €135.9, rounded to €140.
  assert.equal(formatPrice(e.platform.price, "EUR"), "≈€140");
  assert.equal(eur(e), "≈€890");
  assert.equal(e.timeline, "7 days, once we have your content");
  assert.deepEqual(e.quoted, []);
});

test("anything only The Zenith has makes a small site The Zenith", () => {
  for (const extra of ["cms", "integrations", "copy"]) {
    const e = at({ pages: 3, extras: [extra] });
    assert.equal(e.build.tier, "zenith");
    assert.equal(e.build.name, zenith.name);
    assert.equal(formatPrice(e.build.price, "EUR"), "€2,350");
    assert.equal(eur(e), "≈€2,490");
    assert.equal(e.timeline, "30 days");
  }
});

test("6 to 12 pages is The Zenith with no extras", () => {
  assert.equal(priceBook.week.pages, 5);
  assert.equal(priceBook.zenith.pages, 12);
  assert.equal(at({ pages: 6 }).build.tier, "zenith");
  assert.equal(at({ pages: 12 }).build.tier, "zenith");
});

test("13 or more pages is quoted, and so is the year", () => {
  for (const pages of [13, 20]) {
    const e = at({ pages });
    assert.equal(e.build.tier, "quoted");
    assert.equal(e.build.quotedReason, "pages");
    assert.equal(e.timeline, null);
    assert.deepEqual(e.quoted, ["build"]);
    assert.equal(eur(e), "Quoted");
    // The platform plan still has its published price.
    assert.equal(formatPrice(e.platform.price, "USD"), "≈$140");
  }
});

test("paid monthly is twelve months of The Search Ascent, website included", () => {
  assert.equal(euros(ascent.price) * 12, 7080);
  for (const over of [{}, { pages: 12, extras: ["cms", "copy"] }, { platform: "shopify" }]) {
    const e = at({ ...over, monthly: true });
    assert.equal(e.monthly, true);
    assert.equal(e.build.tier, "ascent");
    assert.equal(e.build.name, ascent.name);
    assert.equal(formatPrice(e.build.price, "EUR"), "€7,080");
    assert.equal(e.timeline, "30 days");
  }
  // Hosting is part of the monthly price, so nothing is added for the platform plan.
  assert.equal(eur(at({ monthly: true })), "€7,080");
});

test("monthly is only for a new website with a published price", () => {
  for (const over of [{ need: "migration" }, { need: "landing", pages: 1 }, { pages: 13 }]) {
    const e = at({ ...over, monthly: true });
    assert.equal(e.canBeMonthly, false);
    assert.equal(e.monthly, false);
    assert.notEqual(e.build.tier, "ascent");
  }
  assert.equal(at({}).canBeMonthly, true);
});

test("online store at 25 products is The Zenith on Wix Studio Standard", () => {
  const e = at({ extras: ["store"], products: 25 });
  assert.equal(e.build.tier, "zenith");
  assert.equal(formatPrice(e.build.price, "EUR"), "€2,350");
  assert.equal(e.platform.name, "Wix Studio Standard");
  assert.equal(formatPrice(e.platform.price, "USD"), "$240");
  // US$240 at 1.0597 is €226.5, rounded to €230.
  assert.equal(eur(e), "≈€2,580");
});

test("online store at 150 products is quoted", () => {
  const e = at({ extras: ["store"], products: 150 });
  assert.equal(e.build.tier, "quoted");
  assert.equal(e.build.quotedReason, "products");
  assert.equal(eur(e), "Quoted");
});

test("Shopify starts at The Zenith, however small the site", () => {
  for (const over of [{ pages: 1 }, { extras: ["store"] }]) {
    const e = at({ platform: "shopify", ...over });
    assert.equal(e.build.tier, "zenith");
    assert.equal(e.platform.name, "Shopify Basic");
    assert.equal(formatPrice(e.platform.price, "USD"), "≈$350");
  }
});

test("landing pages: €399 for one, €299 more for a second", () => {
  assert.equal(landingPrices.maxPages, 2);
  for (const [pages, exact] of [[1, 399], [2, 698]]) {
    const e = at({ need: "landing", pages });
    assert.equal(e.build.tier, "landing");
    // Exactly as published in euros, never rounded to €400 or €700.
    assert.equal(formatPrice(e.build.price, "EUR"), `€${exact}`);
    assert.equal(e.timeline, "About a week");
    assert.equal(e.switched, null);
  }
});

test("3 landing pages is a website: Website in a week", () => {
  const e = at({ need: "landing", pages: 3 });
  assert.equal(e.switched, "landing-pages");
  assert.equal(e.input.need, "new");
  assert.equal(e.build.tier, "week");
  assert.equal(e.build.pages, 3);
});

test("a landing page includes copy, integrations are quoted, and a store makes it a website", () => {
  const lp = at({ need: "landing", pages: 1, extras: ["copy", "integrations"] });
  assert.equal(lp.build.tier, "landing");
  assert.deepEqual(lp.extras.included, ["copy"]);
  assert.deepEqual(lp.extras.quoted, ["integrations"]);
  assert.deepEqual(lp.quoted, ["integrations"]);
  // On a website they're part of The Zenith, not quoted.
  assert.deepEqual(at({ extras: ["integrations"] }).quoted, []);
  const store = at({ need: "landing", pages: 1, extras: ["store"] });
  assert.equal(store.switched, "landing-extra");
  assert.equal(store.build.tier, "zenith");
});

test("a migration keeps its own prices: from €1,250, a range with one extra, €2,350 past that", () => {
  const small = at({ need: "migration" });
  assert.equal(small.build.tier, "migration");
  assert.equal(formatPrice(small.build.price, "EUR"), "From €1,250");
  assert.equal(small.timeline, migrationTimeline);

  const one = at({ need: "migration", extras: ["cms"] });
  assert.equal(one.build.tier, "range");
  assert.equal(one.build.rangeExtra, "cms");
  assert.equal(formatPrice(one.build.price, "EUR"), "€1,250 to €2,350");
  assert.equal(eur(one), "≈€1,390 to €2,490");

  for (const over of [{ pages: 12 }, { extras: ["cms", "copy"] }, { extras: ["store"] }]) {
    const e = at({ need: "migration", ...over });
    assert.equal(e.build.tier, "migration");
    assert.equal(formatPrice(e.build.price, "EUR"), "€2,350");
  }
});

test("migration, 12 pages, Shopify", () => {
  const e = at({ need: "migration", pages: 12, platform: "shopify" });
  assert.equal(e.platform.name, "Shopify Basic");
  // US$348 at 1.0597 is €328.4, rounded to €330.
  assert.equal(eur(e), "≈€2,680");
});

test("custom code is Vercel Pro and Sanity Free; with a store the plan is quoted", () => {
  const plain = at({ platform: "custom" });
  assert.equal(plain.build.tier, "week");
  assert.equal(plain.platform.name, "Vercel Pro and Sanity Free");
  assert.equal(formatPrice(plain.platform.price, "USD"), "$240");

  const store = at({ platform: "custom", extras: ["store"] });
  assert.equal(store.build.tier, "zenith");
  assert.equal(store.platform.price.kind, "quoted");
  assert.deepEqual(store.quoted, ["platform"]);
  // The quoted plan stays out of the total: the year is the build alone.
  assert.equal(eur(store), "€2,350");
});

test("multiple languages are quoted and stay out of the total", () => {
  const e = at({ extras: ["languages"] });
  assert.equal(e.build.tier, "week");
  assert.deepEqual(e.quoted, ["languages"]);
  assert.equal(eur(e), "≈€890");
});

test("GBP: our own set price, and the vendor's dollar price converted and rounded to 10", () => {
  const e = abroad("GBP");
  assert.equal(formatPrice(e.build.price, "GBP"), "£625");
  // US$144 / 1.0597 x 0.83448 = £113.39 -> £110.
  assert.equal(formatPrice(e.platform.price, "GBP"), "≈£110");
  assert.equal(formatShown(yearOne(e, "GBP")), "≈£735");

  // US$240 -> £188.99 -> £190.
  assert.equal(formatShown(yearOne(abroad("GBP", { extras: ["store"] }), "GBP")), "≈£2,140");
  assert.equal(formatShown(yearOne(abroad("GBP", { monthly: true }), "GBP")), "£5,880");
  assert.equal(formatPrice(abroad("GBP", { need: "landing", pages: 2 }).build.price, "GBP"), "£578");
  assert.equal(formatPrice(abroad("GBP", { need: "migration" }).build.price, "GBP"), "From £1,050");
});

test("USD: our own set price, and the vendor's dollar price rounded to 10", () => {
  const e = abroad("USD");
  assert.equal(formatPrice(e.build.price, "USD"), "$795");
  assert.equal(formatPrice(e.platform.price, "USD"), "≈$140");
  assert.equal(formatShown(yearOne(e, "USD")), "≈$935");
  // A dollar price already round stays exact.
  assert.equal(formatPrice(abroad("USD", { platform: "custom" }).platform.price, "USD"), "$240");
  // In euros our prices stay exact.
  assert.equal(formatPrice(at({}).build.price, "EUR"), "€750");
  assert.equal(fx.date, "2026-12-30");
});
