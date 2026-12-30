"use client";

import { keepLast } from "@/components/sections/free-audit/keepLast";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { MorphList } from "@/components/ui/MorphList";
import { MorphStack } from "@/components/ui/Morph";
import { useAutoCycle } from "@/lib/useAutoCycle";
import { pProcess } from "@/content/partnerships";

const CYCLE_MS = 5000;

/**
 * How a white-label build runs — tabbed split (same mechanics as the homepage
 * Audit section): accordion tabs left auto-cycle on a timer (pause on hover,
 * click to jump), and the right panel shows a flat mock graphic per step in
 * the AuditReport register (light cards, mono labels, hairlines, one accent).
 */
export function PartnerProcess() {
  const { active: open, select: setOpen, setPaused } = useAutoCycle(pProcess.steps.length, CYCLE_MS);

  return (
    <Section tone="light" frameClassName="!py-14 md:!py-24">
      <div className="mb-8 max-w-2xl md:mb-12">
        <h2 className="font-display text-h2 font-medium leading-tight tracking-tight text-balance">
          {pProcess.heading}
        </h2>
        <p className="mt-4 text-body-lg md:mt-5 font-medium text-light-muted">
          {keepLast(pProcess.intro)}
        </p>
      </div>

      <div
        className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Accordion tabs — self-contained column (items-start keeps the right
            rule from running past the last row), CTA beneath. */}
        <div>
          <MorphList numbered items={pProcess.steps} open={open} onSelect={setOpen} />

          <div className="mt-8">
            <Button cta={pProcess.cta} tone="light" />
          </div>
        </div>

        {/* Step graphic */}
        <div className="flex min-h-[380px] items-center justify-center rounded-[8px] bg-light-surface p-6 sm:p-10">
          <MorphStack
            active={open}
            className="w-full items-center"
            panelClassName="flex justify-center"
          >
            {pProcess.steps.map((step, i) => (
              <StepArt key={step.title} step={i} />
            ))}
          </MorphStack>
        </div>
      </div>
    </Section>
  );
}

/**
 * Flat mock graphic per step (AuditReport register): light cards, hairlines,
 * mono labels, positive/accent status marks. Purely illustrative.
 */
