import { keepLast } from "@/components/sections/free-audit/keepLast";
import { Packages } from "@/components/sections/Packages";
import { PriceBlock } from "@/components/sections/pricing/PriceBlock";
import { Section } from "@/components/ui/Section";
import type { ServicePageContent } from "@/content/service-pages";

/**
 * What a service costs. Migrations and landing pages have a price of their own,
 * so they show that (`ownPrice` in the page's content). Every other service is
 * bought as one of the three packages, so it shows the homepage's section under
 * the page's own heading, then the page's one line on the money, if it has one.
 */
export function ServicePagePrice({ data }: { data: ServicePageContent }) {
  const { pricing } = data;

  if (pricing.ownPrice) {
    return (
      <PriceBlock
        data={{
          heading: pricing.heading,
          price: pricing.from ?? "",
          terms: pricing.fromNote ?? "",
          timeline: pricing.ownPrice.timeline,
          note: pricing.note,
          included: data.included.items.map((i) => i.title),
          drivers: pricing.drivers.map((d) => d.title),
          // The block links to /pricing itself.
          ctas: [pricing.cta, pricing.ctaSecondary].filter((c) => c.href !== "/pricing"),
        }}
      />
    );
  }

  return (
    <>
      <Packages heading={pricing.heading} intro={pricing.note} />
      {pricing.pullQuote ? (
        <Section tone="light" frameClassName="!py-12 md:!py-20">
          <p className="mx-auto max-w-3xl text-center font-display text-[clamp(1.375rem,2.4vw,1.75rem)] font-medium leading-snug tracking-tight text-balance text-light-text">
            {keepLast(pricing.pullQuote)}
          </p>
        </Section>
      ) : null}
    </>
  );
}
