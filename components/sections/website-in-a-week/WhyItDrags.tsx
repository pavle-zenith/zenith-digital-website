import Image from "next/image";

import { keepLast } from "@/components/sections/free-audit/keepLast";
import { glassRimNight, glassSolid } from "@/components/sections/free-audit/ShowcaseCard";
import { vars } from "@/components/sections/search-ascent/SearchPieces";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { PlayInView } from "@/components/ui/PlayInView";
import { Section } from "@/components/ui/Section";
import { VerifiedCheck } from "@/components/ui/VerifiedCheck";
import { PLACEHOLDER_AVATAR, testimonial } from "@/content/testimonials";
import { websiteInAWeek } from "@/content/website-in-a-week";
import { cn } from "@/lib/utils";
import css from "./phone.module.css";
import pile from "./pile.module.css";

const c = websiteInAWeek.drags;

/**
 * Why the website never gets done, and how it does (owner, 30 Dec 2026: it's the
 * elephant in the room, and three lists side by side were too alike). Three small
 * scenes: a year of notifications that buries one reminder, a night of questions
 * that crash into a pile, and one short list that gets crossed off. Then one
 * client who has been there. The scenes are made up.
 */
export function WhyItDrags() {
  const { heading, line, quote } = c;
  const said = testimonial(quote);
  return (
    <Section tone="light" className="!bg-light-surface" frameClassName="!py-16 md:!py-24">
      <h2 className="mx-auto max-w-[56rem] text-center font-display text-statement font-medium tracking-tight text-balance">
        {heading[0]} <span className="block text-light-muted">{heading[1]}</span>
      </h2>
      <p className="mx-auto mt-3 max-w-[36rem] text-center text-body-lg text-light-muted md:mt-4">
        {/* One sentence a line on phones */}
        <span className="inline-block">{line[0]}</span> <span className="inline-block">{line[1]}</span>
      </p>

      <div className="mt-8 grid gap-10 md:mt-12 lg:grid-cols-3 lg:gap-5">
        <Scene {...c.busy}>
          <Phone />
        </Scene>
        <Scene {...c.big}>
          <Pile />
        </Scene>
        <Scene {...c.ours}>
          <CrossedOff />
        </Scene>
      </div>

      <figure className="mx-auto mt-12 flex max-w-[52rem] flex-col items-center text-center md:mt-16">
        <blockquote className="font-display text-[1.25rem] leading-snug font-medium tracking-tight text-balance md:text-[1.625rem]">
          &ldquo;{keepLast(said.quote)}&rdquo;
        </blockquote>
        <figcaption className="mt-5 flex items-center gap-3 text-left">
          <span className="relative grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-btn bg-light-border font-display font-medium">
            {said.avatar === PLACEHOLDER_AVATAR ? (
              <span aria-hidden>{said.name.split(" ").map((w) => w[0]).join("")}</span>
            ) : (
              <Image src={said.avatar} alt="" fill sizes="44px" className="object-cover" />
            )}
          </span>
          <span>
            <span className="flex items-center gap-1.5 font-display leading-tight font-medium">
              {said.name}
              <VerifiedCheck className={cn("text-accent")} />
            </span>
            <span className="mt-1 block text-[0.875rem] leading-tight text-light-muted">
              {said.company ? `${said.role}, ${said.company}` : said.role}
            </span>
          </span>
        </figcaption>
      </figure>
    </Section>
  );
}

/** A texture with one scene on it, then what it says. Beside each other on tablets. */
function Scene({ title, body, image, caption, children }: { title: string; body: string; image: string; caption: string; children: React.ReactNode }) {
  return (
    <article className="min-w-0 md:max-lg:grid md:max-lg:grid-cols-2 md:max-lg:items-center md:max-lg:gap-8">
      <PlayInView threshold={0.4}>
        <div className="relative isolate h-[27rem] overflow-hidden rounded-card bg-night text-white">
          <Image src={image} alt="" fill sizes="(min-width: 1024px) 640px, 150vw" className="-z-10 object-cover" />
          <p className="absolute inset-x-4 top-3.5 z-10 font-display font-medium xl:inset-x-5">{caption}</p>
          {children}
        </div>
      </PlayInView>
      <div className="max-md:mt-4 lg:mt-6">
        <h3 className="font-display text-h3 leading-tight font-medium tracking-tight">{keepLast(title)}</h3>
        <p className="mt-2 text-light-muted">{keepLast(body)}</p>
      </div>
    </article>
  );
}