function StepArt({ step }: { step: number }) {
  switch (step) {
    // 01 — Brief: the partner channel thread with the brief + assets coming
    // in and scope confirmed the next business day.
    case 0:
      return (
        <div className="type-card w-full max-w-md rounded-[8px] border border-light-border bg-light-bg p-6">
          <p className="mb-4 font-mono text-label uppercase track-label text-light-muted">
            Partner channel
          </p>
          <div className="max-w-[85%] rounded-[8px] rounded-tl-none border border-light-border bg-light-surface p-4">
            <p className="text-body font-medium text-light-text">
              Project brief
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {["brief.pdf", "brand-assets.zip", "sitemap.png"].map((f) => (
                <span
                  key={f}
                  className="rounded-full border border-light-border bg-light-bg px-2.5 py-1 font-mono text-[0.75rem] text-light-muted"
                >
                  {f}
                </span>
              ))}
            </div>
          </div>
          <div className="type-card ml-auto mt-3 w-fit max-w-[85%] rounded-[8px] rounded-tr-none bg-accent p-4">
            <p className="text-body text-accent-ink">
              Scope, price, and timeline attached.
            </p>
          </div>
          <p className="mt-4 flex items-center gap-2 text-body text-light-muted">
            <CheckDot /> Confirmed within one{"\u00a0"}business{"\u00a0"}day
          </p>
        </div>
      );

    // 02 — Design direction: a wireframe artboard plus the approval row.
    case 1:
      return (
        <div className="w-full max-w-md">
          <div className="overflow-hidden rounded-[8px] border border-light-border bg-light-bg">
            <div className="flex items-center gap-2 border-b border-light-border px-4 py-3">
              <span className="flex gap-1.5" aria-hidden>
                <i className="h-2 w-2 rounded-full bg-light-border" />
                <i className="h-2 w-2 rounded-full bg-light-border" />
                <i className="h-2 w-2 rounded-full bg-light-border" />
              </span>
              <span className="ml-2 rounded-full bg-light-surface px-3 py-1 font-mono text-[0.75rem] text-light-muted">
                design-direction · v1
              </span>
            </div>
            <div className="p-5">
              <div className="rounded-[6px] bg-accent-subtle p-4">
                <div className="h-3 w-2/3 rounded-full bg-accent/30" />
                <div className="mt-2 h-3 w-2/5 rounded-full bg-accent/20" />
                <div className="mt-4 h-7 w-24 rounded-[4px] bg-accent" />
              </div>
              <div className="mt-3 grid grid-cols-3 gap-3">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="rounded-[6px] border border-light-border p-3"
                  >
                    <div className="h-10 rounded-[4px] bg-light-surface" />
                    <div className="mt-2 h-2 w-full rounded-full bg-light-surface" />
                    <div className="mt-1.5 h-2 w-2/3 rounded-full bg-light-surface" />
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between rounded-[8px] border border-light-border bg-light-bg px-4 py-3">
            <span className="text-body font-medium text-light-text">
              You review it first
            </span>
            <span className="rounded-full bg-positive/10 px-3 py-1 font-mono text-label uppercase track-label text-positive">
              Approved
            </span>
          </div>
        </div>
      );

    // 03 — You present, we stay invisible: the finished site's footer credits
    // the partner's brand, with our involvement nowhere in sight.
    case 2:
      return (
        <div className="w-full max-w-md">
          <div className="overflow-hidden rounded-[8px] border border-light-border bg-light-bg">
            {/* Tail of the client's page above the footer */}
            <div className="p-5">
              <div className="h-2.5 w-1/2 rounded-full bg-light-surface" />
              <div className="mt-2 h-2.5 w-2/3 rounded-full bg-light-surface" />
              <div className="mt-2 h-2.5 w-2/5 rounded-full bg-light-surface" />
            </div>
            {/* Site footer under the partner's brand */}
            <div className="bg-bg p-5">
              <div className="flex items-center justify-between gap-4">
                <span className="font-display text-body-lg font-medium text-white">
                  Your Agency
                </span>
                <span className="flex gap-2" aria-hidden>
                  <i className="h-2 w-10 rounded-full bg-white/20" />
                  <i className="h-2 w-8 rounded-full bg-white/20" />
                  <i className="h-2 w-12 rounded-full bg-white/20" />
                </span>
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                <span className="text-body text-white/60">
                  &copy; Your Agency
                </span>
                <span className="rounded-full bg-white px-3 py-1 font-mono text-[0.75rem] text-bg">
                  Designed by Your Agency
                </span>
              </div>
            </div>
          </div>
          <p className="mt-3 flex items-center gap-2 text-body text-light-muted">
            <EyeOff /> Our name appears nowhere
          </p>
        </div>
      );

    // 04 — Handover: transfer checklist, everything under the partner's brand.
    default:
      return (
        <div className="type-card w-full max-w-md rounded-[8px] border border-light-border bg-light-bg p-6">
          <div className="flex items-center justify-between">
            <p className="font-mono text-label uppercase track-label text-light-muted">
              Handover
            </p>
            <span className="rounded-full bg-positive/10 px-3 py-1 font-mono text-label uppercase track-label text-positive">
              Complete
            </span>
          </div>
          <ul className="mt-5 flex flex-col divide-y divide-light-border">
            {[
              "Site transferred to your account",
              "Documentation included",
              "Your brand on everything",
            ].map((t) => (
              <li
                key={t}
                className="flex items-center gap-3 py-3.5 text-body text-light-text"
              >
                <CheckDot />
                {t}
              </li>
            ))}
          </ul>
        </div>
      );
  }
}

/** Small positive check mark. */
function CheckDot() {
  return (
    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-positive/15 text-positive">
      <svg
        viewBox="0 0 24 24"
        className="h-3 w-3"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M5 13l4 4 10-10" />
      </svg>
    </span>
  );
}

/** Small eye-off mark for the invisible lane. */
function EyeOff() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-3.5 w-3.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" />
      <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
      <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />
      <path d="m2 2 20 20" />
    </svg>
  );
}
