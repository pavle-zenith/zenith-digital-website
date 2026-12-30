"use client";

import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";

import type { Currency } from "@/content/fx";
import { CURRENCY_COOKIE, isCurrency, type PriceIn } from "@/lib/currency";

const listeners = new Set<() => void>();
const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => void listeners.delete(fn);
};
const read = (): Currency => {
  const c = document.documentElement.dataset.currency;
  return isCurrency(c) ? c : "EUR";
};

/** The visitor's currency. Euros on the server and while React starts up, so the HTML always matches. */
export const useCurrency = () => useSyncExternalStore(subscribe, read, () => "EUR" as Currency);

/** Every price on the site follows, until the browser is closed. */
export function setCurrency(currency: Currency) {
  document.cookie = `${CURRENCY_COOKIE}=${currency}; path=/; samesite=lax`;
  document.documentElement.dataset.currency = currency;
  listeners.forEach((fn) => fn());
}

/** Prices agreed with one client, or written for one market: they stay exactly as written. */
const AS_WRITTEN = ["/proposal/", "/izrada-sajtova", "/partner-showcase"];

/**
 * One of our prices in the visitor's currency. Written by `money()`, never by hand.
 *
 * The page arrives with the euro price in it. Until React has loaded, CSS shows the
 * other currency from the data attributes (`.money` in globals.css), so nothing
 * changes in front of the visitor. After that it's plain text, so it can be copied
 * and read out like any other word.
 */
export function LocalPrice({ price }: { price: PriceIn }) {
  const currency = useCurrency();
  const path = usePathname();
  if (AS_WRITTEN.some((start) => path?.startsWith(start))) return <span>{price.EUR}</span>;
  if (currency !== "EUR") return <span>{price[currency]}</span>;
  return (
    <span className="money" data-gbp={price.GBP} data-usd={price.USD}>
      <span>{price.EUR}</span>
    </span>
  );
}
