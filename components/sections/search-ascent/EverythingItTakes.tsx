import Image from "next/image";
import Link from "next/link";

import { keepLast } from "@/components/sections/free-audit/keepLast";
import { Button } from "@/components/ui/Button";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { PlayInView } from "@/components/ui/PlayInView";
import { Section } from "@/components/ui/Section";
import { ZenithMark } from "@/components/ui/ZenithMark";
import { money } from "@/components/ui/money";
import { searchAscent } from "@/content/search-ascent";
import { cn } from "@/lib/utils";

const c = searchAscent.everything;
type Row = { icon: string; label: string; status: string; done?: boolean };

/**
 * What the monthly price buys, each part shown doing its job: seven cards of
 * three sizes, a mountain in every one (owner's design, 29 Dec 2026). The
 * websites are real clients'. Everything else is a made-up bookkeeper: never put a
 * real result, score or position in these. They don't say "Example" (owner, 30 Dec
 * 2026: it's clear they're illustrations).
 *
 * Each card acts out its picture once when it's reached and rests on the
 * finished one. No shadows: a rim or a hairline parts a panel from what's behind it.
 *
 * Its pieces are also what /services/website-in-a-week's cards (WeekEverything.tsx)
 * and the homepage's "What we do" (WhatWeDo.tsx) are built from.
 */
