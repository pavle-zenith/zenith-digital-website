import type { Metadata } from "next";

import { JsonLd } from "@/components/JsonLd";
import { personSchema } from "@/lib/schema";
import { BookHero } from "@/components/sections/BookHero";
import { CallCovers } from "@/components/sections/CallCovers";
import { ContactSection } from "@/components/sections/ContactSection";
import { Faq } from "@/components/sections/Faq";
import { VideoTestimonials } from "@/components/sections/VideoTestimonials";
import { AfterBooking, BeforeBooking, BookingProvider } from "@/components/sections/booking/BookingProvider";
import { WhileYouWait } from "@/components/sections/booking/WhileYouWait";
import { bookFaq, callClients } from "@/content/book-a-call";
import { clientCard, videoTestimonials } from "@/content/testimonials";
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

const clients = {
  backdrop: videoTestimonials.backdrop,
  heading: callClients.heading,
  items: callClients.people.map((p) => clientCard(p.id, p.sentences)),
};

export default function BookACallPage() {
  return (
    <BookingProvider>
      <JsonLd data={faqSchema} />
      <JsonLd data={personSchema} />
      {/* The announcement bar links here, so it's off here (globals.css). */}
      <span hidden data-no-announcement />
      <BookHero />
      <BeforeBooking>
        <CallCovers />
        <VideoTestimonials data={clients} slider fullQuotes />
        <Faq data={bookFaq} frameClassName="!py-16 md:!py-20" />
        <ContactSection />
      </BeforeBooking>
      <AfterBooking>
        <WhileYouWait />
      </AfterBooking>
    </BookingProvider>
  );
}
