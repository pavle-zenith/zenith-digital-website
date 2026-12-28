import Image from "next/image";

import { VerifiedCheck } from "@/components/ui/VerifiedCheck";
import { auditBy } from "@/content/free-website-audit";
import { cn } from "@/lib/utils";

/**
 * Pavle on the audit pages: small photo, name with the verified tick, role.
 * `dark` sits on a photo at night, `light` on white glass.
 */
export function AuditPerson({ tone, className }: { tone: "dark" | "light"; className?: string }) {
  const { person } = auditBy;
  const ink = tone === "dark" ? "text-white" : "text-light-text";
  return (
    <div className={cn("flex items-center gap-3.5", className)}>
      <Image
        src={person.photo}
        alt=""
        width={52}
        height={52}
        className="h-13 w-13 shrink-0 rounded-btn border-2 border-white object-cover"
      />
      <p className="leading-snug">
        <span className={cn("flex items-center gap-1.5 font-medium", ink)}>
          {person.name}
          <VerifiedCheck className={ink} />
        </span>
        <span className={cn("mt-0.5 block", tone === "dark" ? "text-white/80" : "text-light-text/75")}>{person.role}</span>
      </p>
    </div>
  );
}