/** It stands on the card's bottom edge, so the reminder sinks out of sight as things come in. */
function Phone() {
  const { months, reminder, arrivals } = c.busy;
  return (
    <div
      className={cn(
        "absolute top-14 -bottom-1 left-1/2 w-[88%] max-w-[20rem] -translate-x-1/2 overflow-hidden rounded-t-[1.75rem] border-3 border-white/20 bg-white/10 bg-clip-padding px-2.5 pt-5 backdrop-blur-xl",
        css.phone,
      )}
    >
      <p className="sr-only">{months.at(-1)}</p>
      <div aria-hidden className="h-9 overflow-hidden text-center font-display text-[1.75rem] leading-9 font-medium tracking-tight">
        <div className={css.months}>
          {months.map((month) => (
            <span key={month} className="block">
              {month}
            </span>
          ))}
        </div>
      </div>
      <ul className={cn("mt-4", css.list)}>
        {arrivals
          .map((a, i) => (
            <li key={a.title} className={cn("h-(--row) pb-1.5", css.arrival)} style={vars({ "--i": i })}>
              <Notice {...a} className="bg-white/15" />
            </li>
          ))
          .reverse()}
        <li className="relative h-(--row) pb-1.5">
          <Notice {...reminder} className="border border-dashed border-white/30 text-white/75" />
          {/* In January it's the first thing they see */}
          <div aria-hidden className={cn("absolute inset-0 pb-1.5", css.bright)}>
            <Notice {...reminder} className="bg-white text-light-text" />
          </div>
        </li>
      </ul>
    </div>
  );
}

function Notice({ icon, title, text, className }: { icon: string; title: string; text: string; className?: string }) {
  return (
    <div className={cn("flex h-full items-center gap-3 rounded-btn px-3 text-[0.875rem] leading-tight whitespace-nowrap", className)}>
      <FeatureIcon name={icon} className="h-[18px] w-[18px] shrink-0" />
      <span>
        <span className="block font-medium">{title}</span>
        <span className="mt-0.5 block opacity-85">{text}</span>
      </span>
    </div>
  );
}

/** Real falling blocks, worked out ahead of time: scripts/bake-pile.mjs. Everything in it scales with the box. */
function Pile() {
  const { questions, last } = c.big;
  return (
    <ul className={cn("absolute inset-x-0 bottom-0 mx-auto aspect-square w-full max-w-[30rem] [container-type:inline-size]", pile.stage)}>
      {questions.map((q) => (
        <li
          key={q}
          className={cn("absolute top-0 left-0 flex items-center justify-center rounded-btn border border-white/25 bg-white/15 text-[max(0.875rem,4.7cqw)] whitespace-nowrap", pile.chip)}
        >
          {q}
        </li>
      ))}
      <li
        className={cn(
          "absolute top-0 left-0 flex items-center justify-center rounded-btn bg-white font-display text-[6.7cqw] font-medium tracking-tight whitespace-nowrap text-light-text",
          pile.chip,
        )}
      >
        {last}
      </li>
    </ul>
  );
}

/** The one calm card: a single job is theirs, the rest is ours, and the task goes. */
function CrossedOff() {
  const { task, rows, done, live } = c.ours;
  return (
    <div className={cn("tone-light absolute inset-x-4 top-14 bottom-4 flex flex-col p-1.5 text-light-text xl:inset-x-5 xl:bottom-5", glassRimNight, "bg-white/90! backdrop-saturate-50")}>
      <p className="px-3 pt-4 pb-4.5">
        <span className="relative inline-block font-display text-[1.375rem] leading-tight font-medium tracking-tight xl:text-[1.5rem]">
          {task}
          <span aria-hidden className={cn("absolute top-[55%] -right-1 -left-1 h-[3px] rounded-full bg-accent", css.strike)} />
        </span>
      </p>
      <ul className="flex grow flex-col gap-1.5">
        {rows.map(({ who, what }, i) => (
          <li
            key={what}
            className={cn("flex grow items-center gap-2 px-3 text-[0.875rem] leading-snug xl:text-body", glassSolid)}
            style={{ animation: `wf-rise .5s var(--ease-morph) ${0.3 + i * 0.55}s both` }}
          >
            <span className={cn("w-8 shrink-0", who === "You" ? "font-medium text-accent" : "text-light-text/75")}>{who}</span>
            {what}
            <span className="ml-auto" style={{ animation: `wf-pop .4s var(--ease-morph) ${0.6 + i * 0.55}s both` }}>
              <span className="sr-only">{done}</span>
              <VerifiedCheck className="text-positive-ink" />
            </span>
          </li>
        ))}
      </ul>
      <p
        className="mt-1.5 flex min-h-[4.25rem] items-center justify-between rounded-btn bg-accent px-3 font-display text-[1.25rem] font-medium tracking-tight text-accent-ink"
        style={{ animation: "wf-rise .5s var(--ease-morph) 3.3s both" }}
      >
        {live}
        <VerifiedCheck />
      </p>
    </div>
  );
}
