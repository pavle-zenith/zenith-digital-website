import { createElement, type ReactNode } from "react";

import { LocalPrice } from "@/components/ui/LocalPrice";
import { splitPrices } from "@/lib/currency";

/**
 * A text with our prices in the visitor's currency: `money("From €750, fixed")`.
 * `keepLast` and `words` do this already, so only a text that uses neither needs it.
 * An amount that isn't in content/currencies.ts stays in euros.
 */
export function money(text: string): ReactNode {
  const parts = splitPrices(text);
  if (parts.every((part) => typeof part === "string")) return text;
  // One element, so that in a flex row the text around a price doesn't fall apart into columns.
  return createElement(
    "span",
    null,
    ...parts.map((part) => (typeof part === "string" ? part : createElement(LocalPrice, { price: part }))),
  );
}
