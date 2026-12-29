import type { CtaLink } from "@/lib/types";

/**
 * One price with what it covers (components/sections/pricing/PriceBlock.tsx):
 * the migration guides, the migration service and the landing page service.
 * Those are priced on their own, so they show their own price and not the three
 * website packages. The numbers come from each page's content; this file has the
 * shape and the words around them.
 */
export type PriceBlockData = {
  heading: string;
  /** "From €1,250" */
  price: string;
  /** "fixed, one-time" */
  terms: string;
  timeline: string;
  note: string;
  included: string[];
  /** What makes it cost more. */
  drivers: string[];
  ctas: CtaLink[];
};

export const priceBlockLabels = {
  timeline: "How long it takes",
  included: "What it covers",
  drivers: "What moves the price",
  allPrices: { label: "See all our prices", href: "/pricing" },
};
