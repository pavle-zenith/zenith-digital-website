import { localPrices, localRanges } from "@/content/currencies";
import { CURRENCIES, type Currency } from "@/content/fx";

/**
 * Which currency a visitor sees, and a euro price in it.
 *
 * middleware.ts reads the country our host works out from the visitor's
 * connection and leaves the currency in a cookie. A line in app/layout.tsx puts it
 * on <html data-currency> before anything is drawn, so pages stay static and no
 * price ever flickers from euros to pounds. Without a cookie (search engines, AI
 * crawlers, no JavaScript) it's euros.
 *
 * `?currency=GBP` on any link sets it by hand: that's how to look at the site as
 * a visitor from the UK or the US.
 */
export const CURRENCY_COOKIE = "zd-currency";

const POUNDS = ["GB", "IM", "JE", "GG"];
const DOLLARS = ["US", "PR", "VI", "GU", "AS", "MP", "UM"];

/** Pounds in the UK, dollars in the US, euros everywhere else. */
export function currencyFor(country: string | null | undefined): Currency {
  const code = country?.toUpperCase() ?? "";
  if (POUNDS.includes(code)) return "GBP";
  if (DOLLARS.includes(code)) return "USD";
  return "EUR";
}

/** Search engines and AI crawlers always read euros, the same as our schema. */
export const isCrawler = (userAgent: string | null) =>
  /bot|crawl|spider|slurp|lighthouse|facebookexternalhit|chatgpt|claude|perplexity|google-/i.test(userAgent ?? "");

export const isCurrency = (value: unknown): value is Currency => (CURRENCIES as unknown[]).includes(value);

/**
 * Runs in <head> before the first paint. The attribute is all the CSS needs to
 * show the right price before React has loaded (`.money` in globals.css).
 */
export const currencyScript = `(function(){try{var d=document,q=/[?&]currency=(eur|gbp|usd)\\b/i.exec(location.search),c=q&&q[1].toUpperCase();if(c)d.cookie="${CURRENCY_COOKIE}="+c+";path=/;samesite=lax";else c=(/(?:^|; )${CURRENCY_COOKIE}=(EUR|GBP|USD)/.exec(d.cookie)||[])[1];if(c)d.documentElement.dataset.currency=c}catch(e){}})()`;

const SYMBOL: Record<Currency, string> = { EUR: "€", GBP: "£", USD: "$" };

/** 1950, "GBP" -> "£1,950". */
export const inWords = (amount: number, currency: Currency) => `${SYMBOL[currency]}${amount.toLocaleString("en-GB")}`;

/** One of our euro amounts in another currency. Throws if nobody has set it, so a new price can't be forgotten. */
export function localAmount(euros: number, currency: Currency): number {
  if (currency === "EUR") return euros;
  const local = localPrices[euros];
  if (!local) throw new Error(`currencies: €${euros} has no price in pounds and dollars yet (content/currencies.ts)`);
  return local[currency];
}

/** A whole euro amount: "€2,350" but no part of "€1M+", "€140k" or "€0.30". The ranges come first, as they're written. */
const PRICE = new RegExp(`(${Object.keys(localRanges).map((r) => r.replace("+", "\\+")).join("|")}|€[\\d,]*\\d(?![\\dkM]|[.,]\\d))`);

export type PriceIn = Record<Currency, string>;

/** Splits a text at the prices we have in every currency. Everything else stays text. */
export function splitPrices(text: string): (string | PriceIn)[] {
  if (!text.includes("€")) return [text];
  return text
    .split(PRICE)
    .filter(Boolean)
    .map((part) => {
      if (!part.startsWith("€")) return part;
      const range = localRanges[part];
      if (range) return { EUR: part, ...range };
      const local = localPrices[Number(part.replace(/[€,]/g, ""))];
      return local ? { EUR: part, GBP: inWords(local.GBP, "GBP"), USD: inWords(local.USD, "USD") } : part;
    });
}

/** The same, as plain text in one currency: for the few places that can't hold an element. */
export const priceText = (text: string, currency: Currency) =>
  splitPrices(text)
    .map((part) => (typeof part === "string" ? part : part[currency]))
    .join("");
