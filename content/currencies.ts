import type { Currency } from "./fx";

/**
 * What our euro prices cost in pounds and dollars (owner, 30 Dec 2026: "automatic
 * currency change from people's IP addresses, rounded to the prettiest number").
 *
 * Typed by hand, never worked out from a live rate, so £625 stays £625 and never
 * turns into £625.86. Set at the ECB rates of 30 December 2026 (€1 = £0.83448 =
 * US$1.0597), each one within about 2% of the exact figure. To change one, type
 * the new number here and it changes everywhere.
 *
 * Euros are the site's own prices: content files, page titles, schema, the files
 * for AI and /terms all stay in euros. `money()` (components/ui/money.tsx) swaps
 * an amount that's in this list while the page is drawn, and leaves any other
 * alone, so a client's €140k or a supplier's €15 is never touched. Who sees what:
 * lib/currency.ts.
 */
type Local = Record<Exclude<Currency, "EUR">, number>;
const at = (GBP: number, USD: number): Local => ({ GBP, USD });

const ASCENT = at(490, 625);
const ZENITH = at(1950, 2490);
const sixMonths = at(ASCENT.GBP * 6, ASCENT.USD * 6);

export const localPrices: Record<number, Local> = {
  0: at(0, 0),

  // The packages and the monthly work (content/packages.ts).
  590: ASCENT,
  2350: ZENITH,
  750: at(625, 795),
  390: at(325, 415),
  /** Domain and hosting for a year. */
  120: at(100, 125),
  /** Six months of The Search Ascent, and what that costs over The Zenith. */
  3540: sixMonths,
  1190: at(sixMonths.GBP - ZENITH.GBP, sixMonths.USD - ZENITH.USD),
  /** The Zenith's guarantee, off for now (content/guarantee.ts). */
  470: at(390, 500),

  // Landing pages, migrations and partners.
  399: at(329, 419),
  299: at(249, 319),
  1250: at(1050, 1325),
  1099: at(919, 1169),
  75: at(65, 80),
  250: at(210, 265),

  // "If a customer is worth €500 to you, a €2,350 website pays for itself with five":
  // five of these must always cover The Zenith.
  500: at(400, 500),
  // What a freelancer charges for 5 pages. The source is in pounds, so these are its own figures.
  1800: at(1500, 1900),
  3600: at(3000, 3800),
  // The made-up bookkeeper's prices on /services/website-in-a-week.
  280: at(240, 300),
  600: at(500, 650),
  // The budget brackets on /project-request.
  1000: at(800, 1000),
  2500: at(2000, 2500),
  5000: at(4000, 5000),
  // Old prices still in three blog posts (Docs/Blog_Price_Updates.md). Delete once those are updated.
  1750: at(1450, 1850),
  3750: at(3150, 3950),
};

/** Amounts written as a range, matched whole: what agencies charge. */
export const localRanges: Record<string, Record<Exclude<Currency, "EUR">, string>> = {
  "€15k–50k+": { GBP: "£12k–40k+", USD: "$15k–50k+" },
};
