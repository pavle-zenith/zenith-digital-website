import type { Metadata } from "next";

import { JsonLd } from "@/components/JsonLd";
import { personSchema } from "@/lib/schema";
import { BookHero } from "@/components/sections/BookHero";
import { CallCovers } from "@/components/sections/CallCovers";
import { Transformation } from "@/components/sections/Transformation";
import { QuoteBand } from "@/components/sections/QuoteBand";
import { FounderSection } from "@/components/sections/FounderSection";
import { Faq } from "@/components/sections/Faq";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { bookFaq, bookFinalCta, transformation } from "@/content/book-a-call";
import { founderBookACall } from "@/content/founder";
import { callShareImages } from "@/lib/shareImage";

const meta = {
  title: "Book a free website call | Zenith Digital",
  description:
    "A free 20-minute call. We'll review your site live, show you what's costing you leads, and send a fixed-price proposal the same day.",
};

export const metadata: Metadata = {
  ...meta,
  alternates: { canonical: "/book-a-call" },
  openGraph: { type: "website", url: "/book-a-call", ...meta, images: callShareImages.openGraph },
  twitter: { card: "summary_large_image", ...meta, images: callShareImages.twitter },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: bookFaq.items.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function BookACallPage() {
  return (
    <>
      <JsonLd data={faqSchema} />
      <JsonLd data={personSchema} />
      <BookHero />
      <CallCovers />
      <Transformation {...transformation} />
      <QuoteBand />
      {/* Who the call is actually with, right before the questions people
          check before picking a slot. Plain white after the dark QuoteBand. */}
      <FounderSection data={founderBookACall} size="expert" />
      <Faq data={bookFaq} />
      {/* The contact form sits beside the calendar in BookHero since 20 Nov
          2026 (a conversion test). To go back: render <ContactSection /> here
          and drop the form column from BookHero. */}
      <ClosingCta data={bookFinalCta} />
    </>
  );
}
