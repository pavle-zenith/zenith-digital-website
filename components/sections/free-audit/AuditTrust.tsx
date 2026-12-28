import Image from "next/image";

import { CtaChecks } from "@/components/sections/CtaChecks";
import { auditHero as c } from "@/content/free-website-audit";
import { cn } from "@/lib/utils";

/** The proof line over the first and the last heading of the landing page. */
export function AuditProof() {
  return (
    <div className="inline-flex items-center gap-3 rounded-card border border-light-border bg-light-surface py-2 pl-2 pr-4 text-left">
      <span className="flex shrink-0 -space-x-2.5">
        {c.proof.avatars.map((src) => (
          <span key={src} className="relative h-8 w-8 overflow-hidden rounded-[6px] ring-2 ring-light-bg">
            <Image src={src} alt="" fill sizes="32px" className="object-cover" />
          </span>
        ))}
      </span>
      <span className="text-[0.875rem] font-medium leading-snug sm:text-body">
        {c.proof.label.map((sentence, i) => (
          <span key={sentence} className="block sm:inline">
            {i > 0 ? " " : null}
            {sentence}
          </span>
        ))}
      </span>
    </div>
  );
}

/**
 * The three promises under the website field: the CTA banner's checks, in ink
 * on white. One row from md; two and one, centred, on phones.
 */
export function AuditChecks({ className }: { className?: string }) {
  return <CtaChecks checks={c.checks} className={cn("justify-center text-left", className)} />;
}
