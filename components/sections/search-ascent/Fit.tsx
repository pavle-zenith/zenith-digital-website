import Image from "next/image";

import { keepLast } from "@/components/sections/free-audit/keepLast";
import { glassRimNight, glassRow, glassSolid } from "@/components/sections/free-audit/ShowcaseCard";
import { chip, vars } from "@/components/sections/search-ascent/SearchPieces";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { XMark } from "@/components/ui/FitTable";
import { PlayInView } from "@/components/ui/PlayInView";
import { Section } from "@/components/ui/Section";
import { VerifiedCheck } from "@/components/ui/VerifiedCheck";
import { searchAscent } from "@/content/search-ascent";
import { cn } from "@/lib/utils";
import css from "./fit.module.css";

/** Side by side, both windows are as tall as each other, and so are their five rows. */
const panel = "flex h-full flex-col p-1.5";
const title = "flex min-h-14 items-center px-3 font-display text-body-lg font-medium md:min-h-16 xl:px-3.5";
const list = "grid grow gap-1.5 lg:auto-rows-fr";
const row = cn("min-h-[4.25rem] gap-3 py-3 md:gap-3.5", glassRow);

/**
 * Who it's for and who it isn't, as two of the page's glass windows on dark
 * snow (owner, 30 Dec 2026: centred, like the industry pages' boxes but
 * better). The good fit is the bright one and gets ticked off as you reach it.
 * The other is dark glass with dashed rows, and says where to go instead.
 */
export function Fit({ data = searchAscent.fit }: { data?: typeof searchAscent.fit }) {
  const { heading, image, good, not } = data;
  return (
    <div className="relative isolate overflow-hidden bg-light-bg">
      <div aria-hidden className="absolute inset-0 -z-10 mx-auto max-w-site bg-night">
        <Image src={image} alt="" fill sizes="(max-width: 767px) 300vw, 1440px" className="object-cover" />
      </div>
      <Section tone="dark" className="!bg-transparent" frameClassName="!py-16 md:!py-24">
        <h2 className="text-center font-display text-statement font-medium tracking-tight text-balance">{heading}</h2>

        <div className="mx-auto mt-8 grid max-w-[72rem] gap-4 md:mt-12 lg:grid-cols-2 lg:gap-5">
          <PlayInView threshold={0.35}>
            <div className={cn("tone-light text-light-text", panel, glassRimNight, "bg-white/90! backdrop-saturate-50")}>
              <h3 className={title}>{good.label}</h3>
              <ul className={list}>
                {good.points.map(({ icon, text }, i) => (
                  <li key={text} className={cn(row, glassSolid)}>
                    <span className={cn(chip, "bg-light-text/8")}>
                      <FeatureIcon name={icon} className="h-[18px] w-[18px] md:h-5 md:w-5" />
                    </span>
                    <span className="min-w-0 grow leading-snug font-medium">{keepLast(text)}</span>
                    <span className={css.tick} style={vars({ "--i": i })}>
                      <VerifiedCheck className="h-5! w-5! text-positive-ink" />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </PlayInView>

          <div className={cn("rounded-card border-3 border-white/15 bg-white/10 bg-clip-padding text-white backdrop-blur-xl", panel)}>
            <h3 className={title}>{not.label}</h3>
            <ul className={list}>
              {not.points.map(({ text, instead }) => (
                <li key={text} className={cn(row, "rounded-btn border border-dashed border-white/25")}>
                  <span className={cn(chip, "bg-white/10 text-white/80")}>
                    <XMark />
                  </span>
                  <span className="min-w-0 leading-snug">
                    <span className="block">{keepLast(text)}</span>
                    {instead ? <span className="mt-0.5 block text-[0.875rem] text-white/75">{keepLast(instead)}</span> : null}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
    </div>
  );
}
