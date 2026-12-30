import type { Metadata } from "next";

import { JsonLd } from "@/components/JsonLd";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { AscentPricing } from "@/components/sections/search-ascent/AscentPricing";
import { Clients } from "@/components/sections/search-ascent/Clients";
import { Fit } from "@/components/sections/search-ascent/Fit";
import { Goodbye } from "@/components/sections/search-ascent/Goodbye";
import { Included } from "@/components/sections/search-ascent/Included";
import { PriceBar } from "@/components/sections/search-ascent/PriceBar";
import { Questions } from "@/components/sections/search-ascent/Questions";
import { Summit } from "@/components/sections/search-ascent/Summit";
import { FivePages } from "@/components/sections/website-in-a-week/FivePages";
import { LookedUp } from "@/components/sections/website-in-a-week/LookedUp";
import { WaysToGetOne } from "@/components/sections/website-in-a-week/WaysToGetOne";
import { WeekEverything } from "@/components/sections/website-in-a-week/WeekEverything";
import { WeekGuarantee } from "@/components/sections/website-in-a-week/WeekGuarantee";
import { WeekHero } from "@/components/sections/website-in-a-week/WeekHero";
import { WeekRebuild } from "@/components/sections/website-in-a-week/WeekRebuild";
import { WeekWebsites } from "@/components/sections/website-in-a-week/WeekWebsites";
import { WhyItDrags } from "@/components/sections/website-in-a-week/WhyItDrags";
import { WhyWebsite } from "@/components/sections/website-in-a-week/WhyWebsite";
import { HERO_ID, websiteInAWeek as c } from "@/content/website-in-a-week";
import { ORG_ID, SITE } from "@/lib/schema";
import { defaultShareImages } from "@/lib/shareImage";

/**
 * Website in a week's own page (owner, 30 Dec 2026), on the same plan as The
 * Search Ascent's and built from its sections: see /services/website-and-seo.
 */
const URL = `${SITE}${c.path}`;

export const metadata: Metadata = {
  title: c.seo.title,
  description: c.seo.description,
  alternates: { canonical: c.path },
  openGraph: {
    type: "website",
    url: c.path,
    title: c.seo.title,
    description: c.seo.description,
    images: defaultShareImages.openGraph,
  },
  twitter: {
    card: "summary_large_image",
    title: c.seo.title,
    description: c.seo.description,
    images: defaultShareImages.twitter,
  },
};

const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${URL}#service`,
      name: c.schema.name,
      description: c.schema.description,
      url: URL,
      serviceType: "Small business website design",
      provider: { "@id": ORG_ID },
      areaServed: ["United Kingdom", "European Union", "United States"],
      offers: {
        "@type": "Offer",
        url: URL,
        price: c.schema.price,
        priceCurrency: "EUR",
        seller: { "@id": ORG_ID },
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      mainEntity: c.faq.items.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: "Services", item: `${SITE}/services` },
        { "@type": "ListItem", position: 3, name: c.schema.name, item: URL },
      ],
    },
  ],
};

export default function WebsiteInAWeekPage() {
  const { source, ...results } = c.results;
  return (
    <>
      <JsonLd data={graph} />
      <WeekHero />
      <LookedUp />
      <WhyWebsite data={c.why} />
      <WhyItDrags />
      <WeekEverything />
      <WeekWebsites data={c.websites} />
      <WeekRebuild data={c.days} />
      <Clients data={c.clients} />
      <CaseStudies data={results} centered>
        <p className="mt-6 text-center text-[0.875rem] leading-snug text-balance text-light-muted">{source}</p>
      </CaseStudies>
      <FivePages data={c.fivePages} />
      <WaysToGetOne data={c.ways} />
      <Fit data={c.fit} />
      <Goodbye data={c.goodbye} />
      <AscentPricing data={c.pricing} guarantee={c.pricing.guarantee} tag={c.pricing.tag} />
      <Included data={c.included} />
      <WeekGuarantee />
      <Questions promise={c.promise} faq={c.faq} />
      <Summit data={c.booking} page={c.path} />
      <PriceBar after={HERO_ID} data={c.bar} />
    </>
  );
}
