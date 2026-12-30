import { fx, type Currency } from "@/content/fx";
import { inWords, localAmount, priceText } from "@/lib/currency";

/**
 * The website cost calculator's pricing logic (cost calculator brief, 20 Nov
 * 2026). Pure: answers and a price book in, estimate out. No React, no
 * state, so the page renders the default estimate on the server and the
 * client island reruns the same function on every change. Tested by
 * lib/website-cost.test.mjs.
 *
 * NO PRICE IS TYPED HERE. Every figure arrives in the `PriceBook`, which
 * content/tools/price-book.ts builds on the server from where each price is
 * published: content/packages.ts, landing-pages.ts
 * (`landingPrices`, `landingPackage`), website-migration.ts, and the
 * vendor plans in content/comparisons/vendors.ts. The book is plain data, so
 * it crosses to the client island as a prop and the island never bundles
 * those content files. Anything without a published number is "quoted" and
 * stays out of the totals.
 *
 * Our own prices are never converted: `bookIn()` swaps the whole book for the
 * set pounds or dollars in content/currencies.ts before anything is worked out,
 * and they show exactly as published, so €399 stays €399 and £329 stays £329.
 *
 * Everyone else's money stays in its own currency (vendors USD, market GBP)
 * inside an Estimate. Conversion happens only in `show()` and `yearOne()`, at
 * render, at the ECB rates in content/fx.ts. Those figures are rounded to the
 * nearest 10 in all three currencies, and flagged `approx` when converting
 * or rounding changed them, so the page can mark them "≈".
 */

/* ------------------------------------------------------------------ *
 * The price book
 * ------------------------------------------------------------------ */

/** A one-time package: Website in a week or The Zenith. */
type Package = {
  name: string;
  /** As published: "€750", "€2,350". */
  price: string;
  /** "Paid upfront", "50% to start, 50% at launch". */
  terms: string;
  /** "30 days". */
  delivery: string;
  /** The most pages it covers. */
  pages: number;
};

type Plan = { name: string; perMonth: number };

export type PriceBook = {
  /** What our prices below are in. Vendor plans are always USD. */
  currency: Currency;
  week: Package;
  zenith: Package;
  /** The monthly package, with The Zenith's website in it. */
  ascent: { name: string; perMonth: number; minimumMonths: number; delivery: string };
  /**
   * Moving a site keeps its own published price until the owner changes it
   * (29 Dec 2026): from `price` up to `pages`, then `upTo`.
   */
  migration: { name: string; price: string; priceNote: string; pages: number; upTo: string };
  landing: {
    name: string;
    /** From landingPrices: the first page, then what a second one adds. */
    first: number;
    second: number;
    maxPages: number;
    priceNote: string;
    /** "Live in about a week". */
    timeline: string;
  };
  migrationTimeline: string;
  /** Vendor list prices, USD a month. */
  plans: {
    wixBasic: Plan;
    wixStandard: Plan;
    shopifyBasic: Plan;
    vercelPro: Plan;
    sanityFree: Plan;
  };
};

/** Owner decisions, 20 Nov and 29 Dec 2026. Rules, not prices. */
export const RULES = {
  /** An online store is The Zenith up to this many products; over it, quoted. */
  storeProducts: 100,
  /** This many of The Zenith's extras put a small migration at its higher price. */
  migrationExtras: 2,
  /** The pages slider's top stop, which reads "20+". */
  maxPages: 20,
} as const;

/* ------------------------------------------------------------------ *
 * Inputs
 * ------------------------------------------------------------------ */

export type Need = "new" | "migration" | "landing";
export type PlatformKey = "wix" | "custom" | "shopify";
export type ExtraKey = "cms" | "integrations" | "copy" | "store" | "languages";

export type CostInput = {
  need: Need;
  /** 1 to RULES.maxPages, the top stop reading "20+". */
  pages: number;
  platform: PlatformKey;
  extras: ExtraKey[];
  /** Product count, used only with the online store. */
  products: number;
  /** Pay monthly with The Search Ascent. New websites only; ignored otherwise. */
  monthly: boolean;
};

/** Extras only The Zenith has: any one of them makes a small site The Zenith. */
export const ZENITH_EXTRAS: ExtraKey[] = ["cms", "integrations", "copy"];
/** Extras a landing page already includes (its "What you get"). */
export const LANDING_INCLUDES: ExtraKey[] = ["copy"];
/** Extras quoted on top of a landing page: its form emails you, a CRM or booking tool is extra. */
export const LANDING_QUOTED: ExtraKey[] = ["integrations"];
/** Extras that make a landing page a website. */
export const WEBSITE_ONLY: ExtraKey[] = ["cms", "store"];

