import type { Metadata } from "next";

import { JsonLd } from "@/components/JsonLd";
import { AscentHero } from "@/components/sections/search-ascent/AscentHero";
import { AscentPricing } from "@/components/sections/search-ascent/AscentPricing";
import { BuyersSearching } from "@/components/sections/search-ascent/BuyersSearching";
import { Clients } from "@/components/sections/search-ascent/Clients";
import { EverythingItTakes } from "@/components/sections/search-ascent/EverythingItTakes";
import { Fit } from "@/components/sections/search-ascent/Fit";
import { Goodbye } from "@/components/sections/search-ascent/Goodbye";
import { Included } from "@/components/sections/search-ascent/Included";
import { KeepsGrowing } from "@/components/sections/search-ascent/KeepsGrowing";
import { PageOneGuarantee } from "@/components/sections/search-ascent/PageOneGuarantee";
import { PriceBar } from "@/components/sections/search-ascent/PriceBar";
import { Questions } from "@/components/sections/search-ascent/Questions";
import { Results } from "@/components/sections/search-ascent/Results";
import { SixMonths } from "@/components/sections/search-ascent/SixMonths";
import { Summit } from "@/components/sections/search-ascent/Summit";
import { HERO_ID, searchAscent as c } from "@/content/search-ascent";
import { ORG_ID, SITE } from "@/lib/schema";
import { defaultShareImages } from "@/lib/shareImage";

/**
 * The Search Ascent's own page (owner's brief, 29 Dec 2026). A page of its own
 * rather than a [slug] service page: it sells one package at one price. It sits
 * under /services with the plain name, and the package's name is in the hero.
 */
const URL = `${SITE}${c.path}`;

export const metadata: Metadata = {
  title: c.seo.title,
  description: c.seo.description,
  alternates: { canonical: c.path },
  // It's sent to people as a link, so its preview says what it is.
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
      serviceType: c.schema.name,
      provider: { "@id": ORG_ID },
      areaServed: ["United Kingdom", "European Union", "United States"],
      offers: {
        "@type": "Offer",
        url: URL,
        priceCurrency: "EUR",
        // Only beside "per month", never as a plain price, so nobody reads it as one-time.
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: c.schema.price,
          priceCurrency: "EUR",
          unitText: "month",
          unitCode: "MON",
          referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" },
        },
        eligibleDuration: { "@type": "QuantitativeValue", minValue: c.schema.minimumMonths, unitCode: "MON" },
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

export default function WebsiteAndSeoPage() {
  return (
    <>
      <JsonLd data={graph} />
      <AscentHero />
      <BuyersSearching />
      <KeepsGrowing />
      <EverythingItTakes />
      <Results />
      <Clients />
      <SixMonths data={c.climb} />
      <Fit />
      <Goodbye />
      <AscentPricing />
      <Included />
      <PageOneGuarantee />
      <Questions />
      <Summit />
      <PriceBar after={HERO_ID} />
    </>
  );
}
