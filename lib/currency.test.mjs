import { test } from "node:test";
import assert from "node:assert/strict";

import { currencyFor, isCrawler, priceText, splitPrices } from "./currency.ts";
import { localPrices } from "../content/currencies.ts";
import { fx } from "../content/fx.ts";
import { euros, monthlyWorkOnly, packages, weekGuarantee, weekRunningCost, websitePackage } from "../content/packages.ts";
import { landingPrices } from "../content/service-pages/landing-pages.ts";

test("pounds in the UK, dollars in the US, euros everywhere else", () => {
  for (const c of ["GB", "gb", "JE", "IM", "GG"]) assert.equal(currencyFor(c), "GBP");
  for (const c of ["US", "PR"]) assert.equal(currencyFor(c), "USD");
  for (const c of ["IE", "RS", "DE", "CA", "AU", "", null, undefined]) assert.equal(currencyFor(c), "EUR");
});

test("search engines and AI crawlers read euros", () => {
  for (const ua of ["Mozilla/5.0 (compatible; Googlebot/2.1)", "GPTBot/1.2", "ClaudeBot/1.0", "PerplexityBot/1.0"]) assert.ok(isCrawler(ua));
  assert.ok(!isCrawler("Mozilla/5.0 (iPhone; CPU iPhone OS 26_0 like Mac OS X) AppleWebKit/605.1.15 Version/26.0 Mobile/15E148 Safari/604.1"));
});

test("only our own prices change", () => {
  assert.equal(priceText("The Zenith is €2,350, once.", "GBP"), "The Zenith is £1,950, once.");
  assert.equal(priceText("From €750.", "USD"), "From $795.");
  assert.equal(priceText("€399 for one page, plus €299 for a second", "GBP"), "£329 for one page, plus £249 for a second");
  assert.equal(priceText("€15k–50k+", "GBP"), "£12k–40k+");
  assert.equal(priceText("€2,350, once", "EUR"), "€2,350, once");
  // Client results, other people's prices and fees are left alone.
  for (const text of ["€1M+ campaign revenue", "€140k in course sales", "1.9% plus €0.30", "€15 a month", "£750", "No price here"]) {
    assert.equal(priceText(text, "GBP"), text);
    assert.ok(splitPrices(text).every((part) => typeof part === "string"), text);
  }
});

test("every price of ours has its pounds and dollars", () => {
  const texts = [
    ...packages.items.flatMap((p) => [p.price, p.lead, p.included?.title ?? "", ...p.list]),
    monthlyWorkOnly.price,
    weekGuarantee.refund,
    weekRunningCost,
    `€${landingPrices.first}`,
    `€${landingPrices.second}`,
  ];
  for (const text of texts) {
    assert.ok(!priceText(text, "GBP").includes("€"), text);
    assert.ok(!priceText(text, "USD").includes("€"), text);
  }
});

test("the sums still add up in every currency", () => {
  const ascent = euros(websitePackage("ascent").price);
  const zenith = euros(websitePackage("zenith").price);
  assert.ok(localPrices[ascent * 6] && localPrices[ascent * 6 - zenith]);
  for (const c of ["GBP", "USD"]) {
    assert.equal(localPrices[ascent * 6][c], localPrices[ascent][c] * 6);
    assert.equal(localPrices[ascent * 6 - zenith][c], localPrices[ascent][c] * 6 - localPrices[zenith][c]);
    // "A website pays for itself with five new customers."
    assert.ok(localPrices[500][c] * 5 >= localPrices[zenith][c]);
  }
});

test("our own prices are within 3% of the exchange rate", () => {
  const ours = [...packages.items.map((p) => euros(p.price)), euros(monthlyWorkOnly.price), landingPrices.first, landingPrices.second, 1250, 1099];
  for (const amount of ours) {
    for (const c of ["GBP", "USD"]) {
      const exact = amount * fx.perEuro[c];
      assert.ok(Math.abs(localPrices[amount][c] / exact - 1) < 0.03, `€${amount} in ${c}: ${localPrices[amount][c]}, exactly ${exact.toFixed(0)}`);
    }
  }
});