/** New website, Website in a week's page count, Wix Studio, no extras. */
export function defaultInput(book: PriceBook): CostInput {
  return { need: "new", pages: book.week.pages, platform: "wix", extras: [], products: 25, monthly: false };
}

/* ------------------------------------------------------------------ *
 * Output
 * ------------------------------------------------------------------ */

/** `ours`: a price of our own, shown exactly as published. */
export type Money = { amount: number; currency: Currency; ours?: true };

export type Price =
  | { kind: "fixed"; value: Money }
  | { kind: "from"; value: Money }
  | { kind: "range"; low: Money; high: Money }
  | { kind: "quoted" };

export type BuildTier = "landing" | "week" | "zenith" | "ascent" | "migration" | "range" | "quoted";
export type QuotedItem = "build" | "platform" | "integrations" | "languages";

export type PlatformPlan = {
  key: "wix-basic" | "wix-standard" | "shopify-basic" | "vercel-sanity" | "custom-store";
  /** "Wix Studio Basic"; empty when quoted. */
  name: string;
  /** Twelve months of the plan, in the vendor's currency; quoted for a custom-code store. */
  price: Price;
  /** The vendor's monthly figure, for the detail line. */
  perMonth: Money | null;
};

export type Estimate = {
  /** The answers as estimated: a landing page that became a website reads "new". */
  input: CostInput;
  /** Why a landing page became a website, if it did. */
  switched: null | "landing-pages" | "landing-extra";
  build: {
    tier: BuildTier;
    /** The package's name, or "Website migration"; empty when quoted. */
    name: string;
    price: Price;
    pages: number;
    /** The one extra that puts a small migration in the range. */
    rangeExtra: ExtraKey | null;
    quotedReason: null | "pages" | "products";
    /** "Paid upfront": the package's payment terms. */
    priceNote: string;
  };
  platform: PlatformPlan;
  extras: {
    /** Extras the build covers. */
    included: ExtraKey[];
    /** Extras scoped on the call. */
    quoted: ExtraKey[];
  };
  /** Paid monthly: The Search Ascent, twelve months of it. */
  monthly: boolean;
  /** The Search Ascent can carry this site, so the page may offer it. */
  canBeMonthly: boolean;
  /** Typical timeline, or null when the build is quoted. */
  timeline: string | null;
  quoted: QuotedItem[];
};

/** "From €1,250" -> 1250, "£625" -> 625. */
export function amountIn(price: string): number {
  const m = price.match(/[€£$]\s?([\d,]+)/);
  if (!m) throw new Error(`website-cost: no amount in "${price}"`);
  return Number(m[1].replace(/,/g, ""));
}

export const ours = (amount: number, currency: Currency): Money => ({ amount, currency, ours: true });
const usd = (amount: number): Money => ({ amount, currency: "USD" });

/** The same book with our prices in another currency (content/currencies.ts). */
export function bookIn(book: PriceBook, currency: Currency): PriceBook {
  if (currency === book.currency) return book;
  const text = (price: string) => priceText(price, currency);
  const n = (euros: number) => localAmount(euros, currency);
  return {
    ...book,
    currency,
    week: { ...book.week, price: text(book.week.price) },
    zenith: { ...book.zenith, price: text(book.zenith.price) },
    ascent: { ...book.ascent, perMonth: n(book.ascent.perMonth) },
    migration: { ...book.migration, price: text(book.migration.price), upTo: text(book.migration.upTo) },
    landing: { ...book.landing, first: n(book.landing.first), second: n(book.landing.second) },
  };
}

/** A published price string as a Price: "From €1,250" or "€750". */
function priceOf(published: string, currency: Currency): Price {
  const value = ours(amountIn(published), currency);
  return /^from\b/i.test(published) ? { kind: "from", value } : { kind: "fixed", value };
}

const clamp = (n: number, lo: number, hi: number) =>
  Math.min(hi, Math.max(lo, Math.round(Number.isFinite(n) ? n : lo)));

/** "Live in about a week" -> "About a week". */
function sentence(timeline: string): string {
  const t = timeline.replace(/^live in\s+/i, "");
  return t.charAt(0).toUpperCase() + t.slice(1);
}

