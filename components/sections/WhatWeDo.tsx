import Image from "next/image";
import Link from "next/link";

import { keepLast } from "@/components/sections/free-audit/keepLast";
import { Card, Lines, NARROW, Panel, PanelTitle, rise, Site, SMALL, WIDE } from "@/components/sections/search-ascent/EverythingItTakes";
import { ArrowSwap } from "@/components/ui/ArrowSwap";
import { Button } from "@/components/ui/Button";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { ReelRow } from "@/components/ui/ProjectReel";
import { Section } from "@/components/ui/Section";
import { whatWeDo as c } from "@/content/home";
import { cn } from "@/lib/utils";

/**
 * "What we do", right under the homepage hero (owner's design, 30 Dec 2026, in place
 * of the services grid): what you can get from us, each service shown doing its job.
 *
 * Seven cards from the two offer pages' family (EverythingItTakes.tsx), here each one
 * a link: 7+5, 5+7 and 4+4+4 from 1280px, one under the other below that, and the last
 * three as a swiped row on phones. Each scene plays once when it's reached and rests
 * on the finished picture. Only the websites in the first card keep moving, and the
 * week plays again under a mouse.
 *
 * The websites are real clients'. The rest is made up: never a real figure in it, and
 * no price, guarantee or "Recommended" either, which are the pricing section's.
 */
export function WhatWeDo() {
  return (
    <Section tone="light" frameClassName="!py-16 md:!py-24">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-10">
        <h2 className="max-w-[46rem] font-display text-statement font-medium tracking-tight text-balance max-sm:text-h2 max-sm:leading-tight">
          {c.heading[0]} <span className="block text-light-muted">{c.heading[1]}</span>
        </h2>
        <Button cta={c.cta} tone="light" className="shrink-0" />
      </div>

      {/* Without motion there's nothing to wait for either: every scene is its finished picture */}
      <div className="mt-8 grid grid-cols-1 gap-4 motion-reduce:**:animate-none! md:mt-12 md:grid-cols-2 xl:grid-cols-12">
        <Design />
        <Seo />
        <Week />
        <Landing />
        <div className="gap-3 max-md:swipe-row max-md:*:!basis-[min(19.5rem,100vw-3.25rem)] md:contents">
          <Migration />
          <Custom />
          <WhiteLabel />
        </div>
      </div>

      <Link
        href={c.keep.href}
        className="group mt-4 flex flex-col items-start justify-between gap-3 rounded-card border border-light-border p-5 transition-colors hover:bg-light-surface sm:flex-row sm:items-center sm:gap-5 md:px-7"
      >
        <span className="text-body-lg leading-snug">
          <span className="font-medium">{c.keep.question}</span> <span className="text-light-muted">{keepLast(c.keep.answer)}</span>
        </span>
        <span className="inline-flex shrink-0 items-center gap-2.5 font-medium">
          <span className="underline decoration-light-text/25 underline-offset-5 transition group-hover:decoration-light-text">{c.keep.label}</span>
          <ArrowSwap />
        </span>
      </Link>
    </Section>
  );
}

const TALL = "sm:h-[27.5rem] md:col-span-2";
const SHORT = "h-[23.5rem] md:h-[25.25rem] xl:col-span-4";
/** Between a phone and 1280px a card is far wider than its scene, which stands in the middle. */
const CENTRED = "sm:max-xl:mx-auto sm:max-xl:max-w-[28.75rem]";
/** The soft white edge of a window standing on a mountain. */
const RIM = "rounded-card border-3 border-white/50 bg-light-bg bg-clip-padding text-light-text";
/** The same edge round a picture on a pale mountain, where the white one can't be seen: it comes out the same grey. */
const RIM_ON_PALE = "rounded-card border-3 border-bg/35 bg-light-surface bg-clip-padding";
/** The state at the end of a row, as in `Rows`. */
const STATUS = "shrink-0 rounded-[4px] px-2 py-0.5 text-[0.875rem] font-medium";

