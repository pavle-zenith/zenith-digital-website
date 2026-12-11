import type { GlossaryTerm } from "../types";

// Second batch (11 Dec 2026). OWNER: check the "How Zenith Digital handles it" lines.
export const xmlSitemap: GlossaryTerm = {
  slug: "xml-sitemap",
  publish: true,
  term: "XML sitemap",
  alsoCalled: ["Sitemap", "sitemap.xml"],
  category: "seo-aeo",
  topics: ["found"],
  updated: "2026-12-11",
  seo: {
    title: "What is an XML sitemap? And does it get your pages indexed?",
    description:
      "An XML sitemap lists the pages you want search engines to crawl. What it does and doesn't do, Google's size limits, and how to submit one in Search Console.",
  },
  short:
    "An XML sitemap is a file that lists the pages on your website you want search engines to find and crawl. You submit it in Google Search Console or list it in your robots.txt file. Google calls a sitemap a hint: it helps discovery, but doesn't guarantee that every page listed will be crawled or indexed.",
  summary: "A file listing the pages you want search engines to find, submitted in Search Console.",
  whyItMatters: [
    "New pages with few links pointing at them are the hardest for Google to find. A sitemap puts them on Google's list straight away, which matters most for new sites and newly added sections.",
    "It's also a quick health check: Search Console shows how many sitemap URLs Google has indexed, and a big gap usually points at a problem worth fixing.",
  ],
  howWeHandle: [
    "Sitemaps update automatically from the site's content, so a new page is listed the moment it exists.",
    "Only pages we want found go in: no private, duplicate or redirected URLs.",
    "We submit the sitemap in Search Console at launch and check its indexed count in the weeks after.",
  ],
  mistakes: [
    "Assuming a sitemap means every page will be indexed. Google says submitting one is merely a hint.",
    "Listing redirected, noindexed or broken URLs, which sends Google mixed signals.",
    "Forgetting to resubmit or check the sitemap after a migration, when nearly every URL has changed.",
  ],
  faq: [
    {
      q: "Does an XML sitemap guarantee indexing?",
      a: "No. Google says submitting a sitemap is merely a hint and doesn't guarantee it will crawl the URLs in it. Indexing depends on the pages themselves.",
    },
    {
      q: "How big can an XML sitemap be?",
      a: "Google's limit is 50,000 URLs or 50MB uncompressed per sitemap file. Larger sites split their URLs across several sitemaps listed in a sitemap index.",
    },
    {
      q: "How do I submit an XML sitemap to Google?",
      a: "Add it in the Sitemaps report in Google Search Console, or list its address in your robots.txt file with a Sitemap: line.",
    },
  ],
  related: ["google-search-console", "google-indexing", "canonical-tag"],
  audit: {
    heading: "New pages not showing up in Google?",
    paragraph:
      "We'll review your site by hand and show you on video what's stopping Google finding your pages, in fix order.",
  },
  next: [
    {
      label: "Why isn't your Wix website showing on Google?",
      href: "/blog/wix-website-not-showing-on-google",
      desc: "The usual reasons a site doesn't appear, and how to check each one.",
    },
    {
      label: "SEO, AEO and PPC",
      href: "/services/seo-aeo-ppc",
      desc: "Getting found in Google and in AI answers.",
    },
  ],
  sources: [
    {
      label: "Google Search Central: Build and submit a sitemap",
      href: "https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap",
      note: "50,000 URLs or 50MB uncompressed per sitemap; submit via Search Console, the API or robots.txt; a sitemap is merely a hint",
      checked: "2026-12-11",
    },
  ],
};
