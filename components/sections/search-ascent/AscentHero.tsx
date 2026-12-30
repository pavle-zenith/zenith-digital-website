import Image from "next/image";

import { keepLast } from "@/components/sections/free-audit/keepLast";
import { AdsScene, ChatScene, GoogleScene, WallScene } from "@/components/sections/search-ascent/HeroScenes";
import { HeroTabs } from "@/components/sections/search-ascent/HeroTabs";
import { Launched } from "@/components/sections/search-ascent/Launched";
import { Button } from "@/components/ui/Button";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { LogoMarquee } from "@/components/ui/LogoMarquee";
import { PeakVideo } from "@/components/ui/PeakVideo";
import { Section } from "@/components/ui/Section";
import { logos } from "@/content/home";
import { HERO_ID, searchAscent } from "@/content/search-ascent";
import { cn } from "@/lib/utils";
import css from "./hero.module.css";

/**
 * The hero of /services/website-and-seo (owner's design, 30 Dec 2026): the offer
 * centred on white that melts into a pale sky, a summit with three climbers just
 * under it, and a window that acts out what the money buys. The free audit
 * page's hero is the model: nothing but sky behind the text.
 *
 * The picture hangs from the window (`stand` and `hang` in hero.module.css), so
 * the climbers always stand between the text and the window. A new picture needs
 * new numbers there.
 */
export function AscentHero() {
  const c = searchAscent.hero;
  const { items, ground, ...labels } = searchAscent.tabs;

  return (
    <div id={HERO_ID} className="relative isolate overflow-hidden bg-light-bg">
      <Section tone="light" divide={false} className="!bg-transparent" frameClassName="!pt-9 !pb-0 md:!pt-14">
        <div className="flex flex-col items-center text-center">
          {/* The homepage's label, on a light ground: the <h1> names the service and the big line is a <p>. */}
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
              <span className="text-balance underline decoration-light-text/25 underline-offset-4 transition group-hover:decoration-light-text">{c.guarantee.label}</span>
            </a>
          </div>
        </div>

        <div className={cn(css.stand, "relative mb-10 md:mb-16")}>
          <Backdrop />
          <HeroTabs
            tabs={items}
            ground={ground}
            labels={{ group: labels.label, example: labels.example, pause: labels.pause, play: labels.play }}
            scenes={[<WallScene key="website" />, <AdsScene key="ads" />, <GoogleScene key="google" />, <ChatScene key="chat" />]}
          />
        </div>

        <LogoMarquee logos={logos.items} caption={searchAscent.trust} className="bg-light-bg" />
      </Section>
    </div>
  );
}

function Backdrop() {
  const { still, video } = searchAscent.hero;

  return (
    <div aria-hidden className={css.hang}>
      {/* The page's largest paint, so it loads first */}
      <Image
        src={still}
        alt=""
        priority
        fetchPriority="high"
        fill
        quality={80}
        sizes="(min-width: 960px) 100vw, (min-width: 768px) 960px, 170vw"
        className="object-cover"
      />
      {/* Only the mist moves, so the sky stays the still's: smooth, with nothing to compress */}
      <PeakVideo src={video} className="[mask-image:linear-gradient(transparent_42%,black_50%)]" />
    </div>
  );
}
