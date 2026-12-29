import Image from "next/image";
import Link from "next/link";

import { Section } from "@/components/ui/Section";
import { pricingTerms } from "@/lib/pricingTerms";
import { cn } from "@/lib/utils";
import type { Tone } from "@/lib/types";
import { keepLast } from "@/components/sections/free-audit/keepLast";
import { glassRimNight } from "@/components/sections/free-audit/ShowcaseCard";
import { pricing as homePricing, type pricingScenery } from "@/content/home";
import { costCalculatorRoutable } from "@/content/tools/status";

/**
 * Pricing (dark, textured section — Reducto-style tier cards). Header band:
 * heading + intro left, CTA right. Below, three solid cards over the texture,
 * each split into a header zone (icon, name, summary, price, full-width CTA)
 * and a checklist zone on white. Tier distinction lives in the header zones:
 * white for the entry tier, navy + texture for the featured tier, grey surface
 * for the retainer tier. Nothing is transparent over the section texture.
 */
/**
 * The section's content. The homepage's by default; a page in another
 * language (the Serbian services page) passes its own, and may leave out the
 * links to English pages (`seeAll`, `estimate`) and the white-label band.
 */
type PricingData = Omit<typeof homePricing, "seeAll" | "estimate" | "whiteLabel"> &
  Partial<Pick<typeof homePricing, "seeAll" | "estimate" | "whiteLabel">>;