function platformPlan(book: PriceBook, platform: PlatformKey, store: boolean): PlatformPlan {
  const year = (perMonth: number): Price => ({ kind: "fixed", value: usd(perMonth * 12) });
  if (platform === "wix") {
    // A store needs the first Wix Studio plan that takes payments.
    const plan = store ? book.plans.wixStandard : book.plans.wixBasic;
    return {
      key: store ? "wix-standard" : "wix-basic",
      name: `Wix Studio ${plan.name}`,
      price: year(plan.perMonth),
      perMonth: usd(plan.perMonth),
    };
  }
  if (platform === "shopify") {
    const plan = book.plans.shopifyBasic;
    return { key: "shopify-basic", name: `Shopify ${plan.name}`, price: year(plan.perMonth), perMonth: usd(plan.perMonth) };
  }
  // Custom code: Vercel Pro hosting and Sanity's free plan (owner, 20 Nov
  // 2026). A store on custom code needs a commerce backend with no published
  // price, so the plan is quoted.
  if (store) return { key: "custom-store", name: "", price: { kind: "quoted" }, perMonth: null };
  const { vercelPro: host, sanityFree: cms } = book.plans;
  return {
    key: "vercel-sanity",
    name: `Vercel ${host.name} and Sanity ${cms.name}`,
    price: year(host.perMonth + cms.perMonth),
    perMonth: usd(host.perMonth + cms.perMonth),
  };
}

/** The estimate for one set of answers. */
export function estimate(raw: CostInput, book: PriceBook): Estimate {
  const extras = [...new Set(raw.extras)];
  const pages = clamp(raw.pages, 1, RULES.maxPages);
  let need = raw.need;
  let switched: Estimate["switched"] = null;

  // A landing page grows into a website at 3 or more pages (Website in a week
  // covers up to 5), or with a blog or a store, which a landing page doesn't carry.
  if (need === "landing") {
    if (pages > book.landing.maxPages) {
      need = "new";
      switched = "landing-pages";
    } else if (extras.some((e) => WEBSITE_ONLY.includes(e))) {
      need = "new";
      switched = "landing-extra";
    }
  }

  const input: CostInput = { ...raw, need, pages, extras, products: clamp(raw.products, 1, 100000) };
  const store = need !== "landing" && extras.includes("store");
  const zenithExtras = extras.filter((e) => ZENITH_EXTRAS.includes(e));
  const { week, zenith, ascent, migration } = book;
  const own = (amount: number) => ours(amount, book.currency);

  let build: Estimate["build"];
  let timeline: string | null;
  const packageBuild = (p: Package, tier: "week" | "zenith"): Estimate["build"] => ({
    tier,
    name: p.name,
    price: priceOf(p.price, book.currency),
    pages,
    rangeExtra: null,
    quotedReason: null,
    priceNote: p.terms,
  });

  if (need === "landing") {
    build = {
      tier: "landing",
      name: book.landing.name,
      price: { kind: "fixed", value: own(book.landing.first + (pages - 1) * book.landing.second) },
      pages,
      rangeExtra: null,
      quotedReason: null,
      priceNote: book.landing.priceNote,
    };
    timeline = sentence(book.landing.timeline);
  } else if (pages > zenith.pages || (store && input.products > RULES.storeProducts)) {
    build = {
      tier: "quoted",
      name: "",
      price: { kind: "quoted" },
      pages,
      rangeExtra: null,
      quotedReason: pages > zenith.pages ? "pages" : "products",
      priceNote: "",
    };
    timeline = null;
  } else if (need === "migration") {
    const low = own(amountIn(migration.price));
    const high = own(amountIn(migration.upTo));
    const larger = store || pages > migration.pages || zenithExtras.length >= RULES.migrationExtras;
    // One extra sits between the two published prices (owner, 20 Nov 2026).
    const between = !larger && zenithExtras.length === 1;
    build = {
      tier: between ? "range" : "migration",
      name: migration.name,
      price: larger
        ? { kind: "fixed", value: high }
        : between
          ? { kind: "range", low, high }
          : { kind: "from", value: low },
      pages,
      rangeExtra: between ? zenithExtras[0] : null,
      quotedReason: null,
      priceNote: migration.priceNote,
    };
    timeline = book.migrationTimeline;
  } else if (store || input.platform === "shopify" || pages > week.pages || zenithExtras.length) {
    // Website in a week is never on Shopify (owner, 29 Dec 2026).
    build = packageBuild(zenith, "zenith");
    timeline = zenith.delivery;
  } else {
    build = packageBuild(week, "week");
    // The 7 days start when the content is in.
    timeline = `${week.delivery}, once we have your content`;
  }

  // The Search Ascent includes a new website, so it can take the place of any
  // website price except a quoted one. Year one is twelve months of it.
  const canBeMonthly = need === "new" && build.tier !== "quoted";
  const monthly = raw.monthly && canBeMonthly;
  if (monthly) {
    build = {
      tier: "ascent",
      name: ascent.name,
      price: { kind: "fixed", value: own(ascent.perMonth * 12) },
      pages,
      rangeExtra: null,
      quotedReason: null,
      priceNote: "",
    };
    timeline = ascent.delivery;
  }

  const plan = platformPlan(book, input.platform, store);
  // The monthly price covers the hosting (owner, 30 Dec 2026).
  const platform: PlatformPlan =
    monthly && plan.price.kind !== "quoted" ? { ...plan, price: { kind: "fixed", value: own(0) } } : plan;

  const included =
    need === "landing"
      ? extras.filter((e) => LANDING_INCLUDES.includes(e))
      : build.tier === "quoted"
        ? []
        : extras.filter((e) => e !== "languages");

  const quoted: QuotedItem[] = [];
  if (build.price.kind === "quoted") quoted.push("build");
  if (platform.price.kind === "quoted") quoted.push("platform");
  const quotedExtras = extras.filter(
    (e): e is "integrations" | "languages" =>
      e === "languages" || (need === "landing" && LANDING_QUOTED.includes(e)),
  );
  quoted.push(...quotedExtras);

  return {
    input,
    switched,
    build,
    platform,
    extras: { included, quoted: quotedExtras },
    monthly,
    canBeMonthly,
    timeline,
    quoted,
  };
}

