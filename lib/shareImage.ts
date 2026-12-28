import fs from "node:fs";
import path from "node:path";

/**
 * Share images for pages that set their own `openGraph` / `twitter` metadata.
 * A page-level `openGraph` object replaces the layout's whole object, and the
 * root's file-based opengraph-image.jpg goes with it, so a page that only
 * wants its own title has to restate the image.
 *
 * The general one is the same file and alt text as app/opengraph-image.* and
 * app/twitter-image.*. The free audit and the call have their own (owner,
 * 28 Dec 2026).
 *
 * LinkedIn, Facebook and WhatsApp keep a picture by its address, so change
 * VERSION whenever one of these files changes.
 */
const VERSION = "20261228";

function shareImages(alt: string, og: string, twitter = og) {
  const base = { width: 1200, height: 630, type: "image/jpeg", alt };
  return {
    openGraph: [{ url: `${og}?v=${VERSION}`, ...base }],
    twitter: [{ url: `${twitter}?v=${VERSION}`, ...base }],
  };
}

export const defaultShareImages = shareImages(readAlt(), "/opengraph-image.jpg", "/twitter-image.jpg");

export const auditShareImages = shareImages(
  "Zenith Digital: free website SEO and performance audit for your business. An example audit with scores for SEO, AI search, speed and conversion.",
  "/share/free-website-audit.jpg",
);

export const callShareImages = shareImages(
  "Zenith Digital: book a free 20-minute website call. A calendar with times to pick, and a same-day proposal.",
  "/share/book-a-call.jpg",
);

function readAlt(): string {
  try {
    return fs.readFileSync(path.join(process.cwd(), "app/opengraph-image.alt.txt"), "utf8").trim();
  } catch {
    return "Zenith Digital";
  }
}
