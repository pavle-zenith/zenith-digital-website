import type { GlossaryTerm } from "../types";

// Second batch (11 Dec 2026). Backed by the "why isn't my site on Google"
// searches in Bing and Search Console. OWNER: check the "How Zenith Digital handles it" lines.
export const googleIndexing: GlossaryTerm = {
  slug: "google-indexing",
  publish: true,
  term: "Google indexing",
  alsoCalled: ["Indexing", "Getting indexed", "Crawling and indexing"],
  category: "seo-aeo",
  topics: ["found"],
  updated: "2026-12-11",
  seo: {
    title: "What is Google indexing? Why your page isn't showing on Google",
    description:
      "Indexing is when Google stores a page so it can appear in search. How crawling, indexing and serving work, why new pages take time, and what to check when a page won't show.",
  },
  short:
    "Google indexing is the step where Google stores and understands a page it has crawled, so it can appear in search results. Search works in three stages: crawling to find pages, indexing to store them and serving to show them. Not every page makes it through each stage, and Google doesn't guarantee to index a page, even one that follows its guidelines.",
  summary: "The step where Google stores a page so it can appear in search results.",
  whyItMatters: [
    "A page that isn't indexed can't rank for anything, however good it is. It's the first thing to check when a new site or page doesn't show up in Google.",
    "New sites and pages take time: Google has to find them, usually through links or a sitemap, before it can decide whether to index them.",
  ],
  howWeHandle: [
    "At launch we submit the sitemap in Search Console and request indexing for the most important pages.",
    "We link new pages from existing ones, because pages Google can reach through links are found faster.",
    "When a page isn't indexed, we check the reason Search Console gives before changing anything.",
  ],
  mistakes: [
    "Launching with a noindex setting left over from the staging site, which keeps the whole site out of Google.",
    "Publishing many thin, near-identical pages and expecting all of them to be indexed.",
    "Requesting indexing over and over instead of fixing the reason Search Console reports.",
  ],
  faq: [
    {
      q: "How long does Google indexing take?",
      a: "It varies from days to weeks. Google first has to find the page, through links or a sitemap, then decide whether to index it, and it doesn't guarantee to index every page.",
    },
    {
      q: "How do I check if a page is indexed by Google?",
      a: "Use the URL inspection tool in Google Search Console. It shows whether the page is indexed and, if not, the reason Google gives.",
    },
    {
      q: "Why is my page \"Discovered - currently not indexed\"?",
      a: "Google knows the page exists but hasn't crawled it yet. It's common for new pages; internal links and time usually resolve it.",
    },
  ],
  related: ["google-search-console", "xml-sitemap", "canonical-tag", "404-error"],
  audit: {
    heading: "Your site isn't showing on Google?",
    paragraph:
      "We'll review it by hand and show you on video why, and what to fix first.",
  },
  next: [
    {
      label: "Why isn't your Wix website showing on Google?",
      href: "/blog/wix-website-not-showing-on-google",
      desc: "The usual reasons, and how to check each one.",
    },
    {
      label: "SEO, AEO and PPC",
      href: "/services/seo-aeo-ppc",
      desc: "Getting your pages found, indexed and chosen.",
    },
    {
      label: "Website and SEO package",
      href: "/services/website-and-seo",
      desc: "A new website, then new pages for Google every month, for one price.",
    },
  ],
  sources: [
    {
      label: "Google Search Central: In-depth guide to how Google Search works",
      href: "https://developers.google.com/search/docs/fundamentals/how-search-works",
      note: "Crawling, indexing and serving; not all pages make it through each stage; no guarantee to crawl, index or serve",
      checked: "2026-12-11",
    },
  ],
};
