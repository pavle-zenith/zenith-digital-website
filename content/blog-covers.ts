/**
 * Blog cover art convention (owner-supplied, 27 Aug 2026).
 *
 * REDRAWN 2 JAN 2027 (owner approved): every cover now has a night mountain
 * behind it, with the title top left, the wordmark top right, and one picture
 * running off the bottom edge, flush with both. Pictures are our own client
 * sites or drawings, never stock photos and never our Search Console numbers.
 * The editable versions are on the "Zenith Digital blog covers" canvas in
 * Claude Design.
 *
 * Covers live in the repo, not in Sanity: the Sanity MCP tooling cannot
 * upload image binaries. A scheduled post goes live on its own (the blog
 * route has `dynamicParams = true` and revalidates hourly), but its cover
 * only exists once a deploy carries the files and this registration. So
 * covers ship in a deploy BEFORE the post's publishedAt, never after.
 *
 * Files, per post slug:
 *   public/blog/{slug}/thumb.webp         1600x1000 (16:10), shown on the site: the
 *                                         mountain and the picture, no title
 *   public/blog/{slug}/cover-night.webp   1920x1200, the same with the title on it,
 *                                         for posting elsewhere. Not used on the site
 *   public/blog/{slug}/og.jpg       1200x630, the social share (OG) image
 *
 * REPLACING A COVER NEEDS A NEW FILE NAME. Resized images are cached for 31
 * days by path (next.config), so the same name keeps showing the old art.
 *
 * Export from a 3840x2400 master, same routine as the case study cards.
 * Add the slug here after dropping both files in. A slug missing from this
 * set falls back to the wordmark panel on cards and ships no OG image.
 */
const BLOG_COVERS = new Set([
  "is-wix-studio-good-for-seo",
  "wix-studio-build-time",
  "wix-studio-pricing",
  "wix-studio-vs-webflow",
  "wix-vs-wix-studio",
  "wix-website-not-showing-on-google",
  // Scheduled weekly, 29 Sep to 3 Nov 2026. Covers ship ahead of the posts.
  "outsource-web-development-or-hire",
  "website-redesign-google-rankings",
  "do-i-need-a-new-website",
  "traffic-but-no-enquiries",
  "wix-studio-premium-brand",
  "luxury-travel-website-design",
  // Scheduled weekly, 24 Nov to 22 Dec 2026. Covers ship ahead of the posts.
  "wix-harmony-vs-wix-studio",
  "ai-built-website-no-enquiries",
  "business-website-cost",
  "ads-clicks-but-no-leads",
  "what-should-go-on-your-homepage",
  "wix-to-custom-code",
  // Scheduled every five days from 7 January 2027. Covers ship ahead of the posts.
  "ai-search-traffic",
  "how-long-does-seo-take",
  "website-in-a-week",
  "chatgpt-recommends-competitors",
  "block-ai-crawlers-wix",
  "pay-for-ai-search",
  "seo-cost-per-month",
  "seo-first-page-guarantee",
  "five-page-website-google",
  "is-seo-worth-it",
  "seo-or-google-ads",
  "does-your-business-need-a-blog",
  "google-reviews-ai-recommendations",
  "new-website-google-checklist",
]);

/** Card thumbnail path for a post (no title on it), or null when no art exists. */
export function blogCover(slug: string): string | null {
  return BLOG_COVERS.has(slug) ? `/blog/${slug}/thumb.webp` : null;
}

/** Social share image path for a post, or null when no cover art exists. */
export function blogOgImage(slug: string): string | null {
  return BLOG_COVERS.has(slug) ? `/blog/${slug}/og.jpg` : null;
}
