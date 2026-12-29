import Image from "next/image";

import { cn } from "@/lib/utils";

/**
 * The audit page's card: a mountain photo with one frosted panel over it that
 * acts out what the card says, then the heading and a muted line underneath,
 * straight on the page (owner's reference, 28 Dec 2026).
 *
 * The panel sits in the middle of the photo (owner, 28 Dec 2026); the photos
 * are cropped with the summit high, so it still shows above. The photo keeps
 * its shape and only grows if a long address makes the panel taller
 * (`overflow-clip`, not `hidden`, is what allows that).
 */
export function ShowcaseCard({
  image,
  position,
  title,
  body,
  children,
}: {
  image: string;
  /** Tailwind object-position, to keep the summit in view on narrow crops. */
  position?: string;
  title: React.ReactNode;
  body: React.ReactNode;
  /** One or more <Glass> panels. */
  children: React.ReactNode;
}) {
  return (
    <article className="type-card min-w-0">
      <div className="relative isolate flex aspect-[6/5] flex-col items-center justify-center overflow-clip rounded-card bg-light-surface p-4 sm:aspect-[3/2] sm:p-5 md:aspect-square lg:aspect-[3/2]">
        <Image
          src={image}
          alt=""
          fill
          sizes="(min-width: 1440px) 660px, (min-width: 768px) 48vw, 100vw"
          className={cn("-z-10 object-cover", position)}
        />
        <div className="type-card flex w-full max-w-[23.5rem] flex-col items-center gap-2 text-light-text md:max-xl:text-[0.875rem] xl:max-w-[25.5rem]">
          {children}
        </div>
      </div>
      <h3 className="mt-4 font-display text-h3 font-medium tracking-tight md:mt-6">{title}</h3>
      <p className="mt-1.5 max-w-[66ch] text-light-muted sm:mt-2">{body}</p>
    </article>
  );
}

/**
 * The homepage's glass: whiter, with a soft 3px rim of half-clear white around the
 * fill in place of the hairline (owner, 28 Dec 2026). Over a night photo use
 * `glassRimNight`, which lifts the dark behind it: white over near-black is just grey.
 */
const rimBase = "rounded-card border-3 border-white/35 bg-clip-padding backdrop-blur-xl";
export const glassRim = `${rimBase} bg-white/85 backdrop-saturate-150`;
export const glassRimNight = `${rimBase} bg-white/85 backdrop-brightness-[3]`;
/**
 * The same rim over the contour lines (/case-studies). Clearer and barely
 * blurred, so the lines still show through: a full blur would leave plain white.
 */
export const glassRimLines =
  "rounded-card border-3 border-white/60 bg-white/65 bg-clip-padding backdrop-blur-[3px]";

/**
 * The same soft 3px edge on plain white, where a white rim wouldn't show: the
 * website fields (owner, 28 Dec 2026: "too thin").
 */
export const softRim = "border-3 border-light-text/10 bg-clip-padding focus-within:border-light-text/25";

/** Frosted white over a photo. Text on it is ink, or `glassMuted`: light-muted is too pale here. */
export function Glass({
  className,
  rim = false,
  children,
}: {
  className?: string;
  /** The homepage's softer, thicker edge. */
  rim?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        rim ? glassRim : "rounded-card border border-white/60 bg-white/70 backdrop-blur-xl backdrop-saturate-150",
        className,
      )}
    >
      {children}
    </div>
  );
}

export const glassMuted = "text-light-text/75";

/** The one solid row in a panel: the thing to look at. */
export const glassSolid = "rounded-btn bg-white";

/** Every row in a panel, so icons, dots and text line up from card to card. */
export const glassRow = "flex items-center gap-2.5 px-3 xl:gap-3 xl:px-3.5";
