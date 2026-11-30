import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/JsonLd";
import { GlossaryTermPage } from "@/components/sections/glossary/GlossaryTermPage";
import { glossaryTemplate as t } from "@/content/glossary/template";
import {
  GLOSSARY_HUB_URL,
  GLOSSARY_SET_ID,
  getRoutableTerm,
  glossaryRoutable,
  routableTerms,
  termHref,
  termTitle,
} from "@/lib/glossary-index";
import { defaultShareImages } from "@/lib/shareImage";
import { SITE } from "@/lib/schema";

/**
 * /glossary/[slug]: one term. Routed from the published terms (plus drafts in
 * a preview build, noindexed), like the free resources. Unknown slugs 404.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return routableTerms.map((term) => ({ slug: term.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const term = getRoutableTerm(slug);
  if (!term) return {};
  const path = termHref(term.slug);
  const title = termTitle(term);
  return {
    title,
    description: term.seo.description,
    alternates: { canonical: path },
    ...(term.publish ? {} : { robots: { index: false, follow: false } }),
    openGraph: { type: "article", url: path, title, description: term.seo.description, images: defaultShareImages.openGraph },
    twitter: { card: "summary_large_image", title, description: term.seo.description, images: defaultShareImages.twitter },
  };
}

export default async function GlossaryTermRoute({ params }: Props) {
  const { slug } = await params;
  const term = getRoutableTerm(slug);
  if (!term) notFound();

  const url = `${SITE}${termHref(term.slug)}`;

  // DefinedTerm, FAQPage and BreadcrumbList.
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "DefinedTerm",
        "@id": `${url}#term`,
        name: term.term,
        ...(term.alsoCalled?.length ? { alternateName: term.alsoCalled } : {}),
        description: term.short,
        url,
        inDefinedTermSet: { "@type": "DefinedTermSet", "@id": GLOSSARY_SET_ID, url: GLOSSARY_HUB_URL },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: term.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: t.breadcrumb.home, item: `${SITE}/` },
          // The hub carries its URL only once it has a page.
          {
            "@type": "ListItem",
            position: 2,
            name: t.breadcrumb.hub,
            ...(glossaryRoutable ? { item: GLOSSARY_HUB_URL } : {}),
          },
          { "@type": "ListItem", position: 3, name: term.term, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={graph} />
      <GlossaryTermPage term={term} />
    </>
  );
}
