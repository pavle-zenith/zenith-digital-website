import type { MetadataRoute } from "next";

import { caseStudyDetails } from "@/content/case-studies";
import { migrationGuides } from "@/content/migration-guides";
import { hubLive, industryPages } from "@/content/industries";
import { compareHubLive, publishedComparisons } from "@/content/comparisons";
import { liveComparisonRedirects } from "@/content/comparisons/status";
import { COST_CALCULATOR_PATH, costCalculatorLive } from "@/content/tools/status";
import { publishedResources, resourcesHubLive } from "@/content/resources";
import { glossaryLive, publishedTerms } from "@/content/glossary";
import { searchAscent } from "@/content/search-ascent";
import { websiteInAWeek } from "@/content/website-in-a-week";
import { PRICING_UPDATED } from "@/content/pricing";
import { servicePages } from "@/content/service-pages";
import { sanityFetchSafe } from "@/sanity/lib/client";
import { postSlugsQuery } from "@/sanity/lib/queries";
import type { PostSitemapEntry } from "@/sanity/lib/types";

/**
 * Regenerate hourly, on the same clock as the blog routes, so a scheduled post
 * is listed here within an hour of its publishedAt without a deploy.
 */
export const revalidate = 3600;

const SITE = "https://www.thezenithdigital.com";

/**
 * sitemap.xml, generated from the same content the pages render from, so a new
 * case study or service page appears here by existing rather than by someone
 * remembering to add it. Unpublished service pages and migration guides are
 * already filtered out of `servicePages` and `migrationGuides`, so they can't
 * leak in.
 *
 * Blog posts come from Sanity on the same principle: a new post appears here
 * by existing rather than by someone remembering to add it. The query excludes
 * drafts, so an unpublished post cannot be listed. /studio is deliberately
 * absent: it is an editing tool and is noindexed on the route itself.
 *
 * /audit/[slug], /proposal/[slug], /partner-showcase and /project-request
 * are deliberately absent too. Those are private pages sent as a link:
 * noindexed on the route, noindexed again by an X-Robots-Tag header (/audit/
 * and /audits/, /proposal/ and /proposals/, /partner-showcase,
 * /project-request), and linked from nowhere. This list being an allowlist is what keeps them out, so adding an audit or
 * a proposal needs no change here. Do not add one.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await sanityFetchSafe<PostSitemapEntry[]>(postSlugsQuery, []);
  const redirectedPosts = new Set(
    liveComparisonRedirects().map((r) => r.source),
  );

  const staticRoutes: {
    path: string;
    priority: number;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  }[] = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" },
    { path: "/about", priority: 0.8, changeFrequency: "yearly" },
    { path: "/case-studies", priority: 0.9, changeFrequency: "weekly" },
    { path: "/partnerships", priority: 0.8, changeFrequency: "monthly" },
    { path: "/free-website-audit", priority: 0.8, changeFrequency: "monthly" },
    { path: "/book-a-call", priority: 0.7, changeFrequency: "monthly" },
    { path: "/blog", priority: 0.7, changeFrequency: "weekly" },
    { path: "/testimonials", priority: 0.6, changeFrequency: "monthly" },
    { path: "/faq", priority: 0.6, changeFrequency: "monthly" },
    { path: "/privacy", priority: 0.2, changeFrequency: "yearly" },
    { path: "/terms", priority: 0.2, changeFrequency: "yearly" },
  ];

  return [
    ...staticRoutes.map((r) => ({
      url: `${SITE}${r.path}`,
      changeFrequency: r.changeFrequency,
      priority: r.priority,
    })),
    ...servicePages.map((p) => ({
      url: `${SITE}/services/${p.slug}`,
      lastModified: new Date(p.updated),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    // The two packages with a page of their own, outside the [slug] collection.
    ...[searchAscent, websiteInAWeek].map((page) => ({
      url: `${SITE}${page.path}`,
      lastModified: new Date(page.updated),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    // Migration guide spokes. Same route, lower priority than the core
    // services: they're decision-stage entry points rather than the pages the
    // whole site points at.
    ...migrationGuides.map((g) => ({
      url: `${SITE}/services/${g.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    // The industries hub and its pages, each only once published (a preview
    // build routes unpublished ones, but `hubLive` and `industryPages` are
    // the published sets, so they never reach the sitemap).
    ...(hubLive
      ? [
          {
            url: `${SITE}/industries`,
            changeFrequency: "monthly" as const,
            priority: 0.8,
          },
        ]
      : []),
    ...industryPages.map((p) => ({
      url: `${SITE}/industries/${p.slug}`,
      lastModified: new Date(p.updated),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    {
      url: `${SITE}/llm-info`,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    },
    {
      url: `${SITE}/pricing`,
      lastModified: new Date(PRICING_UPDATED),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    // The /resources hub once it's live, and every published free resource
    // (content/resources). Never the preview-only set.
    ...(resourcesHubLive
      ? [{ url: `${SITE}/resources`, changeFrequency: "weekly" as const, priority: 0.7 }]
      : []),
    ...publishedResources.map((r) => ({
      url: `${SITE}/resources/${r.slug}`,
      lastModified: new Date(r.updated),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    // The /glossary hub once it's live, and every published term
    // (content/glossary). Never the preview-only set.
    ...(glossaryLive
      ? [{ url: `${SITE}/glossary`, changeFrequency: "weekly" as const, priority: 0.6 }]
      : []),
    ...publishedTerms.map((term) => ({
      url: `${SITE}/glossary/${term.slug}`,
      lastModified: new Date(term.updated),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    // The cost calculator, only once published (content/tools/status.ts).
    ...(costCalculatorLive
      ? [{ url: `${SITE}${COST_CALCULATOR_PATH}`, changeFrequency: "monthly" as const, priority: 0.7 }]
      : []),
    // The /compare hub and comparisons, each only once published
    // (content/comparisons/status.ts), never the preview-only set.
    ...(compareHubLive
      ? [
          {
            url: `${SITE}/compare`,
            changeFrequency: "monthly" as const,
            priority: 0.7,
          },
        ]
      : []),
    ...publishedComparisons.map((c) => ({
      url: `${SITE}/compare/${c.slug}`,
      lastModified: new Date(c.updated),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...caseStudyDetails.map((c) => ({
      url: `${SITE}/case-studies/${c.slug}`,
      lastModified: new Date(c.publishedAt),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    // A post whose URL now 301s to a /compare page is left out even while
    // it is still published in Sanity: a sitemap must only list final URLs.
    ...posts
      .filter((p) => !redirectedPosts.has(`/blog/${p.slug}`))
      .map((p) => ({
        url: `${SITE}/blog/${p.slug}`,
        lastModified: new Date(p.lastVerified ?? p.publishedAt),
        changeFrequency: "monthly" as const,
        priority: 0.6,
      })),
  ];
}
