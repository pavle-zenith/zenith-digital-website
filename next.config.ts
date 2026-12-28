import type { NextConfig } from "next";

// No path aliases here: next.config can't resolve `@/`, which is why the
// comparison publishing switchboard is a standalone file.
import { liveComparisonRedirects } from "./content/comparisons/status";

const nextConfig: NextConfig = {
  // `next build` and `next dev` both write to .next by default, so a build run
  // while the dev server is up overwrites the chunks it is serving and the dev
  // server 500s until it's restarted. Set NEXT_DIST_DIR (e.g. .next-verify) to
  // send a throwaway build somewhere else. Normal builds and deploys are
  // unaffected: unset, this stays .next.
  distDir: process.env.NEXT_DIST_DIR || ".next",

  // Blog post images are served from the Sanity CDN and resized by next/image.
  // Scoped to the project's own asset path so this cannot become an open
  // image proxy for the whole of cdn.sanity.io.
  images: {
    // Cost and speed (20 Nov 2026). Vercel bills per image resize, not per
    // view, so: keep each resized image cached for 31 days instead of the
    // short default, output WebP only, and generate fewer width variants
    // (the defaults go up to 3840px; nothing on this site needs more than
    // 2048). Changing these re-resizes each image once, then it's cached.
    minimumCacheTTL: 2678400,
    formats: ["image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [32, 64, 96, 128, 256, 384],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        pathname: "/images/nfi9edhy/**",
      },
    ],
  },

  /**
   * Client proposal pages under /p/. These are private documents sent as a
   * link, not site pages, and they must stay out of search results.
   *
   * This is one of four independent layers, because any single one can be
   * missed. The other three: a <meta name="robots" content="noindex,nofollow">
   * in the file itself, absence from app/sitemap.ts (which is an explicit
   * allowlist, so a new path cannot leak in by existing), and no internal link
   * to the URL from anywhere on the site.
   *
   * Deliberately NOT a robots.txt Disallow. robots.txt is public, so a rule
   * there advertises the exact path to anyone who reads it, and a URL blocked
   * from crawling can still be indexed from a bare link because the crawler
   * is never allowed to fetch the page and read the noindex tag.
   *
   * The rewrite gives the .html file a clean, extensionless URL.
   */
  async headers() {
    return [
      {
        source: "/p/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
      // Private audit pages, same four-layer reasoning as /p/ above.
      //
      // The pattern is route-shaped ON PURPOSE. `/audit/:path*` would look
      // right and would also match `/public/audit/`, which is a DIFFERENT,
      // pre-existing folder holding three images used on /free-website-audit,
      // a public indexed page. That wildcard noindexed all three. `[^./]+`
      // matches one slug-shaped segment with no dot, so the audit routes are
      // covered and the images are not. Keep the two namespaces straight:
      // /audit/ is this route, /audits/ is its assets.
      {
        source: "/audit/:slug([^./]+)",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
      // The audit's own assets, including the PDF. This entry is not a
      // duplicate of the one above: a PDF cannot carry a robots meta tag, so
      // for that file this header is the ONLY thing keeping it out of the
      // index, and it is served from /audits/ (plural), a different path.
      {
        source: "/audits/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
      // Private proposal pages, same four layers and the same route-shaped
      // pattern as the audit entry above: one slug segment with no dot, so a
      // public file can never be caught by it.
      {
        source: "/proposal/:slug([^./]+)",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
      // The proposals' screenshots. An image cannot carry a robots meta tag,
      // so for these files this header is the only protection.
      {
        source: "/proposals/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
      // The partner showcase, same four layers. One exact path: the page has
      // no private assets (its images are all public elsewhere on the site),
      // so there is no folder entry to pair with it.
      {
        source: "/partner-showcase",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
      // Its Serbian counterpart, /izrada-sajtova: same four layers, one
      // exact path, no assets of its own.
      {
        source: "/izrada-sajtova",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
      // The project request form, sent by hand to warm leads: same four
      // layers, one exact path, no assets of its own.
      {
        source: "/project-request",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
      // Steps 2 and 3 of the free audit: same layers, two exact paths. The
      // landing page, /free-website-audit, stays indexed.
      {
        source: "/free-website-audit/:step(details|thank-you)",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
    ];
  },

  async rewrites() {
    return {
      // The glossary's category filter is a plain link (/glossary?category=wix)
      // so it works without JavaScript, and each view is prerendered at
      // /glossary/category/[category]. beforeFiles, because /glossary itself
      // is a page and would otherwise answer first. Keep the list in step
      // with glossaryCategories in content/glossary/index.ts; anything else
      // falls through to the full list.
      beforeFiles: [
        {
          source: "/glossary",
          has: [{ type: "query", key: "category", value: "(?<category>wix|migration|seo-aeo|build)" }],
          destination: "/glossary/category/:category",
        },
      ],
      afterFiles: [
        {
          source: "/p/:slug",
          destination: "/p/:slug.html",
        },
      ],
      fallback: [],
    };
  },

  // 301s preserving URL equity from the legacy Wix site (CLAUDE.md §8).
  // The three service orphans now land on their dedicated /services/[slug]
  // pages; /contact-us stays unmapped until a contact target ships.
  // /branding has no page of its own, so it goes to the nearest live target.
  async redirects() {
    return [
      // Pavle's bio link (audit brief, 28 Dec 2026). Temporary, so the short
      // link can point elsewhere later. Exact path only: /audit/[slug] is the
      // private client audits route and must keep working. The query string
      // (?from=instagram) passes through.
      {
        source: "/audit",
        destination: "/free-website-audit",
        permanent: false,
      },
      {
        source: "/webdesign",
        destination: "/services/wix-studio-website-design",
        permanent: true,
      },
      {
        source: "/marketing",
        destination: "/services/seo-aeo-ppc",
        permanent: true,
      },
      {
        source: "/branding",
        destination: "/services/wix-studio-website-design",
        permanent: true,
      },
      {
        source: "/discovery-call",
        destination: "/book-a-call",
        permanent: true,
      },
      // /contact-us has no 1:1 target: /book-a-call is the live page that
      // carries the call, the audit offer and every contact method.
      {
        source: "/contact-us",
        destination: "/book-a-call",
        permanent: true,
      },
      // /contact too: Search Console (1 Oct 2026) still shows it with 88
      // impressions over 90 days, and it was 404ing. Same target as /contact-us.
      {
        source: "/contact",
        destination: "/book-a-call",
        permanent: true,
      },
      // Legacy Wix path for the white-label page, seen in the indexed footprint.
      {
        source: "/white-label-partnerships",
        destination: "/partnerships",
        permanent: true,
      },
      // /embed-test is deliberately NOT redirected. It was a scratch page with
      // no equity, so a 404 is the correct signal to drop it from the index.

      // Old URLs replaced by a /compare page, each redirected only once its
      // comparison is published (content/comparisons/status.ts). First:
      // /blog/wix-studio-vs-webflow -> /compare/wix-studio-vs-webflow.
      ...liveComparisonRedirects(),
    ];
  },
};

export default nextConfig;
