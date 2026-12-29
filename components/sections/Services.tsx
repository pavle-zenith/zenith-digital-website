import Image from "next/image";
import Link from "next/link";

import { keepLast } from "@/components/sections/free-audit/keepLast";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";
import { cn } from "@/lib/utils";
import { services } from "@/content/home";

// span -> col-span utility (static strings so Tailwind keeps them).
const SPAN: Record<number, string> = {
  2: "md:col-span-2",
  3: "md:col-span-3",
  4: "md:col-span-4",
};

/**
 * Section 6 — Services (Stripe-style grid). Intro headline top-left with an
 * "All services" CTA, then a 6-column grid of equal cards (span 3, two per
 * row; other spans still supported via the map). Each card leads with its
 * generated product-UI mockup, divided by hairlines. One column on phones,
 * the picture whole on top (owner, 29 Dec 2026).
 */
export function Services() {
  return (
    <Section tone="light" frameClassName="!py-16 md:!py-20">
      {/* Intro row: headline left, CTA bottom-right */}
      <div className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <h2 className="font-display text-h2 font-medium leading-tight tracking-tight text-balance">
            {services.heading}
          </h2>
          <p className="mt-4 max-w-xl text-body-lg font-medium text-light-muted">
            {keepLast(services.intro)}
          </p>
        </div>
        <div className="shrink-0">
          <Button cta={services.cta} tone="light" />
        </div>
      </div>

      {/* 6-col grid — 1px gaps on a rule-colored bg render as hairlines. */}
      <div className="type-card grid grid-cols-1 gap-px overflow-hidden rounded-card border border-light-border bg-light-border md:grid-cols-6">
        {services.items.map((item) => (
          // Each card links to its dedicated service page where one exists,
          // and to the hub otherwise, so the grid feeds the internal link graph.
          <Link
            key={item.title}
            href={item.href}
            className={cn(
              "group flex flex-col gap-4 bg-light-bg p-4 pb-6 transition hover:bg-light-surface sm:gap-6 sm:p-6",
              SPAN[item.span],
            )}
          >
            {/* Media: a drag-to-compare slider when the item carries a
                before/after pair, otherwise the product-UI mockup. */}
            {"beforeAfter" in item && item.beforeAfter ? (
              <BeforeAfterSlider
                title="Dock rental"
                before={item.beforeAfter.before}
                after={item.beforeAfter.after}
                caption={false}
                labels={false}
                frameClassName="aspect-[16/10] rounded-[6px] border border-light-border bg-light-surface"
              />
            ) : (
              <div className="relative aspect-[16/10] overflow-hidden rounded-[6px] border border-light-border bg-light-surface">
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="(max-width: 767px) 100vw, (max-width: 1440px) 50vw, 700px"
                  className="object-cover"
                  aria-hidden
                />
              </div>
            )}
            <div>
              <h3 className="font-display text-h3 font-medium leading-snug text-balance transition group-hover:text-accent">
                {item.title}
              </h3>
              <p className="mt-1.5 max-w-md text-body leading-snug text-light-muted md:mt-2">
                {keepLast(item.description)}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </Section>
  );
}
