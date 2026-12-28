import Image from "next/image";

import { PeakVideo } from "@/components/ui/PeakVideo";
import { auditHero } from "@/content/free-website-audit";
import { cn } from "@/lib/utils";

/**
 * The mountain's lower slope behind the last of the audit window, fading out
 * at the logos, for screens where the window is too tall for the picture
 * above to reach them. The same poster, still, cropped to its foot.
 */
export function HeroSlope() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute bottom-full left-1/2 -z-10 h-[420px] w-screen -translate-x-1/2 [mask-image:linear-gradient(180deg,transparent_0%,black_45%,black_72%,transparent_100%)] md:h-[560px] lg:hidden"
    >
      <Image src={auditHero.peak.poster} alt="" fill sizes="(min-width: 768px) 170vw, 100vw" className="object-cover object-bottom" />
    </div>
  );
}

/**
 * The hero's mountain, with cloud drifting over it. It hangs from the bottom
 * of the text column (the parent), so the summit lands just under the
 * promises however tall the text is. `--peak-w` is the picture's width; its
 * summit is a third of the way down a 4:3 frame, so 0.2514 of that width.
 * It is wider than the screen at every size, so the summits stand well clear
 * of the audit window and, from lg, the slope reaches down to the logos
 * (AuditHero finishes the fade there; HeroSlope does it below lg). The cloud is thinned behind the text
 * column so the muted subhead keeps 4.5:1, video frames included.
 *
 * The poster is the largest paint and loads first; PeakVideo puts the cloud on
 * top of it afterwards.
 *
 * `closing` is the same mountain under the last section: a little smaller, so
 * the whole summit shows, with a clean edge on the footer instead of a fade.
 */
export function HeroPeak({ closing = false }: { closing?: boolean }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute left-1/2 top-full -z-10 aspect-[4/3] w-(--peak-w) -translate-x-1/2 [margin-top:calc(var(--peak-w)*-0.2514+var(--peak-gap))]",
        closing
          ? "[--peak-gap:28px] [--peak-w:220vw] [mask-image:linear-gradient(180deg,transparent_0%,rgb(0_0_0/0.35)_25%,black_34%)] md:[--peak-gap:36px] md:[--peak-w:140vw] lg:[--peak-w:max(100vw,1440px)]"
          : "[--peak-gap:20px] [--peak-w:260vw] [mask-image:linear-gradient(180deg,transparent_0%,rgb(0_0_0/0.35)_25%,black_34%,black_78%,transparent_100%)] md:[--peak-gap:24px] md:[--peak-w:170vw] lg:[--peak-w:max(125vw,1800px)] lg:[mask-image:linear-gradient(180deg,transparent_0%,rgb(0_0_0/0.35)_25%,black_34%,black_90%,transparent_100%)]",
      )}
    >
      <Image
        src={auditHero.peak.poster}
        alt=""
        priority={!closing}
        fetchPriority={closing ? undefined : "high"}
        fill
        // Phones ask for less than they show: it is soft cloud, and it is the
        // largest paint on a phone connection. The closing one asks for the
        // same file, so it's already there.
        sizes="(min-width: 1440px) 125vw, (min-width: 1024px) 1800px, (min-width: 768px) 170vw, 100vw"
        className="object-cover"
      />
      <PeakVideo src={auditHero.peak.video} />
    </div>
  );
}
