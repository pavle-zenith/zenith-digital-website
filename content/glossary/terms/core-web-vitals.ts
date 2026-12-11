import type { GlossaryTerm } from "../types";

// Second batch (11 Dec 2026). OWNER: check the "How Zenith Digital handles it" lines.
export const coreWebVitals: GlossaryTerm = {
  slug: "core-web-vitals",
  publish: true,
  term: "Core Web Vitals",
  alsoCalled: ["LCP, INP and CLS", "Page experience metrics"],
  category: "seo-aeo",
  topics: ["found", "platform"],
  updated: "2026-12-11",
  seo: {
    title: "What are Core Web Vitals? LCP, INP and CLS, explained",
    description:
      "Core Web Vitals are Google's three measures of real visitor experience: loading (LCP), responsiveness (INP) and visual stability (CLS). The thresholds, and what moves them.",
  },
  short:
    "Core Web Vitals are three measures Google uses for how a page feels to real visitors: Largest Contentful Paint (LCP) for loading, Interaction to Next Paint (INP) for responsiveness and Cumulative Layout Shift (CLS) for visual stability. Google calls them good at an LCP within 2.5 seconds, an INP under 200 milliseconds and a CLS under 0.1.",
  summary: "Google's three measures of loading speed, responsiveness and layout stability.",
  whyItMatters: [
    "They measure what visitors feel: how long before the main content appears, whether buttons respond straight away, and whether the page jumps around as it loads. Slow, jumpy pages lose people before they read a word.",
    "Google says good Core Web Vitals, along with other page experience aspects, align with what its core ranking systems seek to reward. They won't rescue weak content, but they can hold good content back.",
  ],
  howWeHandle: [
    "Images are sized and compressed for each screen, and the main image on a page loads first.",
    "We reserve space for images, embeds and fonts so the layout doesn't shift as they load.",
    "We keep third-party scripts to the ones that earn their place, since they're the usual cause of slow responses.",
  ],
  mistakes: [
    "Testing only on a fast office connection. Core Web Vitals in Search Console come from real visitors, many on phones.",
    "Chasing a perfect lab score while real-visitor data is fine, instead of fixing what people actually see.",
    "Adding tracking, chat and review widgets one by one until the page responds slowly.",
  ],
  faq: [
    {
      q: "What are good Core Web Vitals scores?",
      a: "Google calls them good when Largest Contentful Paint is within 2.5 seconds, Interaction to Next Paint is under 200 milliseconds and Cumulative Layout Shift is under 0.1.",
    },
    {
      q: "Do Core Web Vitals affect Google rankings?",
      a: "They're part of page experience, which Google says aligns with what its core ranking systems seek to reward. They help, but they don't replace relevant, useful content.",
    },
    {
      q: "Where can I check my Core Web Vitals?",
      a: "In the Core Web Vitals report in Google Search Console, which uses data from real visitors, or by testing a single page in PageSpeed Insights.",
    },
  ],
  related: ["google-search-console", "responsive-design", "website-audit"],
  audit: {
    heading: "Is your site slow on phones?",
    paragraph:
      "We'll review it by hand and show you on video what's slowing it down, in fix order.",
  },
  next: [
    {
      label: "Is Wix Studio good for SEO?",
      href: "/blog/is-wix-studio-good-for-seo",
      desc: "How a Wix Studio site handles speed and search.",
    },
    {
      label: "Wix Studio vs Next.js",
      href: "/compare/wix-studio-vs-nextjs",
      desc: "When a custom-coded site is worth it for speed.",
    },
  ],
  sources: [
    {
      label: "Google Search Central: Understanding Core Web Vitals and Google search results",
      href: "https://developers.google.com/search/docs/appearance/core-web-vitals",
      note: "LCP within 2.5 seconds, INP under 200 milliseconds, CLS under 0.1; page experience aligns with what core ranking systems reward",
      checked: "2026-12-11",
    },
  ],
};