export function EverythingItTakes() {
  const { website, pages, ai, found, technical, report, support } = c.cards;

  return (
    <Section tone="light" frameClassName="!py-16 md:!py-24">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-10">
        <h2 className="max-w-[46rem] font-display text-statement font-medium tracking-tight text-balance">
          {c.heading[0]} <span className="block text-light-muted">{c.heading[1]}</span>
        </h2>
        <Button cta={c.cta} tone="light" className="shrink-0" />
      </div>

      <div className="mt-8 grid gap-4 md:mt-12 md:grid-cols-2 lg:grid-cols-12">
        <Card {...website} className="h-[25rem] md:col-span-2 md:h-[31rem] lg:col-span-7" sizes={WIDE} position="object-[50%_70%]">
          <Site shot={website.shots[0]} className="-left-[14%] top-[38%] w-[58%] md:top-[26%]" delay={0.55} from="22%" />
          <Site shot={website.shots[1]} className="-right-[14%] top-[38%] w-[58%] md:top-[26%]" delay={0.55} from="-22%" />
          <Site shot={website.shots[2]} className="inset-x-[8%] top-3 md:inset-x-[17%] lg:max-xl:inset-x-[11%]" delay={0.1} />
          <p
            className="absolute bottom-4 left-4 rounded-btn bg-accent px-3.5 py-2 text-body font-medium leading-snug text-accent-ink md:bottom-6 md:left-6"
            style={{ animation: "wf-pop .45s var(--ease-morph) 1.2s both" }}
          >
            {money(website.worth)}
          </p>
        </Card>

        <Card {...pages} className="h-[27rem] md:h-[31rem] lg:col-span-5" sizes={NARROW} position="object-[50%_60%]">
          <div className="absolute bottom-0 left-5 right-0 top-3 rounded-tl-card border-3 border-b-0 border-r-0 border-white/50 bg-light-bg bg-clip-padding p-5 md:left-7 md:p-7">
            <p className="text-[0.875rem] text-light-muted">{pages.kicker}</p>
            <p className="mt-2 max-w-[18rem] font-display text-[1.25rem] font-medium leading-snug tracking-tight md:text-[1.5rem]">
              {pages.article}
              <span aria-hidden className="ml-0.5 inline-block h-[1em] w-0.5 bg-accent align-[-0.12em] [animation:wf-dot_1.1s_steps(1)_6_both]" />
            </p>
            <div aria-hidden className="mt-4 flex flex-col gap-2.5">
              {[94, 88, 91, 60, 90, 84, 72].map((w, i) => (
                <span
                  key={i}
                  className="h-2 origin-left rounded-[4px] bg-light-border"
                  style={{ width: `${w}%`, animation: `wf-grow .5s var(--ease-morph) ${0.3 + i * 0.12}s both` }}
                />
              ))}
            </div>
          </div>
          <Panel className="absolute bottom-4 right-4 w-[15rem] md:max-xl:[&_li:first-child]:hidden xl:bottom-6 xl:right-6 xl:w-[16rem]" delay={1.1}>
            <PanelTitle>{pages.list.title}</PanelTitle>
            <Rows rows={pages.list.rows} start={1.35} />
          </Panel>
        </Card>

        <Card {...ai} night className="h-[25rem] md:h-[31rem] lg:col-span-5" sizes={NARROW} position="object-[60%_100%]">
          <div className="absolute inset-x-4 top-4 flex flex-col gap-3 md:inset-x-7 md:top-10">
            <p
              className="max-w-[88%] self-end rounded-card rounded-br-[2px] border border-white/20 bg-white/15 px-4 py-3 text-body leading-snug backdrop-blur-xl"
              style={rise(0.2)}
            >
              {keepLast(ai.question)}
            </p>
            <div
              className="rounded-card rounded-tl-[2px] border-3 border-white/35 bg-white/95 bg-clip-padding p-4 text-body leading-normal text-light-text"
              style={rise(0.8)}
            >
              <p>
                <strong className="rounded-[4px] bg-accent/10 px-1.5 py-0.5 font-medium">{ai.business}</strong> {ai.answer}
              </p>
              <p className="mt-2.5 inline-flex items-center gap-2 rounded-btn border border-light-border px-2.5 py-1 text-[0.875rem]">
                <FeatureIcon name="globe" className="h-4 w-4 text-light-muted" />
                {ai.source}
              </p>
            </div>
            <Panel className="flex items-center gap-3 self-end text-light-text" delay={1.5}>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-btn bg-accent text-accent-ink">
                <FeatureIcon name="check" />
              </span>
              <span className="text-body leading-snug">
                <span className="block font-medium">{ai.named}</span>
                <span className="text-light-muted">{ai.checked}</span>
              </span>
            </Panel>
          </div>
        </Card>

        <Card {...found} className="h-[29rem] md:col-span-2 md:h-[31rem] lg:col-span-7" sizes={WIDE} position="object-[72%_60%]">
          <div className="absolute inset-x-4 bottom-4 top-2 grid grid-cols-[minmax(0,1fr)_2rem_7rem] grid-rows-[1fr_auto] items-center gap-y-3 md:inset-x-7 md:max-lg:bottom-10 md:max-lg:grid-cols-[14rem_minmax(2rem,1fr)_11rem_minmax(1.5rem,.7fr)_9.5rem] md:max-lg:grid-rows-1 lg:bottom-6 lg:grid-cols-[14rem_minmax(2rem,1fr)_11rem] xl:bottom-10 xl:grid-cols-[14rem_minmax(2rem,1fr)_11rem_minmax(1.5rem,.7fr)_9.5rem] xl:grid-rows-1">
            <ul className="flex flex-col gap-3">
              {found.searches.map((text, i) => (
                <li
                  key={text}
                  className="flex items-center gap-2.5 rounded-btn border-3 border-white/50 bg-light-bg bg-clip-padding px-3 py-2 text-body leading-snug"
                  style={rise(0.15 + i * 0.15)}
                >
                  <FeatureIcon name="search" className="h-4 w-4 shrink-0 text-light-muted" />
                  <span className="text-balance">{text}</span>
                </li>
              ))}
            </ul>
            <Lines paths={found.searches.map((_, i) => `M0 ${26 + i * 53} C50 ${26 + i * 53} 50 105 100 105`)} delay={0.85} />
            <Panel delay={1.25}>
              <p className="text-body font-medium leading-snug">{found.site}</p>
              <span aria-hidden className="mt-3 flex flex-col gap-2">
                {[100, 82, 92, 60].map((w) => (
                  <span key={w} className="h-[7px] rounded-[4px] bg-light-border" style={{ width: `${w}%` }} />
                ))}
              </span>
            </Panel>
            <Lines paths={["M0 105 L100 105"]} delay={1.6} className="max-md:hidden lg:max-xl:hidden" />
            <div className="rounded-card bg-accent p-4 text-body leading-snug text-accent-ink max-md:col-span-3 lg:max-xl:col-span-3" style={rise(1.95)}>
              <span className="block font-medium">{found.enquiry}</span>
              {found.from}
            </div>
          </div>
        </Card>

        <Card {...technical} night className="h-[23rem] md:h-[27rem] lg:col-span-4" sizes={SMALL} position="object-[8%_100%]">
          <Panel className="absolute inset-x-4 top-3 text-light-text md:inset-x-6 md:top-5" delay={0.15}>
            <div className="flex items-center gap-4 pb-3">
              <svg viewBox="0 0 72 72" className="h-16 w-16 -rotate-90" fill="none" strokeWidth="7" aria-hidden>
                <circle cx="36" cy="36" r="30" className="stroke-light-border" />
                <circle
                  cx="36"
                  cy="36"
                  r="30"
                  pathLength={100}
                  strokeDasharray="100"
                  strokeDashoffset="6"
                  strokeLinecap="round"
                  className="stroke-positive-ink [animation:gauge-draw_1.1s_var(--ease-morph)_.4s_both]"
                />
              </svg>
              <p className="text-body-lg leading-snug font-medium">{technical.state}</p>
            </div>
            <Rows rows={technical.rows} start={0.9} ruled />
          </Panel>
        </Card>

        <Card {...report} className="h-[23rem] md:h-[27rem] lg:col-span-4" sizes={SMALL} position="object-[50%_60%]">
          <Panel className="absolute inset-x-4 top-3 md:inset-x-6 md:top-5" delay={0.15}>
            <PanelTitle>{report.month}</PanelTitle>
            <div aria-hidden className="mt-2 flex h-20 items-end gap-[7px] border-b border-light-border">
              {BARS.map((h, i) => (
                <span
                  key={i}
                  className={cn("flex-1 origin-bottom rounded-t-[3px]", i > 6 ? "bg-accent" : "bg-light-border")}
                  style={{ height: `${h}%`, animation: `wf-grow-y .5s var(--ease-morph) ${0.4 + i * 0.07}s both` }}
                />
              ))}
            </div>
            <Rows rows={report.rows} start={1.1} />
          </Panel>
        </Card>

        <Card {...support} className="h-[21rem] md:col-span-2 md:h-[24rem] lg:col-span-4 lg:h-[27rem]" sizes={SMALL} position="object-[90%_60%]">
          <div className="absolute inset-x-4 top-3 flex flex-col gap-3 md:inset-x-6 md:top-5">
            <p
              className="max-w-[88%] self-end rounded-card rounded-br-[2px] bg-accent px-4 py-3 text-body leading-snug text-accent-ink"
              style={rise(0.2)}
            >
              {keepLast(support.question)}
            </p>
            <div className="max-w-[88%] self-start rounded-card rounded-tl-[2px] border-3 border-white/50 bg-light-bg bg-clip-padding px-4 py-3 text-body leading-snug" style={rise(0.95)}>
              <p className="flex items-center gap-2 font-medium">
                <ZenithMark className="h-3.5 w-auto shrink-0" />
                {support.from}
              </p>
              <p className="mt-1">{keepLast(support.answer)}</p>
            </div>
          </div>
        </Card>
      </div>
    </Section>
  );
}

