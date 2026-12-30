import Image from "next/image";

import { keepLast } from "@/components/sections/free-audit/keepLast";
import { glassRimNight, glassSolid } from "@/components/sections/free-audit/ShowcaseCard";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { PlayInView } from "@/components/ui/PlayInView";
import { Section } from "@/components/ui/Section";
import { VerifiedCheck } from "@/components/ui/VerifiedCheck";
import { searchAscent } from "@/content/search-ascent";
import { cn } from "@/lib/utils";

/**
 * Why the problem happens and what we do about it, in three of the audit page's
 * picture cards (owner, 30 Dec 2026: cards, not a graphic). Read left to right:
 * most sites stop, buyers don't, yours keeps up. As in "Is this for you?"
 * (Fit.tsx), dark glass with dashed rows is what's missing and the bright
 * window is ours. It counts pages only, never visitors or positions.
 */
export function KeepsGrowing() {
  const { heading, example, others, buyers, ours } = searchAscent.growing;
  return (
    <Section tone="light" className="!bg-light-surface" frameClassName="!py-16 md:!py-24">
      <h2 className="mx-auto max-w-[56rem] text-center font-display text-statement font-medium tracking-tight text-balance">
        {heading[0]} <span className="block text-light-muted">{heading[1]}</span>
      </h2>

      <div className="mt-8 grid gap-10 md:mt-12 lg:grid-cols-3 lg:gap-5">
        <Card {...others}>
          <Row at={0} className={cn("text-light-text", full)}>
            <span className="font-medium">{others.live.when}</span>
            <Done>{others.live.what}</Done>
          </Row>
          {others.after.map((month, i) => (
            <Row key={month} at={i + 1} className={empty}>
              {month}
              <span className={quiet}>{others.nothing}</span>
            </Row>
          ))}
        </Card>

        <Card {...buyers} example={example}>
          {buyers.searches.map((search, i) => (
            <Row key={search} at={i} className={empty}>
              <span className="flex items-center gap-2.5">
                <FeatureIcon name="search" className="h-4 w-4 shrink-0 text-white/75" />
                {search}
              </span>
              <span className={quiet}>{buyers.missing}</span>
            </Row>
          ))}
        </Card>

        <Card {...ours} bright>
          {ours.rows.map(({ when, what }, i) => (
            <Row key={when} at={i} className={full}>
              <span className="font-medium">{when}</span>
              <Done>{what}</Done>
            </Row>
          ))}
        </Card>
      </div>
    </Section>
  );
}

/** The clear border keeps its text in line with the dashed rows'. */
export const full = cn("border border-transparent", glassSolid);
export const empty = "rounded-btn border border-dashed border-white/25";
export const quiet = "whitespace-nowrap text-white/75";

/** A texture with one glass window on it, then what it says. Beside each other on tablets, so three fit on a screen. */
export function Card({
  title,
  body,
  image,
  panel,
  example,
  bright = false,
  children,
}: {
  title: string;
  body: string;
  image: string;
  panel: string;
  example?: string;
  bright?: boolean;
  children: React.ReactNode;
}) {
  return (
    <article className="min-w-0 md:max-lg:grid md:max-lg:grid-cols-2 md:max-lg:items-center md:max-lg:gap-8">
      <PlayInView threshold={0.4}>
        <div className="relative isolate flex flex-col justify-center overflow-hidden rounded-card bg-night p-4 py-7 lg:p-3.5 lg:py-9 xl:p-6 xl:py-10">
          <Image src={image} alt="" fill sizes="(min-width: 1024px) 640px, 150vw" className="-z-10 object-cover" />
          <div
            className={cn(
              "w-full p-1.5",
              bright
                ? cn("tone-light text-light-text", glassRimNight, "bg-white/90! backdrop-saturate-50")
                : "rounded-card border-3 border-white/15 bg-white/10 bg-clip-padding text-white backdrop-blur-xl",
            )}
          >
            <p className="flex items-baseline justify-between gap-3 px-3 pt-2 pb-2.5 font-display font-medium">
              {panel}
              {example ? <span className="font-sans text-[0.875rem] font-normal text-white/75">{example}</span> : null}
            </p>
            <ul className="grid gap-1.5">{children}</ul>
          </div>
        </div>
      </PlayInView>
      <div className="max-md:mt-4 lg:mt-6">
        <h3 className="font-display text-h3 leading-tight font-medium tracking-tight">{keepLast(title)}</h3>
        <p className="mt-2 text-light-muted">{keepLast(body)}</p>
      </div>
    </article>
  );
}

/** `at` is its turn to come in. */
export function Row({ at, className, children }: { at: number; className?: string; children: React.ReactNode }) {
  return (
    <li
      className={cn("flex min-h-12 items-center justify-between gap-2.5 px-3 text-[0.875rem] leading-snug xl:text-body", className)}
      style={{ animation: `wf-rise .5s var(--ease-morph) ${0.2 + at * 0.35}s both` }}
    >
      {children}
    </li>
  );
}

export function Done({ children }: { children: React.ReactNode }) {
  return (
    <span className="flex items-center gap-2 whitespace-nowrap">
      {children}
      <VerifiedCheck className="text-positive-ink" />
    </span>
  );
}
