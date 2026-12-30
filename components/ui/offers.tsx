import { Fragment, type ReactNode } from "react";

import { keepLastPlain } from "@/components/sections/free-audit/keepLast";
import { money } from "@/components/ui/money";
import { OfferLink } from "@/components/ui/OfferLink";
import { websitePackage } from "@/content/packages";

/** What turns into a link, and where it goes. */
const LINKS: Record<string, string> = {
  ...Object.fromEntries((["week", "ascent"] as const).map(websitePackage).flatMap((p) => (p.page ? [[p.name, p.page.href]] : []))),
  "website migration service": "/services/website-migration",
};
// The last words of a text are held together with no-break spaces (keepLast), so either space counts.
const NAMES = new RegExp(`(${Object.keys(LINKS).map((n) => n.replace(/ /g, "[ \\u00a0]")).join("|")})`);

/**
 * `keepLast` that also links the packages with a page of their own, the first time
 * a text names each (owner, 30 Dec 2026). For answers and short summaries. The
 * content stays plain text, so the schema built from it does too.
 */
export function withOffers(text: string): ReactNode {
  const seen = new Set<string>();
  return keepLastPlain(text)
    .split(NAMES)
    .map((part, i) => {
      const name = part.replace(/\u00a0/g, " ");
      if (i % 2 === 0 || seen.has(name)) return <Fragment key={i}>{money(part)}</Fragment>;
      seen.add(name);
      return (
        <OfferLink key={i} href={LINKS[name]}>
          {part}
        </OfferLink>
      );
    });
}