/* ------------------------------------------------------------------ *
 * Rendering in a currency
 * ------------------------------------------------------------------ */

/** A price in the display currency. `approx` when any part was converted. */
export type Shown =
  | { kind: "fixed" | "from" | "range"; low: number; high: number; currency: Currency; approx: boolean }
  | { kind: "quoted"; low: 0; high: 0; currency: Currency; approx: false };

const round10 = (n: number) => Math.round(n / 10) * 10;

/**
 * One amount in the display currency, rounded to the nearest 10 in every
 * currency (owner, 20 Nov 2026), so a vendor's US$144 shows as ≈US$140 in
 * dollars just as it shows ≈€140 in euros. `approx` when converting or
 * rounding changed the figure. Our own prices come in the display currency
 * already (`bookIn`) and stay exactly as published.
 */
export function convert(m: Money, to: Currency): { amount: number; approx: boolean } {
  if (m.currency === to && (m.ours || to === "EUR")) return { amount: m.amount, approx: false };
  const exact = m.currency === to ? m.amount : (m.amount / fx.perEuro[m.currency]) * fx.perEuro[to];
  const amount = round10(exact);
  return { amount, approx: m.currency !== to || amount !== m.amount };
}

/** The exact euro value, unrounded: for drawing amounts on one shared scale. */
export function inEuro(m: Money): number {
  return m.amount / fx.perEuro[m.currency];
}

export function show(price: Price, to: Currency): Shown {
  if (price.kind === "quoted") return { kind: "quoted", low: 0, high: 0, currency: to, approx: false };
  if (price.kind === "range") {
    const low = convert(price.low, to);
    const high = convert(price.high, to);
    return { kind: "range", low: low.amount, high: high.amount, currency: to, approx: low.approx || high.approx };
  }
  const v = convert(price.value, to);
  return { kind: price.kind, low: v.amount, high: v.amount, currency: to, approx: v.approx };
}

/**
 * Year one = build + platform plan, in the display currency: the sum of the
 * two figures as shown, so the rows visibly add up, with "≈" if either was
 * converted. A quoted build makes the year quoted; a quoted platform plan
 * stays out of the total and is listed as scoped on the call.
 */
export function yearOne(e: Estimate, to: Currency): Shown {
  const build = show(e.build.price, to);
  if (build.kind === "quoted") return build;
  const plan = show(e.platform.price, to);
  return {
    kind: build.kind,
    low: build.low + plan.low,
    high: build.high + plan.high,
    currency: to,
    approx: build.approx || plan.approx,
  };
}

/** "€1,250", "£110", "$144". */
export function money(amount: number, currency: Currency): string {
  return inWords(Math.round(amount), currency);
}

/** "€750", "≈£110", "€1,250 to €2,350", "From $1,325", or the quoted word. */
export function formatShown(s: Shown, quotedLabel = "Quoted"): string {
  if (s.kind === "quoted") return quotedLabel;
  const approx = s.approx ? "≈" : "";
  if (s.kind === "range") return `${approx}${money(s.low, s.currency)} to ${money(s.high, s.currency)}`;
  const figure = `${approx}${money(s.low, s.currency)}`;
  return s.kind === "from" ? `From ${figure}` : figure;
}

/** A price straight into a currency. */
export function formatPrice(price: Price, to: Currency, quotedLabel?: string): string {
  return formatShown(show(price, to), quotedLabel);
}
