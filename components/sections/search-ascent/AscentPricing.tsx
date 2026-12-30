import Image from "next/image";

import { keepLast } from "@/components/sections/free-audit/keepLast";
import { Launched } from "@/components/sections/search-ascent/Launched";
import { PlanLink } from "@/components/sections/search-ascent/PlanLink";
import { Button } from "@/components/ui/Button";
import { CircleMark } from "@/components/ui/CircleMark";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { GoogleStars } from "@/components/ui/GoogleStars";
import { Section } from "@/components/ui/Section";
import { words } from "@/components/ui/words";
import { money } from "@/components/ui/money";
import { announcement } from "@/content/home";
import { searchAscent } from "@/content/search-ascent";
import { resolveSpotsTag } from "@/lib/announcement";
import { cn } from "@/lib/utils";

/** The second card and the terms: dark glass, so only the main card is white. */
const glass = "rounded-card border-3 border-white/15 bg-white/10 bg-clip-padding text-white backdrop-blur-xl";
const pad = "px-5 md:px-7 lg:px-9";

/**
 * The price, said once and in full (owner's design, 30 Dec 2026): The Search
 * Ascent on white, the monthly work alone on glass beside it, and the terms
 * under both. The two cards share their rows (subgrid), so name, price, button,
 * lists and foot line up across them. The ice behind it is close to black and
 * stops at the side lines.
 */
export function AscentPricing({
  data: c = searchAscent.pricing,
  guarantee = searchAscent.hero.guarantee,
  tag = resolveSpotsTag(announcement),
}: {
  data?: typeof searchAscent.pricing;
  /** The short line under the main button, down to the guarantee. */
  guarantee?: { label: string; href: string };
  /** Beside the main name. The spots left in the announcement bar, unless a page has its own. */
  tag?: string | null;
}) {
  const { main, side } = c;

  return (
    <div className="relative isolate overflow-hidden bg-light-surface">
      <div aria-hidden className="absolute inset-0 -z-10 mx-auto max-w-site bg-night">
        <Image src={c.image} alt="" fill sizes="(max-width: 767px) 320vw, 1440px" className="object-cover" />
      </div>
      <Section tone="dark" className="!bg-transparent" frameClassName="!py-16 md:!py-24">
        <h2 className="text-center font-display text-statement font-medium tracking-tight text-balance">
          {c.heading[0]} <span className="block text-white/70">{c.heading[1]}</span>
        </h2>
        <p className="mt-3 text-center text-body-lg text-balance text-white/85 md:mt-4">{money(c.line)}</p>
        <div className="mt-5 flex flex-col items-center justify-center gap-x-8 gap-y-2 sm:flex-row md:mt-6">
          <Launched />
          <span aria-hidden className="h-5 w-px bg-white/25 max-sm:hidden" />
          <GoogleStars />
        </div>

        <div className="mx-auto mt-8 grid max-w-[67.5rem] gap-4 md:mt-12 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:gap-y-0">
          <article className={cn("rounded-card border-3 border-white/35 bg-white bg-clip-padding py-6 text-light-text md:row-span-5 md:grid md:grid-rows-subgrid lg:py-9", pad)}>
            <header className="flex flex-col items-start gap-x-4 gap-y-3 lg:grid lg:grid-cols-[1fr_auto] lg:content-start lg:gap-y-1.5">
              <h3 className="font-display text-h3 leading-tight font-medium tracking-tight max-lg:order-2">{main.name}</h3>
              {tag ? (
                <p className="rounded-btn border border-accent/10 bg-light-surface px-2.5 py-1 text-[0.875rem] leading-snug font-medium whitespace-nowrap max-lg:order-1">
                  {tag}
                </p>
              ) : null}
              <p className="text-body leading-normal text-light-muted max-lg:order-3 max-lg:-mt-2 lg:col-span-2">{keepLast(main.line)}</p>
            </header>
            <Price {...main} />
            <div className="mt-6">
              <Button cta={main.cta} tone="light" size="lg" className="!w-full" />
              <a href={guarantee.href} className="group mt-3 flex min-h-11 items-center justify-center gap-2 font-medium lg:min-h-0">
                <FeatureIcon name="shield" className="h-5 w-5 shrink-0" />
                <span className="text-balance underline decoration-light-text/25 underline-offset-4 transition group-hover:decoration-light-text">{guarantee.label}</span>
              </a>
            </div>
            <Lists lists={main.lists} main />
            <Note {...main.note} main />
          </article>

          <article className={cn("py-6 md:row-span-5 md:grid md:grid-rows-subgrid lg:py-9", glass, pad)}>
            <header className="flex flex-col gap-1 md:justify-end lg:justify-start lg:gap-1.5">
              <h3 className="font-display text-h3 leading-tight font-medium tracking-tight">{keepLast(side.name)}</h3>
              <p className="text-body leading-normal text-white/85">{keepLast(side.line)}</p>
            </header>
            <Price {...side} />
            <div className="mt-6">
              {side.plan ? (
                <PlanLink cta={{ ...side.cta, variant: "secondary" }} plan={side.plan} className="!w-full" />
              ) : (
                <Button cta={{ ...side.cta, variant: "secondary" }} tone="dark" size="lg" className="!w-full" />
              )}
            </div>
            <Lists lists={side.lists} />
            <Note {...side.note} />
          </article>

          <ul className={cn("grid gap-5 py-6 sm:grid-cols-3 md:col-span-2 md:mt-4 md:gap-6 lg:py-7", glass, pad)}>
            {c.terms.map((t) => (
              <li key={t.title}>
                <p className="font-medium">{t.title}</p>
                <p className="mt-1 text-body leading-normal text-white/85">{keepLast(t.body)}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </div>
  );
}

function Price({ price, per, under }: { price: string; per: string; under: string }) {
  return (
    <div className="mt-5 md:mt-6">
      <p className="flex flex-wrap items-baseline gap-x-2.5">
        <span className="font-display text-[4rem] leading-none font-medium tracking-[-0.04em] lg:text-[4.75rem]">{money(price)}</span>
        <span className="text-body-lg">{per}</span>
      </p>
      <p className="mt-2.5 text-body leading-normal font-medium">{words(under)}</p>
    </div>
  );
}

function Lists({ lists, main = false }: { lists: { title: string; points: string[] }[]; main?: boolean }) {
  return (
    <div className={cn("mt-7 grid content-start gap-6 md:mt-8", main && "lg:grid-cols-2")}>
      {lists.map((list) => (
        <div key={list.title}>
          <p className={main ? "text-light-muted" : "text-white/85"}>{list.title}</p>
          <ul className="mt-3 grid gap-3">
            {list.points.map((point) => (
              <li key={point} className="flex gap-2.5 text-body leading-normal font-medium">
                <CircleMark good tick={main ? "var(--color-light-bg)" : "var(--color-accent)"} className={cn("mt-0.5", main ? "text-accent" : "text-white")} />
                {keepLast(point)}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function Note({ title, body, main = false }: { title: string; body: string; main?: boolean }) {
  return (
    <footer className={cn("mt-7 border-t pt-5 md:self-end", main ? "border-light-border" : "border-white/20")}>
      <p className="font-medium">{keepLast(title)}</p>
      <p className={cn("mt-1 text-body leading-normal", main ? "text-light-muted" : "text-white/85")}>{keepLast(body)}</p>
    </footer>
  );
}
