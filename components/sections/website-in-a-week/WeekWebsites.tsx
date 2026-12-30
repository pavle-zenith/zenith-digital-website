"use client";

import { useState } from "react";

import { ProjectReel, ReelButton, type ReelItem } from "@/components/ui/ProjectReel";
import { Section } from "@/components/ui/Section";

/**
 * Two rows of client websites drifting past, one each way (owner, 30 Dec 2026),
 * in the slider the audit's thank-you page and /partner-showcase use. The copy
 * comes in as a prop, so the page's whole content file stays out of the browser.
 */
export function WeekWebsites({
  data,
}: {
  data: { heading: string; label: string; controls: { play: string; pause: string }; rows: ReelItem[][] };
}) {
  const [paused, setPaused] = useState(false);

  return (
    <Section tone="light" frameClassName="!py-16 md:!py-24">
      <div className="flex items-center justify-between gap-6">
        <h2 className="font-display text-h2 font-medium tracking-tight text-balance">{data.heading}</h2>
        <ReelButton paused={paused} onClick={() => setPaused((p) => !p)} labels={data.controls} />
      </div>
      <ProjectReel rows={data.rows} paused={paused} label={data.label} className="mt-8" />
    </Section>
  );
}
