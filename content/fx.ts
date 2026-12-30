/**
 * Exchange rates for the website cost calculator, the one place on the site
 * that converts a price as it's shown (owner, 20 Nov 2026: clients are invoiced
 * in their own currency, EUR, GBP or USD). Our own prices are never converted:
 * they have a set figure in each currency (content/currencies.ts).
 *
 * ECB euro foreign exchange reference rates for 30 December 2026, read from
 * the ECB's own page. Other people's prices stay in their own currency (vendor
 * plans USD, UK market ranges GBP) and are converted only at render, marked "≈"
 * and rounded to the nearest 10. To update: take the day's rates from the ECB
 * page, change `date`, and nothing else moves.
 */

export type Currency = "EUR" | "GBP" | "USD";

export const CURRENCIES: Currency[] = ["EUR", "GBP", "USD"];

export const fx = {
  source: {
    name: "European Central Bank, euro foreign exchange reference rates",
    href: "https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html",
  },
  /** ISO date of the reference rates. */
  date: "2026-12-30",
  /** Units of each currency for 1 EUR. */
  perEuro: { EUR: 1, USD: 1.0597, GBP: 0.83448 } satisfies Record<Currency, number>,
};
