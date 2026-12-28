import { keepLast } from "@/components/sections/free-audit/keepLast";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import type { CtaData } from "@/components/sections/CtaBanner";
import { CtaChecks } from "@/components/sections/CtaChecks";
import { HeroPeak } from "@/components/sections/free-audit/HeroPeak";
import { checksFor } from "@/content/cta";
import type { CtaLink } from "@/lib/types";

/**
 * The call to action that ends a page, after the free audit page's closing
 * section, with the same mountain and drifting cloud (owner, 28 Dec 2026):
 * heading, one line, the button or two and the promises, centred in the sky.
 * Between two sections, use CtaBanner.
 */
export function ClosingCta({ data }: { data: CtaData & { cta: CtaLink } }) {
  return (
    <div className="relative isolate overflow-hidden bg-light-bg">
      <Section
        tone="light"
        className="!bg-transparent"
        frameClassName="!pt-14 !pb-[clamp(220px,30vw,560px)] md:!pt-24"
      >
        <div className="relative flex flex-col items-center text-center">
          <HeroPeak closing />
          <h2 className="max-w-4xl font-display text-h2 font-medium leading-tight tracking-tight text-balance">
            {[data.heading].flat().join(" ")}
          </h2>
          <p className="mt-3 max-w-[34rem] text-body-lg font-medium text-balance text-light-text/80 [overflow-wrap:anywhere] md:mt-4">
            {keepLast(data.paragraph)}
          </p>
          <div className="mt-6 flex w-full flex-col items-center justify-center gap-3 sm:flex-row md:mt-8">
            <Button cta={data.cta} tone="light" />
            {data.ctaSecondary ? (
              <Button cta={{ ...data.ctaSecondary, variant: "secondary" }} tone="light" className="bg-light-bg" />
            ) : null}
          </div>
          <CtaChecks checks={data.checks ?? checksFor(data.cta.href)} className="mt-5 justify-center md:mt-6" />
        </div>
      </Section>
    </div>
  );
}
