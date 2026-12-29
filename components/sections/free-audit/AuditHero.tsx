import { Section } from "@/components/ui/Section";
import { AuditChecks, AuditProof } from "@/components/sections/free-audit/AuditTrust";
import { AuditDemo } from "@/components/sections/free-audit/demo/AuditDemo";
import { HeroPeak, HeroSlope } from "@/components/sections/free-audit/HeroPeak";
import { SiteField } from "@/components/sections/free-audit/SiteField";
import { LogoMarquee } from "@/components/ui/LogoMarquee";
import { keepLast } from "@/components/sections/free-audit/keepLast";
import { auditHero as c } from "@/content/free-website-audit";
import { logos } from "@/content/home";

/**
 * Landing hero (round 2, 28 Dec 2026). A centred column (the proof line, H1,
 * subhead, the website field, four promises), the mountain with
 * its summits just below it, the example audit overlapping the slope, and the
 * homepage's client logos at its foot.
 *
 * Spacing is the homepage hero's; the long H1 takes the statement size. On a
 * 390 x 844 phone the website field and its button show without scrolling; at 1440 x 900 the top
 * of the audit window shows, so there is a reason to scroll.
 *
 * The subhead is two lines from tablet up. On phones the same words need
 * four, as the homepage's do.
 */
export function AuditHero() {
  return (
    <div className="relative isolate overflow-hidden bg-light-bg">
      <Section
        tone="light"
        divide={false}
        className="bg-transparent"
        frameClassName="!pt-8 !pb-0 md:!pt-16"
      >
        <div className="relative flex flex-col items-center text-center">
          <HeroPeak />

          <AuditProof />

          <h1 className="mt-5 font-display text-[clamp(1.375rem,6.9vw,1.75rem)]/[1.12] font-medium tracking-tight text-balance sm:text-statement md:mt-6">{c.heading}</h1>
          <p className="mt-4 max-w-[52rem] text-body font-medium text-balance text-light-muted max-sm:leading-normal md:mt-5 lg:text-body-lg">
            {c.subhead}
          </p>

          <SiteField idPrefix="hero" formId="audit-form" className="mt-7 md:mt-8" />
          <AuditChecks className="mt-5 md:mt-6" />
        </div>

        <div className="relative mt-32 md:mt-52">
          <AuditDemo />
        </div>

        {/* The homepage's trust bar, as the foot of the hero */}
        <div className="relative mt-10 md:mt-20">
          <HeroSlope />
          <LogoMarquee logos={logos.items} caption={keepLast(logos.caption)} className="max-sm:!py-10" />
        </div>
      </Section>
      {/* The slope fades out just above the logos, so they stand at its foot
          on clean white: solid behind their band, then the fade. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 hidden h-60 bg-linear-to-t from-light-bg from-[42%] to-transparent lg:block"
      />
    </div>
  );
}
