import Image from "next/image";

import { glassMuted, glassRimNight, glassRow, glassSolid } from "@/components/sections/free-audit/ShowcaseCard";
import { Gap, whiter, Window } from "@/components/sections/search-ascent/BuyersSearching";
import css from "@/components/sections/search-ascent/hero.module.css";
import { chip, GoogleBar, vars } from "@/components/sections/search-ascent/SearchPieces";
import { Button } from "@/components/ui/Button";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { Section } from "@/components/ui/Section";
import { VerifiedCheck } from "@/components/ui/VerifiedCheck";
import { websiteInAWeek } from "@/content/website-in-a-week";
import { cn } from "@/lib/utils";

/**
 * The problem, twice, over mountain chains at night: someone looks you up, finds
 * no website or an old one, and calls somebody else (owner, 30 Dec 2026, after
 * the big problem section on The Search Ascent's page). Same windows, rows and
 * timing as BuyersSearching.tsx. Both are made up, so both say "Example".
 */
export function LookedUp() {
  const c = websiteInAWeek.looked;
  const { google, website, rival } = c;

  return (
    <div className="relative isolate overflow-hidden bg-light-bg">
      <div aria-hidden className="absolute inset-0 -z-10 mx-auto max-w-site bg-bg">
        <Image src={c.image} alt="" fill sizes="(max-width: 767px) 300vw, 1728px" className="object-cover object-bottom" />
        <div className="absolute inset-0 bg-linear-to-b from-bg via-bg/10 via-40% to-bg" />
      </div>
      <Section tone="dark" className="!bg-transparent" frameClassName="!py-16 md:!py-24">
        <h2 className="mx-auto max-w-[56rem] text-center font-display text-statement font-medium tracking-tight text-balance">
          {c.heading[0]} <span className="block text-text-muted">{c.heading[1]}</span>
        </h2>
        <p className="mx-auto mt-3 max-w-[36rem] text-center text-body-lg text-balance text-text/80 md:mt-4">{c.line}</p>

        <div className="mx-auto mt-8 grid max-w-[72rem] gap-8 md:mt-12 lg:grid-cols-2 lg:gap-5">
          <Window title={google.title} example={c.example} sent="0.1s">
            <div className={cn("flex grow flex-col p-1.5", glassRimNight, whiter)}>
              <GoogleBar query={google.query} className="md:min-h-14" />
              <div className={cn("grow gap-3 py-3 md:gap-3.5 md:py-4", glassRow, css.listed)} style={vars({ "--i": 0 })}>
                <span className={cn(chip, "bg-accent text-accent-ink")}>
                  <FeatureIcon name="briefcase" className="h-5 w-5" />
                </span>
                <span>
                  <span className="block font-display text-[1.25rem] leading-tight font-medium tracking-tight">{google.name}</span>
                  <span className={cn("mt-0.5 block text-[0.875rem] leading-tight", glassMuted)}>{google.kind}</span>
                </span>
              </div>
              <Facts rows={google.rows} from={1} />
              <Gap turn={5}>{google.gap}</Gap>
              <Rival {...rival} turn={7} />
            </div>
          </Window>

          <Window title={website.title} example={c.example} sent="1.2s">
            <div className={cn("flex grow flex-col p-1.5", glassRimNight, whiter)}>
              <p className={cn("min-h-[3.25rem] gap-2.5 text-body font-medium md:min-h-14 md:text-body-lg", glassRow, glassSolid)}>
                <FeatureIcon name="globe" className="h-[18px] w-[18px] shrink-0" />
                {website.address}
              </p>
              {/* An old homepage: a serif, a frame and a grey button nobody has touched for years */}
              <div className={cn("my-1.5 flex grow flex-col items-center justify-center gap-1.5 rounded-btn border border-light-text/15 bg-[#e9e6dc] px-4 py-4 text-center text-[#5b574a]", css.listed)} style={vars({ "--i": 0 })}>
                <span className="font-[Georgia,serif] text-[1.125rem] leading-tight md:text-[1.375rem]">{website.headline}</span>
                <span className="rounded-[2px] border border-[#a9a493] bg-[#d6d2c4] px-2.5 py-1 font-[Georgia,serif] text-[0.875rem] leading-tight">{website.soon}</span>
              </div>
              <Facts rows={website.rows} from={1} />
              <Gap turn={5}>{website.gap}</Gap>
              <Rival {...rival} turn={7} />
            </div>
          </Window>
        </div>

        <div className="mt-8 flex justify-center md:mt-12">
          <Button cta={c.cta} tone="dark" />
        </div>
      </Section>
    </div>
  );
}

function Facts({ rows, from }: { rows: { icon: string; what: string; state: string; ok?: boolean }[]; from: number }) {
  return (
    <ul className="grid gap-1.5">
      {rows.map(({ icon, what, state, ok }, i) => (
        <li key={what} className={cn("min-h-12 justify-between", glassRow, glassSolid, css.listed)} style={vars({ "--i": from + i })}>
          <span className="flex items-center gap-2.5">
            <FeatureIcon name={icon} className="h-[18px] w-[18px] shrink-0 text-light-text/60" />
            {what}
          </span>
          <span className={cn("flex items-center gap-2 font-medium whitespace-nowrap", !ok && "text-negative-ink")}>
            {state}
            {ok ? <VerifiedCheck className="text-positive-ink" /> : null}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Who ends up with it. */
function Rival({ name, gets, turn }: { name: string; gets: string; turn: number }) {
  return (
    <p className={cn("gap-3 border border-negative py-2 md:gap-3.5", glassRow, glassSolid, css.listed)} style={vars({ "--i": turn })}>
      <span className={cn(chip, "bg-negative/10 text-negative-ink")}>
        <FeatureIcon name="building" className="h-5 w-5" />
      </span>
      <span className="font-display text-body font-medium">{name}</span>
      <span className="ml-auto pr-1 font-medium text-negative-ink">{gets}</span>
    </p>
  );
}
