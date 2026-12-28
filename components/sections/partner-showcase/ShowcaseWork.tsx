"use client";

import { useState } from "react";

import { ProjectReel, ReelButton, type ReelItem } from "@/components/ui/ProjectReel";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { partnerShowcaseUi } from "@/content/partner-showcase";
import { showcaseSrClientLabels, type ShowcaseLang } from "@/content/partner-showcase-sr-labels";

export type { ReelItem };

/**
 * "A sample of what we ship": the proof stats, then two rows of real project
 * screenshots (the same pictures as the project grid further down) drifting
 * in opposite directions, the top row leftwards and the bottom row rightwards.
 * No arrows: nothing to operate on a shared screen.
 *
 * Moving content needs a way to stop it (WCAG 2.2.2), so the control the
 * arrows used to occupy is a pause / play button. Hovering or focusing inside
 * the reel also holds it still, and under reduced motion it never moves.
 *
 * Each row renders its set twice so the -50% marquee loops seamlessly; the
 * second copy is hidden from assistive tech. The loop's duration scales with
 * the row's length (SECONDS_PER_SHOT per picture), so adding projects makes a
 * row longer, never faster. Images are served exactly as the
 * grid serves them, so the browser fetches each once for both sections.
 */
export function ShowcaseWork({
  heading,
  intro,
  stats,
  rows,
  lang = "en",
}: {
  heading: string;
  intro: string;
  stats: string[];
  rows: [ReelItem[], ReelItem[]];
  /** The page's language: the Serbian page (/izrada-sajtova) passes "sr". */
  lang?: ShowcaseLang;
}) {
  const ui = lang === "sr" ? showcaseSrClientLabels : partnerShowcaseUi;
  const siteAlt = (client: string) =>
    lang === "sr" ? showcaseSrClientLabels.siteAlt(client) : `${client} website`;
  const [paused, setPaused] = useState(false);

  return (
    <Section id="work" tone="light" className="doc-anchor" frameClassName="!pt-14 !pb-12 md:!pt-24 md:!pb-16">
      <SectionHeader heading={heading} intro={intro} tone="light" />

      {/* Phones: the stats run the full width, the control sits under them. */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <ul className="flex w-full flex-col divide-y divide-light-border sm:w-auto sm:flex-row sm:flex-wrap sm:items-baseline sm:divide-x sm:divide-y-0">
          {stats.map((chip) => (
            <li
              key={chip}
              className="py-3 font-display font-medium first:pt-0 last:pb-0 sm:px-8 sm:py-0 sm:first:pl-0"
            >
              {chip}
            </li>
          ))}
        </ul>
        <ReelButton
          paused={paused}
          onClick={() => setPaused((p) => !p)}
          labels={{ play: ui.playReel, pause: ui.pauseReel }}
        />
      </div>

      {/* Rule between the stats and the reel. */}
      <div className="frame-bleed mt-6 border-t border-light-border" aria-hidden />

      {/* The reel bleeds to the rails; the rails clip it. */}
      <ProjectReel rows={rows} paused={paused} label={ui.reelLabel} siteAlt={siteAlt} className="mt-6" />
    </Section>
  );
}
