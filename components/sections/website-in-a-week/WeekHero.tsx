import Image from "next/image";

import { keepLast } from "@/components/sections/free-audit/keepLast";
import { HeroTabs } from "@/components/sections/search-ascent/HeroTabs";
import css from "@/components/sections/search-ascent/hero.module.css";
import { Launched } from "@/components/sections/search-ascent/Launched";
import { vars } from "@/components/sections/search-ascent/SearchPieces";
import { AnswerScene, CheckScene, LiveScene, WriteScene } from "@/components/sections/website-in-a-week/WeekScenes";
import { Button } from "@/components/ui/Button";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { LogoMarquee } from "@/components/ui/LogoMarquee";
import { PeakVideo } from "@/components/ui/PeakVideo";
import { Section } from "@/components/ui/Section";
import { logos } from "@/content/home";
import { HERO_ID, websiteInAWeek } from "@/content/website-in-a-week";
import { cn } from "@/lib/utils";

/**
 * The hero of /services/website-in-a-week, laid out like The Search Ascent's
 * (AscentHero.tsx) with its own picture: one climber who has already planted the
 * flag on a small summit. The window under it goes from the form to the live
 * website. `--head` is how far down the picture the flag's tip is, as a share of
 * its width, so the flag always stands just under the text.
 */
export function WeekHero() {
  const c = websiteInAWeek.hero;
  const { items, ground, ...labels } = websiteInAWeek.tabs;

  return (
    <div id={HERO_ID} className="relative isolate overflow-hidden bg-light-bg">
      <Section tone="light" divide={false} className="!bg-transparent" frameClassName="!pt-9 !pb-0 md:!pt-14">
        <div className="flex flex-col items-center text-center">
          <h1 className="rounded-[6px] border border-light-text/12 bg-white/70 px-3 py-1.5 text-label font-medium tracking-normal whitespace-nowrap sm:px-3.5 sm:py-2">
            {c.h1}
          </h1>
          <p className="mt-5 max-w-[20rem] font-display text-[2rem] leading-[1.12] font-medium tracking-tight text-balance sm:max-w-[52rem] md:text-statement">
            {c.headline.split(/(?<=\.) /).map((sentence) => (
              <span key={sentence} className="sm:block">
                {sentence}{" "}
              </span>
            ))}
          </p>
          <p className="mt-4 max-w-[42rem] text-body-lg text-balance text-light-text md:mt-5">
            {c.line} <span className="font-medium md:block">{keepLast(c.offer)}</span>
          </p>
          <Button cta={c.cta} tone="light" size="lg" className="mt-6 w-full sm:w-auto md:mt-7" />
          <div className="mt-5 flex flex-col items-center gap-x-6 gap-y-3 md:mt-6 md:flex-row">
            <Launched />
            <span aria-hidden className="h-5 w-px bg-light-text/20 max-md:hidden" />
            <a href={c.guarantee.href} className="group inline-flex items-center gap-2 font-display font-medium max-md:min-h-11">
              <FeatureIcon name="shield" className="h-5 w-5 shrink-0" />
              <span className="underline decoration-light-text/25 underline-offset-4 transition group-hover:decoration-light-text">{c.guarantee.label}</span>
            </a>
          </div>
        </div>

        <div className={cn(css.stand, "relative mb-10 md:mb-16")} style={vars({ "--head": 0.193 })}>
          <div aria-hidden className={css.hang}>
            {/* The page's largest paint, so it loads first */}
            <Image
              src={c.still}
              alt=""
              priority
              fetchPriority="high"
              fill
              quality={80}
              sizes="(min-width: 960px) 100vw, (min-width: 768px) 960px, 170vw"
              className="object-cover"
            />
            {/* The flag and the mist move. Above them the sky stays the still's, smooth, with nothing to compress. */}
            <PeakVideo src={c.video} className="[mask-image:linear-gradient(transparent_34%,black_40%)]" />
          </div>
          <HeroTabs
            tabs={items}
            ground={ground}
            labels={{ group: labels.label, example: labels.example, pause: labels.pause, play: labels.play }}
            scenes={[<AnswerScene key="answer" />, <WriteScene key="write" />, <CheckScene key="check" />, <LiveScene key="live" />]}
          />
        </div>

        <LogoMarquee logos={logos.items} caption={websiteInAWeek.trust} className="bg-light-bg" />
      </Section>
    </div>
  );
}
