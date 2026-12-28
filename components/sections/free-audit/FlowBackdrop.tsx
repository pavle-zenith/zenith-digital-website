import Image from "next/image";

import { PeakVideo } from "@/components/ui/PeakVideo";
import { auditHero } from "@/content/free-website-audit";
import { cn } from "@/lib/utils";

/**
 * The mountain behind steps 2 and 3, fading to white at its top and bottom:
 * behind the form on step 2, rising under the portrait on step 3. Full-bleed
 * behind the frame, like the landing hero's. It is each page's largest
 * paint, so the still loads first.
 *
 * Step 2 is the landing hero's mountain with the cloud moving over it (owner,
 * 28 Dec 2026); whoever comes from the hero already has the video. Step 3
 * keeps the still picture.
 */
export function FlowBackdrop({ step }: { step: "details" | "thanks" }) {
  const moving = step === "details";
  const position = moving ? "object-[50%_30%]" : "object-[44%_30%]";
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-x-0 -z-10",
        moving
          ? "bottom-0 top-[120px] [mask-image:linear-gradient(transparent_0%,black_34%,black_80%,transparent_100%)]"
          : "bottom-0 h-[clamp(300px,46vw,560px)] [mask-image:linear-gradient(transparent_0%,black_45%,black_70%,transparent_100%)]",
      )}
    >
      <Image
        src={moving ? auditHero.peak.poster : "/textures/zenith-texture.jpg"}
        alt=""
        priority
        fetchPriority="high"
        fill
        sizes="100vw"
        className={cn("object-cover", position)}
      />
      {moving ? <PeakVideo src={auditHero.peak.video} className={position} /> : null}
    </div>
  );
}
