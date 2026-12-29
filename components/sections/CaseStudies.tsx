import Image from "next/image";
import { cn, servesRaw } from "@/lib/utils";
import Link from "next/link";

import { keepLast } from "@/components/sections/free-audit/keepLast";
import { Section } from "@/components/ui/Section";
import { caseStudies } from "@/content/home";
import { detailSlugs } from "@/content/case-studies";

/** Four cuts of one picture, for the panels in turn. */
const CUTS = [
  "object-[50%_0%]",
  "object-[50%_100%] -scale-x-100",
  "object-[50%_55%]",
  "object-[50%_8%] -scale-x-100",
];

/**
 * Case studies showcase (ported from the live site). Section header (heading left,
 * intro right), then a single column of rows. Each row is TWO SEPARATE cards side by
 * side: a website thumbnail card on the left, and a per-client branded panel card on
 * the right (rock, logo, title, two stats, and a "View case study" button —
 * pointing at the study's detail page once it ships one, the live site until then).
 */
export function CaseStudies() {
  return (
    <Section tone="light" frameClassName="!py-16 md:!py-20">
      {/* Header */}
      <div className="mb-8 grid gap-4 md:mb-12 md:grid-cols-2 md:items-start md:gap-8">
        <h2 className="font-display text-h2 font-medium leading-tight tracking-tight text-balance">
          {caseStudies.heading}
        </h2>
        <p className="text-body-lg font-medium text-light-muted">
          {keepLast(caseStudies.intro)}
        </p>
      </div>

      {/* Column of rows; each row = two separate cards with a gap between them */}
      <div className="flex flex-col gap-10 lg:gap-8">
        {caseStudies.items.map((cs, i) => (
          <div
            key={cs.client}
            className="grid gap-3 lg:min-h-[420px] lg:gap-4 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.6fr)]"
          >
            {/* Left card: thumbnail */}
            <div className="relative aspect-[4/3] overflow-hidden sm:aspect-video lg:aspect-auto lg:min-h-[280px] rounded-[8px] border border-light-border bg-light-surface">
              <Image
                src={cs.thumb}
                unoptimized={servesRaw(cs.thumb)}
                alt={`${cs.client} website`}
                fill
                sizes="(max-width: 1024px) 100vw, 36vw"
                className="object-cover object-center"
              />
            </div>

            {/* Right card: the dark rock of the testimonials above (owner,
                28 Dec 2026), cut differently for each so no two look alike. */}
            <div className="type-card tone-dark relative flex flex-col justify-between gap-16 overflow-hidden rounded-[8px] bg-night p-5 text-white sm:p-8 lg:gap-8">
              <Image
                src={caseStudies.panelImage}
                alt=""
                fill
                sizes="(max-width: 1023px) 640px, (min-width: 1440px) 860px, 60vw"
                className={cn("pointer-events-none object-cover", CUTS[i % CUTS.length])}
                aria-hidden
              />
              {/* Night rising from the foot, where the text sits */}
              <div
                className="pointer-events-none absolute inset-0 bg-linear-to-t from-night via-night/50 to-night/5"
                aria-hidden
              />

              {/* Logo pinned top */}
              <div className="relative">
                {cs.logo ? (
                  <Image
                    src={cs.logo}
                    unoptimized={servesRaw(cs.logo)}
                    alt={cs.client}
                    width={220}
                    height={56}
                    className="h-6 w-auto object-contain object-left sm:h-7"
                  />
                ) : (
                  <span className="font-display text-body-lg font-medium">
                    {cs.client}
                  </span>
                )}
              </div>

              {/* Title + stats + button pinned bottom */}
              <div className="relative flex flex-col gap-6 sm:gap-8">
                <h3 className="max-w-2xl font-display text-h3 font-medium leading-[1.25] tracking-tight text-balance sm:text-[1.75rem] sm:leading-[1.2]">
                  {cs.title}
                </h3>
                <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
                  <div className="flex gap-10">
                    {cs.stats.map((s) => (
                      <div key={s.label}>
                        <div className="font-display text-h3 font-medium leading-none">
                          {s.value}
                        </div>
                        <div className="mt-1.5 text-body text-white/60">
                          {s.label}
                        </div>
                      </div>
                    ))}
                  </div>
                  {detailSlugs.has(cs.slug) ? (
                    <Link
                      href={`/case-studies/${cs.slug}`}
                      className="group inline-flex w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[6px] bg-white px-5 py-2.5 sm:w-auto text-body font-medium text-light-text transition hover:bg-white/90"
                    >
                      View case study{" "}
                      <span aria-hidden className="btn-arrow">
                        &rarr;
                      </span>
                    </Link>
                  ) : (
                    <a
                      href={cs.liveUrl}
                      target="_blank"
                      rel="noopener"
                      className="group inline-flex w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[6px] bg-white px-5 py-2.5 sm:w-auto text-body font-medium text-light-text transition hover:bg-white/90"
                    >
                      View case study{" "}
                      <span aria-hidden className="btn-arrow">
                        &rarr;
                      </span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