export const WIDE = "(min-width: 1024px) 60vw, (min-width: 768px) 100vw, 170vw";
export const NARROW = "(min-width: 1024px) 45vw, (min-width: 768px) 60vw, 150vw";
export const SMALL = "(min-width: 1024px) 45vw, (min-width: 768px) 60vw, 140vw";
/** A shape, not anyone's figures. */
const BARS = [22, 26, 24, 32, 30, 38, 46, 60, 74, 92];

export const rise = (delay: number) => ({ animation: `wf-rise .5s var(--ease-morph) ${delay}s both` });

/**
 * A photo that comes out of the haze under the title, with the scene standing on it.
 *
 * With an `href` the whole card is one link. The link is the title's, stretched over
 * the card, so a screen reader hears the title and not the whole scene. It gets an
 * arrow in the corner that fills on hover while the photo comes a little closer.
 */
export function Card({
  title,
  line,
  image,
  href,
  replay,
  night = false,
  className,
  position,
  sizes,
  children,
}: {
  title: string;
  line: string;
  image: string;
  href?: string;
  /** Play the scene again when a mouse comes back to the card. */
  replay?: boolean;
  night?: boolean;
  className?: string;
  position?: string;
  sizes: string;
  children: React.ReactNode;
}) {
  const heading = (
    <>
      {title} <span className={cn("block", night ? "text-text-muted" : "text-light-muted")}>{line}</span>
    </>
  );
  return (
    <article
      className={cn(
        "type-card relative isolate flex flex-col overflow-hidden rounded-card",
        night ? "bg-bg text-text" : "bg-light-surface text-light-text",
        href && "group outline-offset-2 outline-(--focus-ring) has-[a:focus-visible]:outline-2",
        className,
      )}
    >
      <Image
        src={image}
        alt=""
        fill
        sizes={sizes}
        className={cn(
          "-z-20 object-cover",
          position,
          href && "motion-safe:transition-transform motion-safe:duration-1200 motion-safe:ease-morph motion-safe:group-hover:scale-[1.035]",
        )}
      />
      <div
        aria-hidden
        className={cn(
          "absolute inset-0 -z-10 bg-linear-to-b to-transparent to-65%",
          night ? "from-bg via-bg/90 via-25%" : "from-light-surface via-light-surface/95 via-25%",
        )}
      />
      <h3
        className={cn(
          "font-display text-h3 font-medium leading-tight tracking-tight text-balance",
          href ? "pl-5 pr-16 pt-5 md:pl-7 md:pr-19 md:pt-7" : "px-5 pt-5 md:px-7 md:pt-7",
        )}
      >
        {href ? (
          <Link href={href} className="outline-none! after:absolute after:inset-0 after:z-10">
            {heading}
          </Link>
        ) : (
          heading
        )}
      </h3>
      {href ? (
        <span
          aria-hidden
          className={cn(
            "absolute right-4 top-4.5 grid h-9 w-9 place-items-center rounded-btn border transition-colors md:right-6 md:top-6",
            night
              ? "border-white/30 bg-white/10 group-hover:border-white group-hover:bg-white group-hover:text-accent"
              : "border-btn-line bg-light-bg group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink",
          )}
        >
          <FeatureIcon name="arrow-up-right" className="h-[18px] w-[18px]" />
        </span>
      ) : null}
      <PlayInView className="relative mt-1 min-h-0 flex-1" threshold={0.35} replay={replay}>
        <div className="absolute inset-0">{children}</div>
      </PlayInView>
    </article>
  );
}

