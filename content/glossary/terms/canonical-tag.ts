import type { GlossaryTerm } from "../types";

// Second batch (11 Dec 2026). OWNER: check the "How Zenith Digital handles it" lines.
export const canonicalTag: GlossaryTerm = {
  slug: "canonical-tag",
  publish: true,
  term: "Canonical tag",
  alsoCalled: ["rel=canonical", "Canonical URL"],
  category: "seo-aeo",
  topics: ["found", "moving"],
  updated: "2026-12-11",
  seo: {
    title: "What is a canonical tag? How it handles duplicate pages",
    description:
      "A canonical tag tells Google which URL is the main version when several pages show the same content. How it works, how it differs from a redirect, and mistakes to avoid.",
  },
  short:
    "A canonical tag is a line of code that tells search engines which URL is the main version of a page when the same or very similar content lives at more than one address. Google treats it as a strong signal, but still chooses the canonical itself, weighing it alongside redirects and sitemaps.",
  summary: "A tag that tells Google which URL is the main one when pages duplicate each other.",
  whyItMatters: [
    "Duplicate URLs are more common than people think: the same product in two categories, tracking parameters on links, the www and non-www version of a page. Without a clear canonical, Google decides which one to show, and it may not be the one you want.",
    "The canonical also points the signals from the duplicates, such as links, at one page instead of splitting them.",
  ],
  howWeHandle: [
    "Every page we build declares its own canonical URL, so parameters and tracking links don't create duplicates.",
    "When two pages genuinely duplicate each other, we usually merge them and redirect one, which Google also treats as a strong signal.",
    "After a launch we check Search Console for pages where Google chose a different canonical from the one we declared.",
  ],
  mistakes: [
    "Using noindex to stop a duplicate being chosen. Google advises against it, because noindex blocks the page from Search entirely.",
    "Pointing every page's canonical at the homepage, which tells Google the rest of the site is a copy.",
    "Leaving the canonical on a staging or old domain after a move.",
  ],
  faq: [
    {
      q: "Does Google always follow the canonical tag?",
      a: "No. Google treats a canonical tag as a strong signal, not a rule, and chooses the canonical itself using signals such as redirects, canonical tags and sitemaps.",
    },
    {
      q: "What's the difference between a canonical tag and a 301 redirect?",
      a: "A 301 redirect sends visitors and search engines to the new URL, so the old page disappears. A canonical tag keeps both pages reachable but tells Google which one to show in search.",
    },
    {
      q: "Does every page need a canonical tag?",
      a: "Google says none of the canonicalisation methods are required, but a self-referencing canonical on each page is a simple way to make your preferred URL clear.",
    },
  ],
  related: ["301-redirect", "xml-sitemap", "google-indexing"],
  audit: {
    heading: "Google showing the wrong version of a page?",
    paragraph:
      "We'll review your site by hand and show you on video where duplicates are splitting your rankings, in fix order.",
  },
  next: [
    {
      label: "Website migration",
      href: "/services/website-migration",
      desc: "Moving a site with canonicals, redirects and rankings intact.",
    },
    {
      label: "Will a redesign hurt your Google rankings?",
      href: "/blog/website-redesign-google-rankings",
      desc: "What protects rankings when URLs change.",
    },
  ],
  sources: [
    {
      label: "Google Search Central: How to specify a canonical with rel=\"canonical\" and other methods",
      href: "https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls",
      note: "Redirects and rel=canonical as strong signals, sitemaps weak; Google chooses the canonical; noindex not recommended for canonicalisation",
      checked: "2026-12-11",
    },
  ],
};