function Design() {
  const { design } = c.cards;
  return (
    <Card {...design} className={cn("h-[20.5rem] xl:col-span-7", TALL)} sizes={WIDE} position="object-[50%_70%]">
      <ReelRow
        items={design.projects}
        seconds={12}
        className="absolute top-3.5 left-0 md:top-4.5"
        width="w-[17rem] sm:w-[25rem]"
        sizes="(min-width: 640px) 400px, 272px"
        frame={RIM_ON_PALE}
      />
    </Card>
  );
}

/* Shapes, not anyone's figures: six months, on a 200 by 90 sheet. */
const GOOGLE = "M0 85 C20 85 20 81 40 81 S60 73 80 73 S100 59 120 59 S140 37 160 37 S180 10 200 10";
const CHATGPT = "M0 88 C20 88 20 87 40 87 S60 82 80 82 S100 75 120 75 S140 64 160 64 S180 50 200 50";
const VISITS = [14, 20, 30, 46, 68, 94];

function Seo() {
  const { seo } = c.cards;
  const months = (
    <p className="mt-1.5 flex justify-between text-[0.875rem] leading-tight text-light-muted">
      {seo.months.map((month) => (
        <span key={month}>{month}</span>
      ))}
    </p>
  );
  return (
    <Card {...seo} night className={cn("h-[24rem] xl:col-span-5", TALL)} sizes={NARROW} position="object-[50%_100%]">
      <div className={cn("absolute inset-x-3 top-3.5 grid gap-2.5 text-light-text sm:gap-3 md:inset-x-7 md:top-5", CENTRED)}>
        <p className={cn("flex items-center gap-3 px-3.5 py-3 leading-snug", RIM)} style={rise(0)}>
          <FeatureIcon name="search" className="h-[18px] w-[18px] shrink-0" />
          <span className="whitespace-nowrap" style={{ animation: `wf-type 1s steps(${seo.query.length}) .3s both` }}>
            {seo.query}
          </span>
        </p>
        <div className="grid grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] gap-2.5 *:flex *:h-[12.75rem] *:flex-col max-sm:*:p-3! sm:gap-3 sm:*:h-[13.875rem]">
          <Panel delay={0.5}>
            <PanelTitle>{seo.found.title}</PanelTitle>
            <p className="mt-1 flex flex-wrap gap-x-3.5 text-[0.875rem] text-light-muted max-sm:gap-x-2">
              {seo.found.engines.map((engine, i) => (
                <span key={engine} className="flex items-center gap-1.5">
                  <span aria-hidden className={cn("h-[3px] w-3.5 rounded-[2px] max-sm:w-2.5", i ? "bg-light-muted" : "bg-accent")} />
                  {engine}
                </span>
              ))}
            </p>
            <svg viewBox="0 0 200 90" preserveAspectRatio="none" role="img" aria-label={seo.found.alt} className="mt-2 min-h-0 w-full flex-1 overflow-visible" fill="none">
              {[30, 60, 90].map((y) => (
                <path key={y} d={`M0 ${y}H200`} className="stroke-light-border" vectorEffect="non-scaling-stroke" />
              ))}
              <path d={`${GOOGLE} V90 H0Z`} className="fill-accent-subtle" style={{ animation: "wf-fade .6s ease-out 1.7s both" }} />
              <g strokeWidth="2.5" strokeLinecap="round" style={{ animation: "chart-draw 1.2s cubic-bezier(.45,0,.2,1) .9s both" }}>
                <path d={CHATGPT} className="stroke-light-muted" vectorEffect="non-scaling-stroke" />
                <path d={GOOGLE} className="stroke-accent" vectorEffect="non-scaling-stroke" />
              </g>
            </svg>
            {months}
          </Panel>
          <Panel delay={0.8}>
            <PanelTitle>{seo.visits}</PanelTitle>
            <div aria-hidden className="mt-3 flex min-h-0 flex-1 items-end gap-1.5 border-b border-light-border">
              {VISITS.map((height, i) => (
                <span
                  key={height}
                  className={cn("flex-1 origin-bottom rounded-t-[4px]", i > 2 ? "bg-accent" : "bg-accent-line")}
                  style={{ height: `${height}%`, animation: `wf-grow-y .5s var(--ease-morph) ${1 + i * 0.1}s both` }}
                />
              ))}
            </div>
            {months}
          </Panel>
        </div>
      </div>
    </Card>
  );
}

