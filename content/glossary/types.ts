import type { CtaLink } from "@/lib/types";
import type { Source } from "@/content/comparisons/types";
import type { ResourceTopic } from "@/content/resources/types";

/**
 * /glossary: plain definitions of the terms Zenith Digital's buyers search
 * before they hire anyone (owner, 30 Nov 2026). Each entry answers "what is
 * X" in its first 40 to 60 words, says how Zenith Digital handles it, and
 * links to the page that sells the work. Ranked by what already brings people
 * to the site in Search Console; see glossary-brief.md on the Desktop.
 *
 * Rules every entry follows (CLAUDE.md §14 plus the migration-guide skill):
 * every platform fact links to the vendor's own documentation in `sources`,
 * no invented figures, no em dashes, "Zenith Digital" never shortened.
 */

/** The hub's grouping. Kept small on purpose: a filter, not a taxonomy. */
export type GlossaryCategory = "wix" | "migration" | "seo-aeo" | "build";

export type GlossaryTerm = {
  /** URL: /glossary/[slug]. */
  slug: string;
  /**
   * The owner's approval. Off until the owner has checked the facts; nothing
   * goes live without it, whatever `releaseDate` says.
   */
  publish: boolean;
  /**
   * ISO date (YYYY-MM-DD) the term goes live, for the weekly releases. An
   * approved term with a future date waits; no date means live as soon as it
   * is approved. Read at build time: the daily rebuild
   * (.github/workflows/daily-rebuild.yml) is what releases it on the day.
   */
  releaseDate?: string;
  /** The term as people search it. The page H1. */
  term: string;
  /** Other names for the same thing, shown under the H1 ("Also called"). */
  alsoCalled?: string[];
  category: GlossaryCategory;
  /** Lets the resources hub list the term under its topic filters. */
  topics: ResourceTopic[];
  /** ISO date the entry was last checked against its sources. */
  updated: string;
  seo: { title: string; description: string };
  /** 40 to 60 words that answer "what is X" on their own. Rendered first. */
  short: string;
  /**
   * One line, under 20 words, for the cards that point at this term: the hub
   * and other terms' "Keep exploring". Says what it is, not just its name.
   */
  summary: string;
  /** Why it matters to a business owner. One or two short paragraphs. */
  whyItMatters: string[];
  /** "How Zenith Digital handles it": one practice per bullet. */
  howWeHandle: string[];
  /** A real project or a plain worked example. Optional: never invented. */
  example?: string;
  /** "Common mistakes": one per bullet, cause then consequence. */
  mistakes: string[];
  /** Two to four questions, each carrying the term, answered in the first sentence. */
  faq: { q: string; a: string }[];
  /** Other glossary slugs. Only published ones render. */
  related: string[];
  /** Where the reader goes next: the guide, post or service page that sells the work. */
  next: { label: string; href: string; desc: string }[];
  sources: Source[];
  /** Overrides the default closing CTA when a term has a better one. */
  cta?: CtaLink;
  /**
   * The free audit ask in the sticky column beside the body, tied to this
   * term (owner, 30 Nov 2026). Two short lines: who it's for, then what they
   * get. Stay inside what /free-website-audit promises: a hand review, a
   * video walkthrough, the fix order, within 2 business days.
   */
  audit: { heading: string; paragraph: string };
};