/** Solid white with a hairline: it stands on a photo and on other white. */
export function Panel({ className, delay, children }: { className?: string; delay: number; children: React.ReactNode }) {
  return (
    <div className={cn("rounded-card border border-light-border bg-light-bg p-4", className)} style={rise(delay)}>
      {children}
    </div>
  );
}

export function PanelTitle({ children }: { children: React.ReactNode }) {
  return <p className="text-body font-medium">{children}</p>;
}

export function Rows({ rows, start, ruled = false }: { rows: Row[]; start: number; ruled?: boolean }) {
  return (
    <ul className={cn(ruled ? "border-t border-light-border" : "mt-1.5")}>
      {rows.map((row, i) => (
        <li key={row.label} className="flex items-center gap-2.5 border-b border-light-border py-2.5 text-body leading-snug last:border-b-0 last:pb-0">
          <FeatureIcon name={row.icon} className="h-[18px] w-[18px] shrink-0 text-light-muted" />
          <span className="min-w-0 flex-1">{row.label}</span>
          <span
            className={cn(
              "shrink-0 rounded-[4px] px-2 py-0.5 text-[0.875rem] font-medium",
              row.done ? "bg-positive/10 text-positive-ink" : "bg-light-surface text-light-muted",
            )}
            style={{ animation: `wf-pop .4s var(--ease-morph) ${start + i * 0.22}s both` }}
          >
            {row.status}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** A client's real homepage in a browser window. `from` slides it out from behind the front one. */
export function Site({
  shot,
  className,
  delay,
  from,
  sizes = "(min-width: 768px) 560px, 85vw",
}: {
  /** 1440 by 1080, unless it says otherwise. */
  shot: { src: string; alt: string; width?: number; height?: number };
  className: string;
  delay: number;
  from?: string;
  sizes?: string;
}) {
  return (
    <div
      className={cn("absolute overflow-hidden rounded-t-card border-3 border-b-0 border-white/60 bg-light-bg bg-clip-padding", className)}
      style={
        from
          ? ({ "--wf-x": from, animation: `wf-move .8s var(--ease-morph) ${delay}s both` } as React.CSSProperties)
          : rise(delay)
      }
    >
      <span aria-hidden className="flex h-6 items-center gap-1.5 bg-light-bg px-3">
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-2 w-2 rounded-full bg-light-border" />
        ))}
      </span>
      <Image src={shot.src} alt={shot.alt} width={shot.width ?? 1440} height={shot.height ?? 1080} sizes={sizes} className="h-auto w-full" />
    </div>
  );
}

/** Dashed lines that run from left to right, stretched to whatever gap they're in. */
export function Lines({ paths, delay, className }: { paths: string[]; delay: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 100 210"
      preserveAspectRatio="none"
      className={cn("h-[13.125rem] w-full overflow-visible", className)}
      fill="none"
      aria-hidden
      style={{ animation: `wf-type .6s ease-out ${delay}s both` }}
    >
      {paths.map((d) => (
        <path key={d} d={d} className="stroke-accent" strokeWidth="1.75" strokeDasharray="5 5" vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  );
}
