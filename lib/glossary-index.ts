import type { Metadata } from "next";

import {
  allTerms,
  glossaryCategories,
  glossaryHub,
  glossaryLive,
  publishedTerms,
  type GlossaryCategory,
  type GlossaryTerm,
} from "@/content/glossary";
import { glossaryTemplate as t } from "@/content/glossary/template";
import { detailSlugs } from "@/content/case-studies";
import { routableComparisons } from "@/content/comparisons";
import { allMigrationGuides, migrationGuideSlugs } from "@/content/migration-guides";
import { allResources, publishedResources } from "@/content/resources";
import { routableServicePages, servicePageSlugs } from "@/content/service-pages";
import type { RelatedCard } from "@/components/sections/RelatedCards";
import { ORG_ID, SITE } from "@/lib/schema";
import { defaultShareImages } from "@/lib/shareImage";

/**
 * Routing and lookups for /glossary (glossary brief, 30 Nov 2026). The gating
 * follows the resources hub exactly (lib/resources-index.ts): production routes
 * only the published terms, and the hub only once `glossaryLive` is on.
 *
 * PREVIEW. PREVIEW_UNPUBLISHED=1 routes everything, drafts included, so the
 * owner can review the hub and the terms before flipping their flags. Those
 * pages are noindexed (an unpublished term, a hub that isn't live) and never
 * reach the sitemap, which reads the published set only.
 */

const PREVIEW = process.env.PREVIEW_UNPUBLISHED === "1";

/** The hub has a route: live, or in a preview build. */
export const glossaryRoutable = glossaryLive || PREVIEW;

/** A to Z, numbers first ("301 redirect" before "Editor X"). */
function byTerm(a: GlossaryTerm, b: GlossaryTerm) {
  return a.term.localeCompare(b.term, "en", { numeric: true, sensitivity: "base" });
}

/** Terms with a route, A to Z: the published ones, plus drafts in preview. */
export const routableTerms: GlossaryTerm[] = [...(PREVIEW ? allTerms : publishedTerms)].sort(byTerm);

export function getRoutableTerm(slug: string): GlossaryTerm | undefined {
  return routableTerms.find((term) => term.slug === slug);
}

/** A term's own URL. */
export const termHref = (slug: string) => `${t.path}/${slug}`;

/** A category's view of the hub. A real link: it works without JavaScript. */
export const categoryHref = (category: GlossaryCategory) => `${t.path}?category=${category}`;

export function isGlossaryCategory(value: string): value is GlossaryCategory {
  return value in glossaryCategories;
}

/** A term's meta title, always naming Zenith Digital. */
export function termTitle(term: GlossaryTerm): string {
  return term.seo.title.includes("Zenith Digital") ? term.seo.title : `${term.seo.title}${t.titleSuffix}`;
}

/**
 * The first sentence of a definition, for the cards. A full stop only ends
 * the sentence when a capital or a digit follows, so "e.g. a" stays whole.
 */
export function firstSentence(text: string): string {
  return text.match(/^[\s\S]+?[.!?](?=\s+[A-Z0-9"“]|\s*$)/)?.[0] ?? text;
}

/** "Studio Editor or Wix Studio Editor": the "Also called" names, as a phrase. */
export function namesList(names: string[]): string {
  return new Intl.ListFormat("en-GB", { type: "disjunction" }).format(names);
}

/** "30 Nov 2026", as in the comparisons' sources line (en-GB writes "Sept"). */
export function dayMonthYear(iso: string): string {
  return new Date(iso)
    .toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })
    .replace("Sept", "Sep");
}

/** "November 2026", as on the comparisons' short answer. */
export function monthYear(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });
}

/** The newest `updated` across a set of terms. */
export function latestUpdated(terms: GlossaryTerm[]): string | undefined {
  return terms.map((term) => term.updated).sort().at(-1);
}

// ---------------------------------------------------------------------------
// The A to Z
// ---------------------------------------------------------------------------

/** The bar's order: digits first, then A to Z. */
export const LETTERS = [t.hub.digits, ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];

/** The letter a term files under: its first letter, or "0-9" for anything else. */
export function letterOf(term: GlossaryTerm): string {
  const first = term.term.trim().charAt(0).toUpperCase();
  return /[A-Z]/.test(first) ? first : t.hub.digits;
}

/** `letter-w`, `letter-0-9`. */
export const letterAnchor = (letter: string) => `letter-${letter.toLowerCase()}`;

/** Terms grouped by letter, in bar order, skipping empty letters. Input stays A to Z. */
export function groupByLetter(terms: GlossaryTerm[]): { letter: string; terms: GlossaryTerm[] }[] {
  return LETTERS.map((letter) => ({ letter, terms: terms.filter((term) => letterOf(term) === letter) })).filter(
    (group) => group.terms.length > 0,
  );
}

/** Categories that have at least one routable term, in the content's order, with counts. */
export function categoryCounts(terms: GlossaryTerm[]) {
  return (Object.keys(glossaryCategories) as GlossaryCategory[])
    .map((key) => ({ key, label: glossaryCategories[key], count: terms.filter((term) => term.category === key).length }))
    .filter((c) => c.count > 0);
}

// ---------------------------------------------------------------------------
// Around a term
// ---------------------------------------------------------------------------