export function Pricing({
  data: pricing = homePricing,
  showWhiteLabel = true,
  tone = "dark",
  scenery,
  className,
}: {
  data?: PricingData;
  /** On the section: the Serbian page adds `doc-anchor` for its jump bar. */
  className?: string;
  /**
   * The agency white-label band. On by default (homepage, /services); the
   * migration guides switch it off, because a reader part-way through choosing
   * a platform move is not the audience for a reseller pitch.
   */
  showWhiteLabel?: boolean;
  /**
   * Section shell only. The tier cards are solid white either way, so this
   * swaps the ground behind them: navy with a faint texture, or white with the
   * same texture inverted, matching the page heroes. The migration guides use
   * the light shell so the pricing block sits in their white rhythm.
   */
  tone?: Tone;
  /**
   * The homepage's look (owner, 28 Dec 2026): dark ice across the whole section
   * and the plans on frosted white, each with a solid block for the name and
   * price like the panels on the free audit page. Dark tone only.
   */
  scenery?: typeof pricingScenery;
} = {}) {
  const dark = tone === "dark";
  const text = scenery ? keepLast : (t: string) => t;
  const whiteLabel = showWhiteLabel ? pricing.whiteLabel : undefined;

  const section = (
    <Section
      tone={tone}
      frameClassName="relative !pt-0 !pb-16 md:!pb-24"
      id="pricing"
      className={cn(scenery && "!bg-transparent", className)}
    >
      {/* Texture confined to the frame column, not the viewport, the same
          treatment the page heroes use: the ground stops at the side rails
          rather than bleeding past them. */}
      {scenery ? null : (
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden
      >
        <Image
          src="/textures/studio-texture.jpg"
          alt=""
          fill
          sizes="100vw"
          className={cn(
            "object-cover",
            dark ? "opacity-[0.16]" : "opacity-[0.28] invert",
          )}
        />
        {dark ? null : (
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, color-mix(in srgb, var(--color-light-bg) 45%, transparent) 0%, color-mix(in srgb, var(--color-light-bg) 88%, transparent) 50%, color-mix(in srgb, var(--color-light-bg) 45%, transparent) 100%)",
            }}
          />
        )}
      </div>
      )}

      <div className="relative">
        {/* Header band: heading + intro left, CTA right */}
        <div className="flex flex-col gap-6 pb-8 pt-16 md:flex-row md:gap-8 md:py-16 md:items-end md:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-h2 font-medium leading-tight tracking-tight">
              {pricing.heading}
            </h2>
            <p
              className={cn(
                "mt-4 text-body-lg font-medium",
                scenery ? "text-white/85" : dark ? "text-text-muted" : "text-light-muted",
              )}
            >
              {text(pricing.intro)}
            </p>
            {/* Every price on one page (pricing brief, 20 Nov 2026), and the
                cost calculator beside it once it has a route. */}
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
              {[
                ...(pricing.seeAll ? [pricing.seeAll] : []),
                ...(costCalculatorRoutable && pricing.estimate ? [pricing.estimate] : []),
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "group inline-flex items-center gap-1.5 text-body font-medium underline underline-offset-4 transition",
                    dark
                      ? cn("text-text hover:decoration-text", scenery ? "decoration-white/40" : "decoration-border")
                      : "text-light-text decoration-light-border hover:decoration-light-text",
                  )}
                >
                  {link.label}
                  <span aria-hidden className="btn-arrow">
                    &rarr;
                  </span>
                </Link>
              ))}
            </div>
          </div>
          <Link
            href={pricing.cta.href}
            className={cn(
              "group inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-[6px] px-6 py-3 text-body font-medium transition sm:w-auto",
              // The accent is invisible on navy (CLAUDE.md §15), so the dark
              // shell keeps the white-filled button and the light shell takes
              // the standard accent fill.
              dark
                ? "bg-white text-bg hover:bg-white/90"
                : "btn-animated text-accent-ink",
            )}
          >
            {pricing.cta.label}{" "}
            <span aria-hidden className="btn-arrow">
              &rarr;
            </span>
          </Link>
        </div>

        {/* Tier cards */}
        <div className="grid gap-4 md:grid-cols-3">
          {pricing.tiers.map((tier, i) => {
            const featured = tier.highlighted;
            const terms = pricingTerms(tier.priceNote, tier.timeline);
            return (
              <div
                key={tier.name}
                className={cn(
                  // tone-light: the card is a white ground inside a dark
                  // section, so it owns the light focus-ring colour. Without
                  // it the CTAs below inherit the section's near-white ring
                  // and focus is invisible on white.
                  "type-card tone-light flex flex-col text-light-text",
                  scenery ? cn(glassRimNight, "p-1.5") : "overflow-hidden rounded-[8px] bg-light-bg",
                  // White outline so the featured card's dark header keeps a
                  // defined edge against the dark section behind it.
                  // The featured card's dark header needs a defined edge
                  // against whichever ground it sits on.
                  featured &&
                    !scenery &&
                    (dark
                      ? "ring-1 ring-white/60"
                      : "ring-1 ring-light-border"),
                )}
              >
                {/* Header zone — the tier's identity block. Alternating solid
                      treatments: white / navy + texture (featured) / grey. */}
                <div
                  className={cn(
                    "relative overflow-hidden",
                    scenery && "rounded-btn",
                    // The featured header is a navy ground inside the white
                    // card, so it takes the dark tone back for its focus ring.
                    featured
                      ? "tone-dark bg-bg text-white"
                      : i > 1 && !scenery
                        ? "bg-light-surface"
                        : "bg-light-bg",
                  )}
                >
                  {scenery ? (
                    featured ? (
                      <Image
                        src={scenery.featured}
                        alt=""
                        fill
                        sizes="(max-width: 767px) 120vw, 40vw"
                        className="pointer-events-none object-cover object-[60%_0%] opacity-75"
                      />
                    ) : null
                  ) : featured ? (
                    <Image
                      src="/textures/studio-texture.jpg"
                      alt=""
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="pointer-events-none object-cover opacity-[0.28]"
                      aria-hidden
                    />
                  ) : i > 1 && tier.icon === "mountain" ? (
                    <Image
                      src="/textures/zenith-texture.jpg"
                      alt=""
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="pointer-events-none object-cover opacity-[0.3]"
                      aria-hidden
                    />
                  ) : null}

                  <div className={cn("relative", scenery ? "p-5 lg:p-7" : "p-8")}>
                    <div className="flex h-8 items-center justify-between">
                      <span
                        className={featured ? "text-white" : "text-light-muted"}
                      >
                        <TierIcon name={tier.icon} />
                      </span>
                      {tier.badge ? (
                        <span className="inline-flex items-center rounded-full bg-white px-2.5 py-1 font-mono text-label uppercase track-label text-bg">
                          {tier.badge}
                        </span>
                      ) : null}
                    </div>

                    <h3 className="mt-6 font-display text-h3 font-medium leading-tight">
                      {tier.name}
                    </h3>
                    <p
                      className={cn(
                        "mt-2 min-h-[52px] text-body",
                        featured ? (scenery ? "text-white/75" : "text-white/60") : "text-light-muted",
                      )}
                    >
                      {text(tier.summary)}
                    </p>

                    {/* Price alone up top: the payment terms and delivery
                        time lead the checklist (pricingTerms). */}
                    <div className="mt-6 flex flex-wrap items-baseline gap-x-2">
                      <span className="font-display text-h2 font-medium leading-none">
                        {tier.price}
                      </span>
                      {terms.unit ? (
                        <span className={cn("text-body", featured ? "text-white/60" : "text-light-muted")}>
                          {terms.unit}
                        </span>
                      ) : null}
                    </div>

                    <Link
                      href={tier.cta.href}
                      className={cn(
                        "group mt-8 inline-flex w-full items-center justify-center gap-2 rounded-[6px] px-6 py-3 text-body font-medium transition",
                        featured
                          ? "bg-white text-bg hover:bg-white/90"
                          : "btn-animated text-accent-ink",
                      )}
                    >
                      {tier.cta.label}{" "}
                      <span aria-hidden className="btn-arrow">
                        &rarr;
                      </span>
                    </Link>
                  </div>
                </div>

                {/* Checklist zone */}
                <div
                  className={cn(
                    "flex-1",
                    scenery ? "px-5 pb-6 pt-7 lg:px-7 lg:pb-7" : "border-t border-light-border px-8 py-8",
                  )}
                >
                  <p
                    className={cn(
                      "font-mono text-label uppercase track-label",
                      scenery ? "text-balance text-light-text/75" : "text-light-muted",
                    )}
                  >
                    {tier.featuresLabel}
                  </p>
                  <ul className="mt-5 flex flex-col gap-3">
                    {[...terms.terms, ...tier.features].map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-3 text-body text-light-text"
                      >
                        <CircleCheck />
                        <span className={cn(scenery && "md:max-xl:text-balance")}>
                          {/* "on-page" stays in one piece */}
                          {text(f).split(/([^\s]+-[^\s]+)/).map((part, j) =>
                            j % 2 ? (
                              <span key={j} className="whitespace-nowrap">
                                {part}
                              </span>
                            ) : (
                              part
                            ),
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* White-label band — a full-width light card below the tier grid.
              The studio texture is CSS-inverted (mainly light, dark streak
              shading); the tint gradient keeps the copy on the left readable
              while the shading opens up on the right. */}
        {whiteLabel ? (
          <div
            className={cn(
              "type-card tone-light relative mt-4 text-light-text",
              scenery ? glassRimNight : "overflow-hidden rounded-[8px] bg-light-bg",
            )}
          >
            {scenery ? null : (
              <>
            <Image
              src="/textures/studio-texture.jpg"
              alt=""
              fill
              sizes="100vw"
              className="pointer-events-none object-cover opacity-[0.45] invert"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, color-mix(in srgb, var(--color-light-bg) 92%, transparent) 0%, color-mix(in srgb, var(--color-light-bg) 55%, transparent) 60%, color-mix(in srgb, var(--color-light-bg) 20%, transparent) 100%)",
              }}
              aria-hidden
            />
              </>
            )}
            <div
              className={cn(
                "relative flex flex-col justify-end md:flex-row md:justify-between",
                scenery
                  ? "gap-7 p-6 md:items-center md:gap-10 md:p-8 lg:px-9 lg:py-10"
                  : "min-h-[300px] gap-10 px-8 py-10 md:min-h-[380px] md:items-end md:px-12 md:py-12",
              )}
            >
              <div className="max-w-3xl">
                <h3 className="font-display text-h3 font-medium leading-tight tracking-tight text-balance md:text-[1.75rem]">
                  {whiteLabel.heading}
                </h3>
                <p
                  className={cn(
                    "mt-4 max-w-2xl text-body-lg font-medium",
                    scenery ? "text-light-text/75" : "text-light-muted",
                  )}
                >
                  {text(whiteLabel.paragraph)}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href={whiteLabel.ctas[0].href}
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-[6px] btn-animated px-6 py-3 sm:w-auto text-body font-medium text-accent-ink"
                >
                  {whiteLabel.ctas[0].label}{" "}
                  <span aria-hidden className="btn-arrow">
                    &rarr;
                  </span>
                </Link>
                <Link
                  href={whiteLabel.ctas[1].href}
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-[6px] border border-light-border bg-white px-6 py-3 sm:w-auto text-body font-medium text-light-text transition hover:bg-light-surface"
                >
                  {whiteLabel.ctas[1].label}{" "}
                  <span aria-hidden className="btn-arrow">
                    &rarr;
                  </span>
                </Link>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </Section>
  );

  if (!scenery) return section;
  return (
    <div className="relative isolate overflow-hidden bg-night">
      <Image src={scenery.ground} alt="" fill sizes="(min-width: 768px) 130vw, 300vw" quality={60} className="-z-10 object-cover opacity-60" />
      {section}
    </div>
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
  if (name === "layers") {
    // lucide:layers
    return (
      <svg {...common}>
        <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
        <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" />
        <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />
      </svg>
    );
  }
  if (name === "split") {
    // lucide:split, the landing page package's mark
    return (
      <svg {...common}>
        <path d="M16 3h5v5" />
        <path d="M8 3H3v5" />
        <path d="M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3" />
        <path d="m15 9 6-6" />
      </svg>
    );
  }
  if (name === "mountain") {
    // lucide:mountain
    return (
      <svg {...common}>
        <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
      </svg>
    );
  }
  // lucide:pen-line
  return (
    <svg {...common}>
      <path d="M13 21h8m.174-14.188a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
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
