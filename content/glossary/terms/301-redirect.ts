import type { GlossaryTerm } from "../types";

// Backed by the redesign-and-rankings searches (positions 1 to 3 in Search
// Console). OWNER: check the "How Zenith Digital handles it" lines.
export const redirect301: GlossaryTerm = {
  slug: "301-redirect",
  publish: true,
  term: "301 redirect",
  alsoCalled: ["Permanent redirect", "URL redirect"],
  category: "migration",
  topics: ["moving"],
  updated: "2026-11-30",
  seo: {
    title: "What is a 301 redirect? And why it protects your rankings",
    description:
      "A 301 redirect permanently sends an old URL to a new one, so visitors, links and rankings follow. When you need them, how long to keep them, and common mistakes.",
  },
  short:
    "A 301 redirect is a permanent redirect. It sends anyone who visits an old URL, people and search engines alike, to its new address, and tells Google the move is for good. It's how a page keeps the rankings and links it has earned when its URL changes, for example in a redesign or a move to a new platform.",
  summary:
    "A permanent redirect from an old URL to a new one, so visitors, links and rankings follow.",
  whyItMatters: [
    "A redesign rarely costs rankings on its own. What costs them is pages whose URLs change without a redirect: Google finds a dead end where a ranking page used to be, and every link pointing at it stops counting.",
    "Google treats a 301 (and a 308) as a strong signal that the new URL should replace the old one in search. Its guidance for site moves is to keep redirects in place for at least 180 days.",
  ],
  howWeHandle: [
    "Before launch, we list every old URL that gets search traffic or has links pointing at it, using Search Console and a crawl of the current site.",
    "Each one is mapped to its closest new page, not sent to the homepage, so the visitor lands on what they were looking for.",
    "On Wix we import the map with Wix's redirect CSV (up to 500 redirects per file), and on custom builds it lives in the site's code. After launch we check Search Console for old URLs still returning errors.",
  ],
  mistakes: [
    "Launching a new site without redirects because the old URLs \"don't matter\". The pages that ranked are usually the ones that moved.",
    "Using a temporary (302) redirect for a permanent move. Google reads 301 and 308 as permanent.",
    "Chaining redirects (old URL to an older new URL to the current one). Point every old URL straight at its final page.",
    "Removing redirects a few weeks after launch. Google's site-move guidance is at least 180 days.",
  ],
  faq: [
    {
      q: "Do 301 redirects hurt SEO?",
      a: "No. A 301 redirect is how you keep a page's rankings when its URL changes. Google uses it as a strong signal that the new URL should take the old one's place in search.",
    },
    {
      q: "How long should I keep 301 redirects?",
      a: "At least 180 days, per Google's guidance for site moves. In practice, keep them as long as other sites still link to the old URLs.",
    },
    {
      q: "Will a website redesign hurt my rankings?",
      a: "Not by itself. Rankings usually drop when URLs change without 301 redirects or when pages are merged or cut in the rebuild, not because of the new design.",
    },
  ],
  related: ["wix-studio", "404-error", "canonical-tag"],
  audit: {
    heading: "Redesigning or moving your site?",
    paragraph:
      "Get a baseline first. We'll review your current site by hand and show you on video what's working in search, so you know what the new one has to keep.",
  },
  next: [
    {
      label: "Will a redesign hurt your SEO?",
      href: "/blog/website-redesign-google-rankings",
      desc: "The three changes that decide it, and one rebuild in real numbers.",
    },
    {
      label: "Website migration checklist",
      href: "/resources/website-migration-checklist",
      desc: "Every step of a move, with free redirect map templates.",
    },
    {
      label: "Website migration",
      href: "/services/website-migration",
      desc: "We move your site and keep what it has earned in search.",
    },
  ],
  sources: [
    {
      label: "Google Search Central: Redirects and Google Search",
      href: "https://developers.google.com/search/docs/crawling-indexing/301-redirects",
      note: "301 and 308 as permanent redirects and a strong canonical signal; 302 as temporary",
      checked: "2026-11-23",
    },
    {
      label: "Google Search Central: Site moves with URL changes",
      href: "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes",
      note: "URL mapping before a move, redirecting old URLs to their new equivalents",
      checked: "2026-11-23",
    },
    {
      label: "Search Console Help: Change of Address tool",
      href: "https://support.google.com/webmasters/answer/9370220?hl=en",
      note: "Keep redirects in place for at least 180 days",
      checked: "2026-11-23",
    },
    {
      label: "Wix Help Center: Importing or exporting URL redirects with a CSV file",
      href: "https://support.wix.com/en/article/importing-or-exporting-url-redirects-with-a-csv-file",
      note: "Two-column CSV, 500 redirects per file, domain must be connected",
      checked: "2026-11-23",
    },
  ],
};
