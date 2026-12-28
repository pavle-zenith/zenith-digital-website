import { Section } from "@/components/ui/Section";
import { AuditChecks, AuditProof } from "@/components/sections/free-audit/AuditTrust";
import { Filled } from "@/components/sections/free-audit/Filled";
import { HeroPeak } from "@/components/sections/free-audit/HeroPeak";
import { SiteField } from "@/components/sections/free-audit/SiteField";
import { auditClose as c } from "@/content/free-website-audit";

/**
 * Closing section: the hero again in short, so nobody has to scroll back up.
 * Proof line, heading, the website field, the three promises, and the hero's
 * mountain with its whole summit in view, down to the footer's edge. Centred like
 * the hero, the one heading below it that doesn't start on the left edge
 * (owner, 28 Dec 2026).
 */
export function AuditClose() {
  return (
    <div className="relative isolate overflow-hidden bg-light-bg">
      <Section
        tone="light"
        className="bg-transparent"
        frameClassName="!pt-10 !pb-[clamp(220px,30vw,560px)] md:!pt-20"
      >
        <div className="relative flex flex-col items-center text-center">
          <HeroPeak closing />
          <AuditProof />
          <h2 className="mt-5 max-w-[22ch] font-display text-h2 font-medium tracking-tight text-balance md:mt-6">
            <Filled text={c.heading} />
          </h2>
          <SiteField idPrefix="close" className="mt-6 md:mt-8" />
          <AuditChecks className="mt-5 md:mt-6" />
        </div>
      </Section>
    </div>
  );
}
