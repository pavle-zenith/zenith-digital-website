import Image from "next/image";
import Link from "next/link";

import { keepLast } from "@/components/sections/free-audit/keepLast";
import { glassMuted, glassRimNight, glassRow, glassSolid } from "@/components/sections/free-audit/ShowcaseCard";
import { Button } from "@/components/ui/Button";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { PlayInView } from "@/components/ui/PlayInView";
import { Section } from "@/components/ui/Section";
import { VerifiedCheck } from "@/components/ui/VerifiedCheck";
import { money } from "@/components/ui/money";
import { GUARANTEE_ID, searchAscent } from "@/content/search-ascent";
import type { CtaLink } from "@/lib/types";
import { cn } from "@/lib/utils";

/**
 * The guarantee, last thing before the questions: one inset card on snow at
 * dusk, built like the audit page's "Audit performed by Zenith Digital"
 * (AuditBy.tsx; owner, 30 Dec 2026). The window beside it shows the case where
 * we miss, because that's what the guarantee is for: two searches on page one,
 * so the next month costs nothing. What counts as a result is always said right
 * under the heading, never only in the terms. How it works step by step is in
 * the questions below.
 */
export function PageOneGuarantee() {
  const { check, ...copy } = searchAscent.guarantee;
  return (
    <GuaranteeCard {...copy}>
      <div role="img" aria-label={check.alt} className={cn("tone-light p-1.5 text-light-text", glassRimNight, "bg-white/90! backdrop-saturate-50")}>
        <p className="flex items-baseline justify-between gap-3 px-3 pt-2.5 pb-3 font-display font-medium md:text-body-lg xl:px-3.5">
          {check.title}
          <span className={cn("font-sans text-[0.875rem] font-normal", glassMuted)}>{check.example}</span>
        </p>
        <ul className="grid gap-1.5">
          {check.rows.map(({ search, page }, i) => (
            <li key={search} className={cn("min-h-13 justify-between", glassRow, glassSolid)} style={come(i)}>
              <span className="flex min-w-0 items-center gap-2.5">
                <FeatureIcon name="search" className="h-4 w-4 shrink-0 text-light-text/60 max-sm:hidden" />
                <span className="truncate">{search}</span>
              </span>
              <span className={cn("flex items-center gap-2 whitespace-nowrap", page === 1 ? "font-medium" : glassMuted)}>
                Page {page}
                {page === 1 ? <VerifiedCheck className="text-positive-ink" /> : <span className="w-[18px]" />}
              </span>
            </li>
          ))}
        </ul>
        <p className={cn("px-3 py-3 text-[0.875rem] leading-tight xl:px-3.5", glassMuted)}>{check.more}</p>
        <div className="flex items-center justify-between gap-4 rounded-btn bg-accent px-3 py-4 text-accent-ink xl:px-3.5" style={come(check.rows.length + 1)}>
          <span>
            <span className="block font-medium">{check.next}</span>
            <span className="block text-[0.875rem] text-white/80">{check.why}</span>
          </span>
          <span className="flex items-baseline gap-3 font-display font-medium">
            <s className="text-body-lg text-white/70">{money(check.price)}</s>
            <span className="text-[2.25rem] leading-none tracking-tight md:text-[2.75rem]">{money(check.free)}</span>
          </span>
        </div>
      </div>
    </GuaranteeCard>
  );
}

/** When a row of the window comes in. */
export const come = (at: number) => ({ animation: `wf-rise .5s var(--ease-morph) ${0.2 + at * 0.3}s both` });

/** The card itself: the promise on the left, and a window that shows it on the right. Also on /services/website-in-a-week. */
export function GuaranteeCard({
  heading,
  line,
  cta,
  image,
  terms,
  children,
}: {
  heading: string[];
  line: string;
  cta: CtaLink;
  image: string;
  terms: { text: string; label: string; href: string };
  children: React.ReactNode;
}) {
  return (
    <Section id={GUARANTEE_ID} tone="light" className="scroll-mt-16" frameClassName="!py-16 md:!py-24">
      <div className="tone-dark relative isolate grid grid-cols-1 overflow-hidden rounded-card bg-bg text-white lg:grid-cols-2">
        <Image src={image} alt="" fill sizes="(min-width: 1440px) 1320px, (min-width: 768px) 100vw, 250vw" className="-z-10 object-cover" />
        {/* Keeps white text readable where the snow catches the light */}
        <div aria-hidden className="absolute inset-0 -z-10 bg-bg/45" />

        <div className="flex flex-col items-start justify-center p-6 pt-9 sm:p-10 lg:py-16 lg:pr-0 lg:pl-14 xl:pl-20">
          <FeatureIcon name="shield" className="-ml-1 h-10 w-10 md:h-12 md:w-12" />
          <h2 className="mt-5 font-display text-h2 font-medium tracking-tight text-balance md:mt-6">
            {heading[0]} <span className="block">{heading[1]}</span>
          </h2>
          <p className="mt-4 max-w-[46ch] text-body font-medium text-white/85 max-sm:leading-normal md:text-body-lg">{keepLast(line)}</p>
          <Button cta={cta} tone="dark" size="lg" className="mt-7 w-full sm:w-auto md:mt-8" />
          <p className="mt-5 max-w-[56ch] text-[0.875rem] leading-normal text-white/80">
            {terms.text}{" "}
            <Link href={terms.href} className="whitespace-nowrap underline decoration-white/40 underline-offset-4 transition hover:decoration-white">
              {terms.label}
            </Link>
          </p>
        </div>

        <div className="flex flex-col justify-center p-3 sm:p-10 lg:py-16 lg:pr-14 lg:pl-10 xl:pr-20 xl:pl-14">
          <PlayInView threshold={0.4}>
            {children}
          </PlayInView>
        </div>
      </div>
    </Section>
  );
}
