import { JsonLd } from "@/components/JsonLd";
import { Hero } from "@/components/sections/Hero";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Services } from "@/components/sections/Services";
import { Transformation } from "@/components/sections/Transformation";
import { VideoTestimonials } from "@/components/sections/VideoTestimonials";
import { Problem } from "@/components/sections/Problem";
import { Audit } from "@/components/sections/Audit";
import { CrossIndustry } from "@/components/sections/CrossIndustry";
import { Industries } from "@/components/sections/Industries";
import { Pricing } from "@/components/sections/Pricing";
import { Included } from "@/components/sections/Included";
import { Process } from "@/components/sections/Process";
import { Testimonials } from "@/components/sections/Testimonials";
import { Faq } from "@/components/sections/Faq";
import { caseStudiesCta, faqSection, finalCta, industries, pricingScenery, transformation } from "@/content/home";
import { hubRoutable, industryHref } from "@/content/industries";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqSection.items.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqSchema} />
      {/* Frozen head: hero -> proof -> case studies -> CTA */}
      <Hero />
      <Services />
      <VideoTestimonials />
      <CaseStudies />
      <CtaBanner data={caseStudiesCta} />

      {/* Conversion-ordered tail */}
      <Problem />
      <CrossIndustry />
      <Industries
        hrefs={industries.items.map((it) => industryHref(it.industry))}
        allLink={hubRoutable ? industries.allLink : undefined}
      />
      <Transformation {...transformation} />
      <Process />
      <Audit />
      <Pricing scenery={pricingScenery} />
      <Included />
      <Testimonials />
      <ClosingCta data={finalCta} />
      <Faq />
    </>
  );
}