/** The terms either side, A to Z across the routable set. No wrap-around. */
export function neighbours(slug: string): { prev: GlossaryTerm | null; next: GlossaryTerm | null } {
  const i = routableTerms.findIndex((term) => term.slug === slug);
  return {
    prev: i > 0 ? routableTerms[i - 1] : null,
    next: i >= 0 && i < routableTerms.length - 1 ? routableTerms[i + 1] : null,
  };
}

/** `related`, only the slugs that have a route, so a card never links a 404. */
export function relatedTerms(term: GlossaryTerm): GlossaryTerm[] {
  return term.related
    .map((slug) => getRoutableTerm(slug))
    .filter((related): related is GlossaryTerm => related !== undefined && related.slug !== term.slug);
}

const guideSlugs = new Set(allMigrationGuides.map((g) => g.slug));

/** What a link is, read from its path, for the "Keep exploring" cards. */
function kindOf(href: string): { kind: string; icon: string } {
  const [, section, slug] = href.split(/[/?#]/);
  const k = t.kinds;
  switch (section) {
    case "blog":
      return k.article;
    case "services":
      return slug && guideSlugs.has(slug) ? k.migrationGuide : k.service;
    case "compare":
      return k.comparison;
    case "tools":
      return k.tool;
    case "industries":
      return k.industry;
    case "glossary":
      return slug ? k.glossaryTerm : k.glossary;
    case "resources": {
      const resource = allResources.find((r) => r.slug === slug);
      return { kind: resource?.hero.eyebrow ?? k.resource.kind, icon: k.resource.icon };
    }
    default:
      return k.page;
  }
}

/**
 * Whether a link's page has a route in this build, for the content this repo
 * gates (free resources, comparisons, service pages and guides, terms). Blog
 * posts live in Sanity and can't be checked here, so they pass.
 */
function hasRoute(href: string): boolean {
  const [, section, slug] = href.split(/[/?#]/);
  if (!slug) return true;
  switch (section) {
    case "resources":
      return (PREVIEW ? allResources : publishedResources).some((r) => r.slug === slug);
    case "compare":
      return routableComparisons.some((c) => c.slug === slug);
    case "services":
      // servicePageSlugs also has the two packages with a page of their own.
      return routableServicePages.some((p) => p.slug === slug) || servicePageSlugs.has(slug) || migrationGuideSlugs.has(slug);
    case "glossary":
      return Boolean(getRoutableTerm(slug));
    case "case-studies":
      return detailSlugs.has(slug);
    default:
      return true;
  }
}

/** One card in the "Keep exploring" slider. */
export type ExploreCard = RelatedCard & { desc: string };

/**
 * "Keep exploring": the term's `next` links (the guide, post or service that
 * sells the work) first, then its related terms, as one slider (owner, 30 Nov
 * 2026). Links whose page isn't live yet are left out (the migration
 * checklist, while it's unpublished), and so are related terms without a
 * route, so a published term never links a 404.
 */
export function exploreCards(term: GlossaryTerm): ExploreCard[] {
  const links = term.next
    .filter((n) => hasRoute(n.href))
    .map((n) => ({ ...kindOf(n.href), label: n.label, href: n.href, desc: n.desc }));
  const terms = relatedTerms(term).map((r) => ({
    ...t.kinds.glossaryTerm,
    label: r.term,
    href: termHref(r.slug),
    desc: r.summary,
  }));
  return [...links, ...terms];
}

// ---------------------------------------------------------------------------
// The hub's metadata and JSON-LD, shared by /glossary and its category views
// ---------------------------------------------------------------------------

const HUB_URL = `${SITE}${t.path}`;
/** The DefinedTermSet's id: every term's `inDefinedTermSet` points here. */
export const GLOSSARY_SET_ID = `${HUB_URL}#set`;
export const GLOSSARY_HUB_URL = HUB_URL;

/**
 * Every view of the hub (?category=) canonicalises to /glossary: they're
 * views, not pages. Noindexed until the owner turns `glossaryLive` on.
 */
export const glossaryHubMetadata: Metadata = {
  title: glossaryHub.seo.title,
  description: glossaryHub.seo.description,
  alternates: { canonical: t.path },
  ...(glossaryLive ? {} : { robots: { index: false, follow: false } }),
  openGraph: {
    type: "website",
    url: t.path,
    title: glossaryHub.seo.title,
    description: glossaryHub.seo.description,
    images: defaultShareImages.openGraph,
  },
  twitter: {
    card: "summary_large_image",
    title: glossaryHub.seo.title,
    description: glossaryHub.seo.description,
    images: defaultShareImages.twitter,
  },
};

/** The hub's JSON-LD: one DefinedTermSet naming every routable term. */
export function glossaryHubGraph() {
  return {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    "@id": GLOSSARY_SET_ID,
    name: glossaryHub.h1,
    description: glossaryHub.seo.description,
    url: HUB_URL,
    inLanguage: "en-GB",
    publisher: { "@id": ORG_ID },
    hasDefinedTerm: routableTerms.map((term) => ({
      "@type": "DefinedTerm",
      "@id": `${SITE}${termHref(term.slug)}#term`,
      name: term.term,
      description: term.short,
      url: `${SITE}${termHref(term.slug)}`,
    })),
  };
}
