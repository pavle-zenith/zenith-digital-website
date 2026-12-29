import Image from "next/image";
import Link from "next/link";

import { keepLast } from "@/components/sections/free-audit/keepLast";
import { Section } from "@/components/ui/Section";
import { pricingTerms } from "@/lib/pricingTerms";
import { cn } from "@/lib/utils";
import type { CtaLink } from "@/lib/types";

/** The section's content (content/partner-showcase-sr.ts). */
export type PricingData = {
  heading: string;
  intro: string;
  cta: CtaLink;
  tiers: {
    name: string;
    icon: string;
    price: string;
    priceNote: string;
    summary: string;
    timeline: string;
    featuresLabel: string;
    features: string[];
    cta: CtaLink;
    badge: string;
    /** The one with the dark header. */
    highlighted: boolean;
  }[];
};

/**
 * Three price cards on a dark, textured section. Only the Serbian services page
 * (/izrada-sajtova) uses it, because its prices and packages are its own. The
 * English pages show components/sections/Packages.tsx.
 */
export function Pricing({ data: pricing, className }: { data: PricingData; className?: string }) {
  return (
    <Section tone="dark" frameClassName="relative !pt-0 !pb-16 md:!pb-24" id="pricing" className={className}>
      {/* The texture stops at the side rails, like the page heroes'. */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <Image src="/textures/studio-texture.jpg" alt="" fill sizes="100vw" className="object-cover opacity-[0.16]" />
      </div>

      <div className="relative">
        <div className="flex flex-col gap-6 pb-8 pt-16 md:flex-row md:items-end md:justify-between md:gap-8 md:py-16">
          <div className="max-w-xl">
            <h2 className="font-display text-h2 font-medium leading-tight tracking-tight">{pricing.heading}</h2>
            <p className="mt-4 text-body-lg font-medium text-text-muted">{pricing.intro}</p>
          </div>
          <Link
            href={pricing.cta.href}
            className="group inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-[6px] bg-white px-6 py-3 text-body font-medium text-bg transition hover:bg-white/90 sm:w-auto"
          >
            {pricing.cta.label}{" "}
            <span aria-hidden className="btn-arrow">
              &rarr;
            </span>
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {pricing.tiers.map((tier, i) => {
            const featured = tier.highlighted;
            const terms = pricingTerms(tier.priceNote, tier.timeline);
            return (
              <div
                key={tier.name}
                className={cn(
                  // tone-light: a white card in a dark section needs the light
                  // focus ring.
                  "type-card tone-light flex flex-col overflow-hidden rounded-[8px] bg-light-bg text-light-text",
                  featured && "ring-1 ring-white/60",
                )}
              >
                <div
                  className={cn(
                    "relative overflow-hidden",
                    featured ? "tone-dark bg-bg text-white" : i > 1 ? "bg-light-surface" : "bg-light-bg",
                  )}
                >
                  {featured ? (
                    <Image
                      src="/textures/studio-texture.jpg"
                      alt=""
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="pointer-events-none object-cover opacity-[0.28]"
                      aria-hidden
                    />
                  ) : null}

                  <div className="relative p-8">
                    <div className="flex h-8 items-center justify-between">
                      <span className={featured ? "text-white" : "text-light-muted"}>
                        <TierIcon name={tier.icon} />
                      </span>
                      {tier.badge ? (
                        <span className="inline-flex items-center rounded-full bg-white px-2.5 py-1 font-mono text-label uppercase track-label text-bg">
                          {tier.badge}
                        </span>
                      ) : null}
                    </div>

                    <h3 className="mt-6 font-display text-h3 font-medium leading-tight">{tier.name}</h3>
                    <p className={cn("mt-2 min-h-[52px] text-body", featured ? "text-white/60" : "text-light-muted")}>
                      {tier.summary}
                    </p>

                    {/* Price alone up top: the payment terms and delivery time
                        lead the checklist (pricingTerms). */}
                    <p className="mt-6 font-display text-h2 font-medium leading-none">{tier.price}</p>

                    <Link
                      href={tier.cta.href}
                      className={cn(
                        "group mt-8 inline-flex w-full items-center justify-center gap-2 rounded-[6px] px-6 py-3 text-body font-medium transition",
                        featured ? "bg-white text-bg hover:bg-white/90" : "btn-animated text-accent-ink",
                      )}
                    >
                      {tier.cta.label}{" "}
                      <span aria-hidden className="btn-arrow">
                        &rarr;
                      </span>
                    </Link>
                  </div>
                </div>

                <div className="flex-1 border-t border-light-border px-8 py-8">
                  <p className="font-mono text-label uppercase track-label text-light-muted">{tier.featuresLabel}</p>
                  <ul className="mt-5 flex flex-col gap-3">
                    {[...terms.terms, ...tier.features].map((f) => (
                      <li key={f} className="flex items-start gap-3 text-body text-light-text">
                        <CircleCheck />
                        <span>{keepLast(f)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

/** Per-tier line icon (Lucide via Iconify), sized for the header row. */
function TierIcon({ name }: { name: string }) {
  const common = {
    viewBox: "0 0 24 24",
    className: "h-7 w-7",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  if (name === "calendar") {
    // lucide:calendar
    return (
      <svg {...common}>
        <path d="M8 2v4M16 2v4M3 10h18" />
        <rect width="18" height="18" x="3" y="4" rx="2" />
      </svg>
    );
  }
  if (name === "split") {
    // lucide:split, the sales page's mark
    return (
      <svg {...common}>
        <path d="M16 3h5v5" />
        <path d="M8 3H3v5" />
        <path d="M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3" />
        <path d="m15 9 6-6" />
      </svg>
    );
  }
  // lucide:mountain
  return (
    <svg {...common}>
      <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
    </svg>
  );
}

/** Circled check for feature rows (light card body). */
function CircleCheck() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="mt-0.5 h-[18px] w-[18px] shrink-0 text-light-muted"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M8.5 12l2.5 2.5 4.5-4.5" />
    </svg>
  );
}
