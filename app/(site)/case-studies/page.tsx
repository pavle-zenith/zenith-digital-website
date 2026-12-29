import type { Metadata } from "next";

import { JsonLd } from "@/components/JsonLd";
import { CaseStudiesHero } from "@/components/sections/CaseStudiesHero";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { CaseStudyGrid } from "@/components/sections/CaseStudyGrid";
import { Transformation } from "@/components/sections/Transformation";
import { hubRoutable, industryFilterLinks } from "@/content/industries";
import { WorkGallery } from "@/components/sections/WorkGallery";
import { ClientLogos } from "@/components/sections/ClientLogos";
import { Testimonials } from "@/components/sections/Testimonials";
import { ComparisonTable } from "@/components/sections/ComparisonTable";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { Faq } from "@/components/sections/Faq";
import {
  caseStudyCards,
  csFinalCta,
  csIndustriesLink,
  csTransformation,
} from "@/content/case-studies";

export const metadata: Metadata = {
  title: "Wix Studio Website Examples & Case Studies | Zenith Digital",
  description:
    "Real Wix Studio and custom builds from a Wix Legend Partner: a Series A, $521k in bookings, 257% impression growth. 100+ websites shipped.",
  alternates: { canonical: "/case-studies" },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://www.thezenithdigital.com/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Case studies",
      item: "https://www.thezenithdigital.com/case-studies",
    },
  ],
};

const itemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: caseStudyCards.map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: c.client,
    ...(c.liveUrl ? { url: c.liveUrl } : {}),
  })),
};

export default function CaseStudiesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={itemListSchema} />
      <CaseStudiesHero />
      <WorkGallery />
      <CaseStudies />
      <Testimonials showStats={false} />
      <ClientLogos />
      <Transformation {...csTransformation} />
      <CaseStudyGrid
        industryLinks={industryFilterLinks()}
        browseLink={hubRoutable ? csIndustriesLink : undefined}
        backdrop="/home/contour-dark-lines.svg"
      />
      <ComparisonTable />
      {/* FAQPage JSON-LD stays on the homepage only — same items, no duplicate markup. */}
      <Faq />
      <ClosingCta data={csFinalCta} />
    </>
  );
}
