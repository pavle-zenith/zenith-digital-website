import type { GlossaryTerm } from "../types";

// Second batch (11 Dec 2026). OWNER: check the "How Zenith Digital handles it" lines.
export const error404: GlossaryTerm = {
  slug: "404-error",
  publish: true,
  term: "404 error",
  alsoCalled: ["Page not found", "Broken link", "Soft 404"],
  category: "migration",
  topics: ["moving", "running"],
  updated: "2026-12-11",
  seo: {
    title: "What is a 404 error? Broken pages, soft 404s and your rankings",
    description:
      "A 404 error means a page doesn't exist at that address. How Google treats 404s, what a soft 404 is, and when a missing page needs a redirect.",
  },
  short:
    "A 404 error is the response a website gives when a page doesn't exist at the address requested. Google stops crawling the URL over time and drops it from search if it was indexed. A soft 404 is the opposite problem: a page that says it's missing or empty but tells search engines everything is fine.",
  summary: "The response when a page doesn't exist at an address, and why it matters after a move.",
  whyItMatters: [
    "A few 404s are normal on any site. The costly ones are pages that used to rank or had links pointing at them: when they disappear without a redirect, the visitors and the value of those links stop at a dead end.",
    "They pile up after redesigns and platform moves, which is why a migration should always end with a check of the old URLs.",
  ],
  howWeHandle: [
    "Before any redesign or move, we list the old URLs with traffic or links and redirect each one to its closest new page.",
    "Pages that are gone for good and have no replacement are left to return a 404 or 410, rather than redirected to the homepage.",
    "After launch we watch Search Console for new 404s and soft 404s and fix the ones that matter.",
  ],
  mistakes: [
    "Redirecting every missing page to the homepage, so visitors land somewhere they didn't ask for instead of the page they wanted.",
    "Showing a \"page not found\" message on a page that returns a normal success status, which creates a soft 404.",
    "Ignoring 404s on old URLs that still have links from other websites.",
  ],
  faq: [
    {
      q: "Do 404 errors hurt SEO?",
      a: "Not on their own. Google treats a 404 as a sign the page doesn't exist and drops it from the index over time. The damage comes when a page that ranked or had links returns a 404 instead of redirecting.",
    },
    {
      q: "What is a soft 404?",
      a: "A soft 404 is a page that returns a success code while its content says it's missing or empty, such as an error message or a blank page. Search Console reports these separately.",
    },
    {
      q: "Should I redirect every 404 page?",
      a: "No. Redirect old URLs that have a close replacement. Pages that are gone for good can return a 404 or 410.",
    },
  ],
  related: ["301-redirect", "website-migration", "google-search-console"],
  audit: {
    heading: "Lost traffic after a redesign?",
    paragraph:
      "We'll review your site by hand and show you on video which old pages are now dead ends, in fix order.",
  },
  next: [
    {
      label: "Website migration",
      href: "/services/website-migration",
      desc: "Every old URL mapped and redirected before launch.",
    },
    {
      label: "Will a redesign hurt your Google rankings?",
      href: "/blog/website-redesign-google-rankings",
      desc: "Why rankings drop after a redesign, and how to prevent it.",
    },
  ],
  sources: [
    {
      label: "Google Crawling Infrastructure: How HTTP status codes affect Google's crawlers",
      href: "https://developers.google.com/search/docs/crawling-indexing/http-network-errors",
      note: "404 and 410 treated the same; indexed URLs removed and crawl frequency reduced; soft 404 definition",
      checked: "2026-12-11",
    },
  ],
};
