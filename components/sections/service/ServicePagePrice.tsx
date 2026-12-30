import Link from "next/link";

import { keepLast } from "@/components/sections/free-audit/keepLast";
import { Packages } from "@/components/sections/Packages";
import { PriceBlock } from "@/components/sections/pricing/PriceBlock";
import { Section } from "@/components/ui/Section";
import { words } from "@/components/ui/words";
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
      {pricing.aside ? (
        <Section tone="light" frameClassName="!py-8 md:!py-11">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between md:gap-12">
            <p className="text-body-lg font-medium">{words(pricing.aside.text)}</p>
            <Link
              href={pricing.aside.link.href}
              className="group btn w-full shrink-0 whitespace-nowrap btn-line sm:w-auto sm:self-start md:self-center"
            >
              {pricing.aside.link.label}
              <span aria-hidden className="btn-arrow">
                &rarr;
              </span>
            </Link>
          </div>
        </Section>
      ) : null}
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
