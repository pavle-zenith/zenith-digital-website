import Image from "next/image";
import { cn, servesRaw } from "@/lib/utils";
import Link from "next/link";

import { keepLast } from "@/components/sections/free-audit/keepLast";
import { Section } from "@/components/ui/Section";
import { caseStudies } from "@/content/home";
import { detailSlugs } from "@/content/case-studies";

/*
 * `thumb` is a square picture with the browser window at about 77% of its width
 * (public/portfolio-blocky, made with `npm run square-card`). This box is nearly
 * square on desktop, so a 4:3 card.webp loses its sides and the window touches the edges.
 */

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
 * the right (rock, logo, title, stats, and a "View case study" button to the study's
 * detail page, or "Visit the website" while it has none).
 */
export type CaseStudiesData = {
  heading: string;
  intro: string;
  panelImage: string;
  items: {
    client: string;
    slug: string;
    /** White, for the dark panel. Without one the client's name stands in. */
    logo: string;
    thumb: string;
    title: string;
    /** One sentence more. No testimonials in these cards (owner, 30 Dec 2026). */
    detail?: string;
    stats: { value: string; label: string }[];
    liveUrl: string;
  }[];
};

export function CaseStudies({
  data = caseStudies,
  centered = false,
  children,
}: {
  /** The homepage's by default. */
  data?: CaseStudiesData;
  /** A centred heading and line, instead of one on each side. */
  centered?: boolean;
  /** Under the rows, inside the same section. */
  children?: React.ReactNode;
}) {
  return (
    <Section tone="light" frameClassName="!py-16 md:!py-20">
      {/* Header */}
      <div
        className={cn(
          "mb-8 md:mb-12",
          centered
            ? "text-center"
            : "grid gap-4 md:grid-cols-2 md:items-start md:gap-8",
        )}
      >
        <h2
          className={cn(
            "font-display font-medium tracking-tight text-balance",
            centered ? "text-statement" : "text-h2 leading-tight",
          )}
        >
          {data.heading}
        </h2>
        <p className={cn("text-body-lg", centered ? "mt-3 text-balance text-light-muted md:mt-4" : "font-medium text-light-muted")}>
          {keepLast(data.intro)}
        </p>
      </div>

      {/* Column of rows; each row = two separate cards with a gap between them */}
      <div className="flex flex-col gap-10 lg:gap-8">
        {data.items.map((cs, i) => (
          <div
            key={cs.client}
            className="grid gap-3 lg:min-h-[420px] lg:gap-4 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.6fr)] lg:max-xl:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]"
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
                src={data.panelImage}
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
                {cs.detail ? <p className="-mt-3 max-w-[38rem] text-body leading-snug text-white/75 sm:-mt-4">{keepLast(cs.detail)}</p> : null}
                <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
                  <div className="flex flex-wrap gap-x-10 gap-y-5">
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
                      className="group btn w-full shrink-0 whitespace-nowrap btn-white sm:w-auto"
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
                      className="group btn w-full shrink-0 whitespace-nowrap btn-white sm:w-auto"
                    >
                      Visit the website{" "}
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
      {children}
    </Section>
  );
}
