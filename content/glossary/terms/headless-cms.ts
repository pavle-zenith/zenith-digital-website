import type { GlossaryTerm } from "../types";

export const headlessCms: GlossaryTerm = {
  slug: "headless-cms",
  publish: true,
  term: "Headless CMS",
  alsoCalled: ["Headless content management system", "Decoupled CMS"],
  category: "build",
  topics: ["platform"],
  updated: "2026-11-30",
  seo: {
    title: "What is a headless CMS? And when a business needs one",
    description:
      "A headless CMS stores your content separately from the website that displays it, and delivers it through an API. How it works, the trade-offs, and when it's worth it.",
  },
  short:
    "A headless CMS is a content management system that stores your content separately from the website that displays it. Your team edits pages, posts and products in the CMS, and the site, or an app, pulls that content through an API and lays it out however it's built. Sanity and Contentful are common examples; Wix offers the same model as Wix Headless.",
  summary: "A CMS that stores content separately from the site, which pulls it in through an API.",
  whyItMatters: [
    "With a traditional builder, content and design live in one place, which is simple but limiting. Going headless lets a developer build the front end with whatever tools fit, keep it fast, and send the same content to a website, an app or anywhere else.",
    "The trade-off is that there's no front end included: someone has to build and maintain the site that displays the content. For a small brochure site, that's usually more than you need. For a content-heavy site, a fast custom build or several channels, it's often the right call.",
  ],
  howWeHandle: [
    "On custom builds we pair Next.js with Sanity, so your team edits content in a clean editor while the site stays fast and the code is yours.",
    "When a client needs Wix's business features, such as bookings or a store, on a custom front end, we use Wix Headless instead of rebuilding them.",
    "We only recommend headless when it earns its keep. Many sites are better served by Wix Studio.",
  ],
  example:
    "This website runs on Next.js with Sanity as its headless CMS: blog posts are written in Sanity and published to the site.",
  mistakes: [
    "Going headless for a five-page site that changes twice a year. The extra build and hosting aren't worth it.",
    "Forgetting the editors. A headless CMS is only as good as the content model and editing experience set up for the team.",
    "Assuming headless means no maintenance. The front end is code, and code needs looking after.",
  ],
  faq: [
    {
      q: "What's the difference between a headless CMS and a website builder?",
      a: "A website builder like Wix Studio keeps content and design in one tool. A headless CMS only manages content and delivers it by API, so the website that shows it is built separately, usually in code.",
    },
    {
      q: "Is Wix a headless CMS?",
      a: "It can be. Wix Headless lets you build a front end on any stack and power it with Wix's business features, such as the CMS, stores, bookings and memberships, through APIs.",
    },
    {
      q: "Do I need a headless CMS?",
      a: "Only if you need what it gives: a custom-coded front end, content reused across several channels, or a site that has outgrown a builder. For most small business sites, a builder is simpler and cheaper to run.",
    },
  ],
  related: ["velo", "wix-studio-two", "landing-page", "wix-headless"],
  audit: {
    heading: "Wondering if your site has outgrown its builder?",
    paragraph:
      "We'll review it by hand and tell you on video whether a custom build would actually help, or what to fix first instead.",
  },
  next: [
    {
      label: "Custom website development",
      href: "/services/custom-website-development",
      desc: "Fast, custom-coded sites with a CMS your team can use.",
    },
    {
      label: "Should you move your Wix site to custom code?",
      href: "/blog/wix-to-custom-code",
      desc: "When a custom build with a headless CMS beats a builder.",
    },
    {
      label: "Wix Studio vs Next.js",
      href: "/compare/wix-studio-vs-nextjs",
      desc: "A builder or a custom build, side by side.",
    },
  ],
  sources: [
    {
      label: "Sanity: Headless CMS explained",
      href: "https://www.sanity.io/headless-cms-explained",
      note: "Definition: content stored separately from presentation, delivered by API; no built-in front end",
      checked: "2026-11-30",
    },
    {
      label: "Wix for Developers: About Wix Headless",
      href: "https://dev.wix.com/docs/go-headless/get-started/about-wix-headless",
      note: "Custom front end on any stack, powered by Wix business APIs (eCommerce, bookings, events, memberships, CMS, blog)",
      checked: "2026-11-30",
    },
  ],
};
