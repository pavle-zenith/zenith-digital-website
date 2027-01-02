import Image from "next/image";

import { cn } from "@/lib/utils";

/**
 * Topographic contour lines behind glass cards (owner, 29 Dec 2026: simpler than
 * a mountain photo behind a long list). They run from rail to rail, never the
 * full screen. The drawing is one screen tall and holds still while the content
 * travels over it, so there is no seam however long the page is. Sections inside
 * need a clear background (`!bg-transparent`).
 *
 * `summit` puts the pale mountain over the top of them, fading down into the
 * lines: the blog's pages open on the mountain and read on over its map. Its
 * value is the picture's height, as Tailwind classes.
 */
export function ContourGround({
  drawing = "/home/contour-dark-lines.svg",
  summit,
  children,
}: {
  drawing?: string;
  summit?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative isolate bg-light-bg">
      {/* px-px leaves the rails themselves clear. overflow-clip, not hidden: a hidden
          box would stop the drawing sticking. */}
      <div aria-hidden className="absolute inset-0 -z-10 mx-auto max-w-site overflow-clip px-px">
        <div className="sticky top-0 h-lvh bg-light-border">
          <Image src={drawing} alt="" fill sizes="(min-width: 1440px) 1440px, 100vw" className="object-cover" />
        </div>
        {summit ? (
          <div
            className={cn(
              "route-ranges-sky absolute inset-x-px top-0 [mask-image:linear-gradient(#000_62%,transparent)]",
              summit,
            )}
          >
            {/* The largest paint on the page: load it first. */}
            <Image
              src="/search-ascent/route-ranges.webp"
              priority
              alt=""
              width={2600}
              height={1114}
              sizes="(min-width: 1440px) 1440px, (min-width: 768px) 110vw, 220vw"
              className="absolute inset-x-0 bottom-0 h-[82%] w-full object-cover object-[72%_0%] [mask-image:linear-gradient(transparent,#000_16%)]"
            />
            {/* Morning light: ink text stands on it, and it meets the white nav softly. */}
            <div className="absolute inset-0 bg-light-bg/35" />
          </div>
        ) : null}
      </div>
      {children}
    </div>
  );
}