/** The homepage in outline, over the same page's picture: left, top, width and height, in percent of it. */
const OUTLINE = [
  [5, 3.7, 10.3, 2.9], [17.9, 4, 3, 2.2], [22.6, 4, 3.5, 2.2], [27.8, 4, 4.8, 2.2], [34.3, 4, 5.2, 2.2],
  [5, 15.3, 26.6, 2.7], [5, 21.2, 27.1, 4.2], [5, 26.4, 40.1, 4.2], [5, 34, 34.3, 2], [5, 36.9, 27.6, 2],
  [5, 43.9, 13.7, 6.1], [19.9, 43.9, 12, 6.1], [5, 78, 25.9, 5],
  [48.4, 0, 27, 57], [48.4, 58.4, 27, 31.7], [76.1, 0, 23.9, 90.1],
];
/** One page picture running down over the one before it, after `delay` seconds. */
const unroll = (delay: number) => ({ animation: `wf-unroll 1.8s cubic-bezier(.65,0,.2,1) ${delay}s both` });

/**
 * One picture and one line, nothing else (owner, 30 Dec 2026: the version with a phone,
 * an address, a changing sentence and seven day bars was "too cluttered").
 */
function Week() {
  const { week } = c.cards;
  const sizes = "(min-width: 1280px) 480px, (min-width: 640px) 460px, 90vw";
  return (
    <Card {...week} night replay className={cn("h-[20.75rem] xl:col-span-5", TALL)} sizes={NARROW} position="object-[60%_50%]">
      <div className={cn("absolute inset-x-4 top-3.5 bottom-4 flex flex-col justify-center md:inset-x-7 md:top-5 md:bottom-6", CENTRED)}>
        {/* Never taller than the pictures (16:9), so the page fills it from side to side and no words are cut at its foot */}
        <div className={cn("relative aspect-[1.8] min-h-0 w-full overflow-hidden", RIM)}>
          <div aria-hidden className="absolute inset-x-0 top-0 aspect-video">
            {OUTLINE.map(([left, top, width, height]) => (
              <span
                key={`${left}-${top}`}
                className="absolute rounded-[4px] bg-btn-line"
                style={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` }}
              />
            ))}
          </div>
          <Image src={week.plain} alt="" fill sizes={sizes} className="object-cover object-top" style={unroll(1.2)} />
          <Image src={week.page} alt={week.alt} fill sizes={sizes} className="object-cover object-top" style={unroll(3.2)} />
        </div>
        <span aria-hidden className="mt-4 block h-[5px] shrink-0 overflow-hidden rounded-[3px] bg-white/25">
          <span className="block h-full origin-left rounded-[3px] bg-white" style={{ animation: "wf-grow 4.7s linear .3s both" }} />
        </span>
        <p className="mt-2 flex shrink-0 justify-between text-[0.875rem] leading-tight text-white">
          {week.days.map((day) => (
            <span key={day}>{day}</span>
          ))}
        </p>
      </div>
    </Card>
  );
}

function Landing() {
  const { landing } = c.cards;
  return (
    <Card {...landing} className={cn("h-[27rem] xl:col-span-7", TALL)} sizes={WIDE} position="object-[72%_60%]">
      {/* Phones: the ad over the page. Wider: side by side, with --x the card's own side space */}
      <div className="absolute inset-0 flex flex-col px-4 pt-3.5 [--x:1.25rem] sm:block sm:p-0 md:[--x:1.75rem]">
        <div
          className={cn(
            "flex flex-row-reverse items-start justify-between gap-3 px-3.5 py-2.5 leading-snug sm:absolute sm:top-11 sm:left-(--x) sm:block sm:w-47 sm:py-3.5",
            RIM,
          )}
          style={rise(0.15)}
        >
          <span className="inline-block shrink-0 rounded-[4px] border border-btn-line px-1.5 text-[0.875rem] text-light-muted sm:mb-2">{landing.ad.tag}</span>
          <p>
            <span className="block font-medium">{landing.ad.title}</span>
            <span className="mt-0.5 block text-light-muted sm:mt-1">{landing.ad.text}</span>
          </p>
        </div>

        <span aria-hidden className="mx-auto h-4.5 border-l-2 border-dashed border-accent sm:hidden" style={rise(0.6)} />
        <div className="absolute -top-px left-[calc(var(--x)+11.75rem)] w-8 max-sm:hidden">
          <Lines paths={["M0 105 H100"]} delay={0.6} />
        </div>
        <div className="absolute -bottom-[43px] left-[calc(var(--x)+11.75rem)] w-8 -scale-x-100 max-sm:hidden">
          <Lines paths={["M0 105 H100"]} delay={1.2} />
        </div>

        <div className="relative min-h-0 flex-1 sm:absolute sm:top-3.5 sm:right-(--x) sm:bottom-0 sm:left-[calc(var(--x)+13.75rem)] sm:min-w-[25.125rem]">
          <Site shot={landing.page} className="inset-x-0 top-0 -bottom-1" delay={0.7} sizes="(min-width: 1280px) 480px, (min-width: 640px) 700px, 90vw" />
        </div>

        <div
          role="img"
          aria-label={landing.enquiries.alt}
          className="absolute right-7 bottom-4 flex gap-1.5 sm:right-auto sm:bottom-8.5 sm:left-(--x) sm:w-47 sm:gap-2.5"
        >
          {landing.enquiries.icons.map((icon, i) => (
            <span
              key={icon}
              className="grid h-14 w-14 place-items-center rounded-card bg-accent text-accent-ink max-sm:border-3 max-sm:border-white sm:w-auto sm:flex-1"
              style={{ animation: `wf-pop .45s var(--ease-morph) ${1.4 + i * 0.18}s both` }}
            >
              <FeatureIcon name={icon} className="h-6 w-6" />
            </span>
          ))}
        </div>
      </div>
    </Card>
  );
}

function Migration() {
  const { migration } = c.cards;
  const frame = "rounded-b-card border-white! border-b-3!";
  const sizes = "(min-width: 768px) 320px, 220px";
  return (
    <Card {...migration} night className={SHORT} sizes={SMALL} position="object-[50%_60%]">
      <div className="absolute inset-0 text-light-text">
        <Site shot={migration.before} className={cn("top-2.5 left-4 w-[64%] md:left-5 [&_img]:opacity-75 [&_img]:saturate-[.35]", frame)} delay={0} sizes={sizes} />
        {/* The new one comes in front of it, and never reaches past the foot of the row that stands on it */}
        <div className="absolute inset-0" style={{ animation: "wf-fade .3s ease-out .5s both" }}>
          <Site
            shot={migration.after}
            className={cn("top-14 right-4 max-h-[calc(100%-5.75rem)] w-[70%] md:top-16 md:right-5 md:max-h-[calc(100%-6.5rem)]", frame)}
            delay={0.5}
            from="-24%"
            sizes={sizes}
          />
        </div>
        <Panel className="absolute inset-x-4 bottom-4 flex flex-wrap items-center gap-x-2 gap-y-1 px-3! py-3! text-[0.875rem] leading-snug md:inset-x-5 md:bottom-5 xl:gap-x-2.5 xl:px-3.5! xl:text-body" delay={1.1}>
          <s className="whitespace-nowrap text-light-muted">{migration.from}</s>
          <span aria-hidden className="arrow-glyph">
            &rarr;
          </span>
          {migration.to}
          <span className={cn("ml-auto bg-positive/10 text-positive-ink", STATUS)} style={{ animation: "wf-pop .45s var(--ease-morph) 1.5s both" }}>
            {migration.status}
          </span>
        </Panel>
      </div>
    </Card>
  );
}

function Custom() {
  const { custom } = c.cards;
  const { dates, stay } = custom;
  return (
    <Card {...custom} className={SHORT} sizes={SMALL} position="object-[50%_60%]">
      <Panel className="absolute inset-x-4 top-3.5 md:inset-x-5 md:top-4" delay={0.15}>
        <PanelTitle>{custom.month}</PanelTitle>
        <div aria-hidden className="mt-2.5 grid grid-cols-7 gap-y-1 text-center text-[0.875rem] leading-8 xl:text-[0.9375rem]">
          {custom.weekdays.map((day, i) => (
            <span key={i} className="text-[0.875rem] leading-[1.375rem] text-light-muted">
              {day}
            </span>
          ))}
          {Array.from({ length: dates.last - dates.first + 1 }, (_, i) => dates.first + i).map((date) => (
            <span
              key={date}
              className={cn(
                date > stay.from && date < stay.to && "bg-light-border",
                date === stay.from && "rounded-l-btn bg-accent text-accent-ink",
                date === stay.to && "rounded-r-btn bg-accent text-accent-ink",
              )}
            >
              {date}
            </span>
          ))}
        </div>
        {/* A picture of a button, not one: the card is the link */}
        <p className="mt-3 grid min-h-11 place-items-center rounded-btn bg-accent font-medium text-accent-ink">{custom.button}</p>
      </Panel>
    </Card>
  );
}

function WhiteLabel() {
  const { whiteLabel } = c.cards;
  return (
    <Card {...whiteLabel} night className={cn(SHORT, "md:col-span-2")} sizes={SMALL} position="object-[50%_50%]">
      <div className={cn("absolute inset-x-4 top-3.5 bottom-4 flex flex-col gap-4 text-light-text md:inset-x-5 md:top-4 md:bottom-5", CENTRED)}>
        <Panel className="min-h-0 flex-1 overflow-hidden p-0!" delay={0.1}>
          <div className="flex items-center justify-between gap-3 border-b border-light-border p-3.5">
            <span
              className="inline-flex items-center gap-2 rounded-btn border-[1.5px] border-dashed border-accent px-3 py-1.5 leading-snug font-medium text-accent"
              style={{ animation: "wf-pop .45s var(--ease-morph) .6s both" }}
            >
              <FeatureIcon name="image" className="h-4 w-4" />
              {whiteLabel.logo}
            </span>
            <span aria-hidden className="flex gap-2 *:h-[7px] *:w-6.5 *:rounded-[4px] *:bg-light-border">
              <span />
              <span />
              <span />
            </span>
          </div>
          <div aria-hidden className="grid gap-2.5 px-3.5 py-4">
            {["h-3.5 w-[78%]", "h-3.5 w-[54%]", "mt-2 h-[7px] w-[88%]", "h-[7px] w-[66%]"].map((size, i) => (
              <span
                key={size}
                className={cn("origin-left rounded-[4px] bg-light-border", size)}
                style={{ animation: `wf-grow .5s var(--ease-morph) ${0.3 + i * 0.1}s both` }}
              />
            ))}
          </div>
        </Panel>
        <Panel className="flex shrink-0 items-center gap-2.5 px-3.5! py-3! leading-snug" delay={0.9}>
          <FeatureIcon name="eye-off" className="h-[18px] w-[18px] shrink-0 text-light-muted" />
          {whiteLabel.name.label}
          <span className={cn("ml-auto bg-light-surface text-light-muted", STATUS)}>{whiteLabel.name.status}</span>
        </Panel>
      </div>
    </Card>
  );
}
