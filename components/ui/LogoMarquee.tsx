import Image from "next/image";
import type { Tone } from "@/lib/types";
import { cn, servesRaw } from "@/lib/utils";

type Logo = {
  src: string;
  alt: string;
  /** In pixels, to balance it against the others by eye. */
  height: number;
};

/**
 * Infinite logo marquee band. Logos scroll continuously, each at the height that
 * balances it with the rest, and fade in/out to white on both edges. The band bleeds to the frame's
 * side rails (frame-bleed) and its top/bottom hairlines run the full frame width, so
 * it "connects" to the main frame rules. Pauses under prefers-reduced-motion.
 */
export function LogoMarquee({
  logos,
  caption,
  tone = "light",
  className,
}: {
  logos: Logo[];
  /** One line beside the logos. A link has to be a phrasing element. */
  caption?: React.ReactNode;
  /** `dark` for a dark ground: the same logo files, turned solid white. */
  tone?: Tone;
  /** For the row itself, e.g. tighter padding. */
  className?: string;
}) {
  // Duplicate the set so the -50% translate loops seamlessly.
  const track = [...logos, ...logos];

  return (
    // Top rule only — whatever follows (featured grid, section divide) owns
    // the bottom separator, so bands never stack into a double hairline.
    <div className={cn("frame-bleed border-t", tone === "dark" ? "border-border" : "border-light-border")}>
      {/* Single cell: caption and logos share one row, divided by the marquee mask. */}
      <div
        className={cn(
          "flex flex-col items-center gap-5 px-[clamp(20px,4vw,64px)] py-8 sm:gap-6 lg:flex-row lg:gap-10",
          className,
        )}
      >
        {caption ? (
          <p
            className={cn(
              "shrink-0 font-display text-body font-medium max-lg:text-center max-lg:text-balance",
              tone === "dark" ? "text-white" : "text-light-muted",
            )}
          >
            {caption}
          </p>
        ) : null}
        <div
          className="relative w-full overflow-hidden"
          style={{
            maskImage:
              "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
          }}
        >
          {/* The space is on each logo, not between them, so half the track is
              exactly one set and the loop has no jump. Phones: a tenth smaller
              and closer together. */}
          <div className="flex w-max animate-marquee items-center max-sm:[--logo:.9]">
            {track.map((logo, i) => (
              <div key={i} className="mr-9 flex h-6 shrink-0 items-center sm:mr-16 sm:h-8">
                <Image
                  src={logo.src}
                  unoptimized={servesRaw(logo.src)}
                  alt={i < logos.length ? logo.alt : ""}
                  width={140}
                  height={32}
                  // Inline, not a class: without it a logo falls back to 32px and towers over the rest.
                  style={{ width: "auto", height: `calc(var(--logo, 1) * ${logo.height}px)` }}
                  className={cn(
                    "max-w-none object-contain transition hover:opacity-100",
                    tone === "dark" ? "opacity-85 brightness-0 invert" : "opacity-70",
                  )}
                  aria-hidden={i >= logos.length}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
