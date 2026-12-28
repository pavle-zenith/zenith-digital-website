import { auditHero } from "@/content/free-website-audit";
import { hero } from "@/content/home";

/**
 * The site's two calls to action, in the free audit page's design (owner,
 * 28 Dec 2026):
 *
 *  - ClosingCta ends a page: centred over the drifting-cloud mountain.
 *  - CtaBanner sits between two sections: a wide mountain with the Wix badges.
 *
 * Each page keeps its own heading, line and buttons in its own content file.
 * What they all share is here.
 */

/** The promises under a button. What they say depends on where it leads. */
export const callChecks = ["No obligation", "Same-day proposal", "Fixed price"];
export const auditChecks = auditHero.checks;

export function checksFor(href: string) {
  return href.startsWith("/free-website-audit") ? auditChecks : callChecks;
}

/** The badges along the top of a banner. */
export const ctaMarks = hero.certifications;

/** The banner's pictures. AI-generated: never caption them as a real place. */
export const ctaScenes = {
  /** One lit summit at night. */
  peak: {
    image: "/home/peak-night.webp",
    imageClassName: "object-[18%_50%] md:object-[50%_38%]",
    night: true,
    darkFoot: false,
  },
  /** A long range at dusk, for a page that already has the other. */
  range: { image: "/free-audit/range-dusk.webp", imageClassName: "", night: false, darkFoot: true },
};
export type CtaScene = keyof typeof ctaScenes;
