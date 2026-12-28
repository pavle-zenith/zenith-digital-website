import type { Metadata } from "next";

import { JsonLd } from "@/components/JsonLd";
import { personSchema } from "@/lib/schema";
import { AuditCovers } from "@/components/sections/free-audit/AuditCovers";
import { AuditFlowProvider } from "@/components/sections/free-audit/AuditFlowProvider";
import { AuditFor } from "@/components/sections/free-audit/AuditFor";
import { AuditHero } from "@/components/sections/free-audit/AuditHero";
import { LookingFor } from "@/components/sections/free-audit/LookingFor";
import { AUDIT_SECTION_PT, AUDIT_SECTION_PY } from "@/components/sections/free-audit/rhythm";
import { AuditQuote } from "@/components/sections/free-audit/AuditQuote";
import { AuditBy } from "@/components/sections/free-audit/AuditBy";
import { AuditClose } from "@/components/sections/free-audit/AuditClose";
import { SiteField } from "@/components/sections/free-audit/SiteField";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Faq } from "@/components/sections/Faq";
import { Transformation } from "@/components/sections/Transformation";
import { AUDIT_PATHS, auditCta, auditFaq, auditMeta, auditTransformation } from "@/content/free-website-audit";
import { transformationPlacements } from "@/content/transformations";
import { defaultShareImages } from "@/lib/shareImage";

export const metadata: Metadata = {
  ...auditMeta,
  alternates: { canonical: AUDIT_PATHS.landing },
  // Page-level objects replace the layout's whole, so the image is restated.
  openGraph: { type: "website", url: AUDIT_PATHS.landing, ...auditMeta, images: defaultShareImages.openGraph },
  twitter: { card: "summary_large_image", ...auditMeta, images: defaultShareImages.twitter },
};

// Same items as the visible questions, answers as plain text (without the
// no-break spaces that keep a last word off a line of its own).
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: auditFaq.items.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a.replace(/\u00a0/g, " ") },
  })),
};

/**
 * Step 1 of the free audit: asks only for the website. Step 2 is
 * /free-website-audit/details (email, goal, notes), step 3 the thank-you
 * page; both live outside the (site) group so the nav can't pull anyone out
 * of the form. The main link from Pavle's Instagram and YouTube, so built
 * for a phone first.
 */
export default function FreeWebsiteAuditPage() {
  return (
    <AuditFlowProvider>
      <JsonLd data={faqSchema} />
      <JsonLd data={personSchema} />
      <AuditHero />
      <LookingFor />
      <AuditCovers />
      <AuditFor />
      <CtaBanner data={auditCta}>
        <SiteField boxed idPrefix="cta" className="shrink-0 lg:max-w-[480px]" />
      </CtaBanner>
      <Transformation
        {...auditTransformation}
        slugs={transformationPlacements.freeAudit}
        frameClassName={AUDIT_SECTION_PT}
        headerClassName="!mb-6 md:!mb-14"
      />
      <AuditQuote />
      <AuditBy />
      <Faq data={auditFaq} frameClassName={AUDIT_SECTION_PY} />
      <AuditClose />
    </AuditFlowProvider>
  );
}
