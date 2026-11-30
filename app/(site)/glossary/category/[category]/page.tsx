import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/JsonLd";
import { GlossaryHub } from "@/components/sections/glossary/GlossaryHub";
import { glossaryCategories, type GlossaryCategory } from "@/content/glossary";
import {
  glossaryHubGraph,
  glossaryHubMetadata,
  glossaryRoutable,
  isGlossaryCategory,
  routableTerms,
} from "@/lib/glossary-index";

/**
 * One category's view of the hub, reached as /glossary?category=wix: the
 * filter's links carry the query, and next.config.ts rewrites it here, so the
 * filtered view is a static page that works without JavaScript. Canonical is
 * /glossary, as for every view of it.
 *
 * Every category gets a page, so a category link never 404s. One with no
 * routable terms yet shows the full list, the way the resources hub treats an
 * unknown filter, rather than an empty page.
 */
export const dynamicParams = false;

/**
 * Every category, even before the glossary is live: each is then prerendered
 * as a real 404. With no params at all, a request through the rewrite
 * rendered the not-found page on demand and cached it with a 200.
 */
export function generateStaticParams() {
  return (Object.keys(glossaryCategories) as GlossaryCategory[]).map((category) => ({ category }));
}

export const metadata: Metadata = glossaryHubMetadata;

type Props = { params: Promise<{ category: string }> };

export default async function GlossaryCategoryPage({ params }: Props) {
  const { category } = await params;
  if (!glossaryRoutable || !isGlossaryCategory(category)) notFound();
  const has = routableTerms.some((term) => term.category === category);
  return (
    <>
      <JsonLd data={glossaryHubGraph()} />
      <GlossaryHub terms={routableTerms} category={has ? category : null} />
    </>
  );
}
