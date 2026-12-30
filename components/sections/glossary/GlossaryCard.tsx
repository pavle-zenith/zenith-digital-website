import Link from "next/link";

import { keepLast, keepLastPlain } from "@/components/sections/free-audit/keepLast";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { glossaryCategories, type GlossaryTerm } from "@/content/glossary";
import { glossaryTemplate as t } from "@/content/glossary/template";
import { termHref } from "@/lib/glossary-index";

/**
 * One term as a card, on the hub and under a term's "Related terms": the
 * resource cards' body without a cover (rounded card, 1px rule, light ground,
 * the type pill), here carrying the category and its icon, then the term
 * with the site's inline arrow and its one-line `summary`.
 *
 * The whole card is one link. `type-card` sets the card scale: 18px title,
 * 14px text.
 */
export function GlossaryCard({ term }: { term: GlossaryTerm }) {
  return (
    <Link
      href={termHref(term.slug)}
      className="type-card group flex h-full flex-col rounded-card border border-light-border bg-light-bg p-6 transition hover:border-light-muted/50 hover:bg-light-surface"
    >
      <span className="inline-flex items-center gap-1.5 self-start rounded-full border border-light-border bg-light-bg px-2.5 py-0.5 font-mono text-label uppercase track-label text-light-muted">
        <FeatureIcon name={t.categoryIcons[term.category]} className="h-3.5 w-3.5" />
        {glossaryCategories[term.category]}
      </span>
      <span className="mt-5 block font-display text-h3 font-medium leading-snug tracking-tight text-light-text">
        <ArrowLabel text={term.term} />
      </span>
      {/* No `block` here: it would override line-clamp's display and unclamp it. */}
      <span className="mt-2 line-clamp-3 text-body leading-relaxed text-light-muted">{keepLast(term.summary)}</span>
    </Link>
  );
}

/**
 * A link label with the site's inline arrow. The last few words and the arrow are
 * one piece, so the arrow never wraps onto a line of its own (a no-break space
 * alone doesn't hold it). Every card title with an arrow uses it.
 */
export function ArrowLabel({ text }: { text: string }) {
  const label = keepLastPlain(text);
  const cut = label.lastIndexOf(" ") + 1;
  return (
    <>
      {label.slice(0, cut)}
      <span className="whitespace-nowrap">
        {label.slice(cut)}{" "}
        <span aria-hidden className="btn-arrow">
          &rarr;
        </span>
      </span>
    </>
  );
}
