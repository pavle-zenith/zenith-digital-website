import type { CSSProperties } from "react";

import { CHATGPT } from "@/components/sections/free-audit/LookingPanels";
import { glassMuted, glassRimNight, glassRow, glassSolid } from "@/components/sections/free-audit/ShowcaseCard";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { cn } from "@/lib/utils";
import css from "./hero.module.css";

/**
 * What the made-up searches on /services/website-and-seo are built from, so the
 * hero's window (HeroScenes.tsx) and "Your buyers are searching right now"
 * (BuyersSearching.tsx) look like one product. The motion is in hero.module.css
 * and needs an ancestor with its `play` class.
 */

/** A number for the stylesheet, such as an element's place in its row. */
export const vars = (values: Record<string, string | number>) => values as CSSProperties;

export const chip = "grid h-9 w-9 shrink-0 place-items-center rounded-btn md:h-11 md:w-11";

/** The letters of a line being typed, with a caret after the newest one. */
export function Typed({ text }: { text: string }) {
  return [...text].map((letter, i) => (
    <span key={i} className={css.letter} style={vars({ "--i": i })}>
      {letter}
    </span>
  ));
}

/** Your own business in a list. */
export function Named({ name, line }: { name: string; line: string }) {
  return (
    <span className="min-w-0">
      <span className="block font-display text-body-lg leading-tight font-medium">{name}</span>
      <span className={cn("mt-0.5 block text-[0.875rem] leading-tight", glassMuted)}>{line}</span>
    </span>
  );
}

/** Somebody else in the list: a name, or a line for it, and a line where theirs would be. */
export function Rival({ name, width }: { name?: string; width: number }) {
  return (
    <>
      <span aria-hidden className={cn(chip, "bg-light-text/10")} />
      <span className="grid min-w-0 grow gap-1.5">
        {name ? (
          <span className={cn("block font-display text-body leading-tight font-medium", glassMuted)}>{name}</span>
        ) : (
          <span className="h-2.5 w-1/3 rounded-[4px] bg-light-text/20" />
        )}
        <span className="h-2 rounded-[4px] bg-light-text/12" style={{ width: `${width}%` }} />
      </span>
    </>
  );
}

/** Google's mark in one colour, as ChatGPT's. */
const GOOGLE =
  "M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z";

/** The search bar, with the search typed into it. */
export function GoogleBar({ query, className }: { query: string; className?: string }) {
  return (
    <p className={cn("min-h-[3.25rem] shrink-0 !pr-2 text-body font-medium whitespace-nowrap md:text-body-lg", glassRow, glassSolid, className)}>
      <svg aria-hidden viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0 fill-current">
        <path d={GOOGLE} />
      </svg>
      <span>
        <Typed text={query} />
      </span>
      <span aria-hidden className={cn("ml-auto grid h-9 w-9 shrink-0 place-items-center rounded-btn bg-accent text-accent-ink", css.go)}>
        <FeatureIcon name="search" className="h-[18px] w-[18px]" />
      </span>
    </p>
  );
}

/** All, Maps, Images, News: the line that says this is a page of results. */
export function GoogleKinds({ kinds, className }: { kinds: string[]; className?: string }) {
  return (
    <p aria-hidden className={cn("flex shrink-0 gap-5 border-b border-light-text/12 px-3 text-[0.875rem] leading-none md:gap-6 xl:px-3.5", glassMuted, className)}>
      {kinds.map((kind, i) => (
        <span key={kind} className={cn("py-3", i === 0 && "-mb-px border-b-2 border-accent font-medium text-light-text")}>
          {kind}
        </span>
      ))}
    </p>
  );
}

/** One result: whose it is, and the title people click. */
export function GoogleResult({ name, title, you = false }: { name: string; title: string; you?: boolean }) {
  return (
    <>
      <span aria-hidden className={cn(chip, you ? "bg-accent text-accent-ink" : "bg-light-text/8 text-light-text/60")}>
        <FeatureIcon name={you ? "briefcase" : "building"} className="h-[18px] w-[18px] md:h-5 md:w-5" />
      </span>
      <span className="min-w-0">
        <span className={cn("block text-[0.875rem] leading-tight", you ? "font-medium" : glassMuted)}>{name}</span>
        <span className="mt-0.5 block truncate font-display text-body leading-tight font-medium tracking-tight md:text-[1.25rem]">{title}</span>
      </span>
    </>
  );
}

/** A question typed to ChatGPT, a pause to think, and the start of its answer. The list goes in as children. */
export function ChatPanel({
  question,
  answer,
  children,
  className,
}: {
  question: string;
  answer: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("p-1.5", glassRimNight, className)}>
      <p className={cn("justify-between py-2.5 !pr-2.5 text-body leading-snug font-medium md:text-body-lg", glassRow, glassSolid)}>
        <span>
          <Typed text={question} />
        </span>
        <span aria-hidden className={cn("grid h-9 w-9 shrink-0 place-items-center rounded-btn bg-accent text-accent-ink", css.send)}>
          <FeatureIcon name="send" className="h-[18px] w-[18px]" />
        </span>
      </p>
      <div className={cn("relative py-3 md:py-4", glassRow)}>
        <svg aria-hidden viewBox="0 0 24 24" className={cn("h-5 w-5 shrink-0 fill-current", css.mark)}>
          <path d={CHATGPT} />
        </svg>
        <span aria-hidden className={cn("absolute left-11 flex gap-1.5 xl:left-12", css.dots)}>
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-2 w-2 rounded-full bg-light-text" style={vars({ "--i": i })} />
          ))}
        </span>
        <span className={cn("font-medium", css.said)}>{answer}</span>
      </div>
      {children}
    </div>
  );
}
