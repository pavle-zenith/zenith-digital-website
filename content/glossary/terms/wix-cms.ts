import type { GlossaryTerm } from "../types";

// Second batch (11 Dec 2026). OWNER: check the "How Zenith Digital handles it" lines.
export const wixCms: GlossaryTerm = {
  slug: "wix-cms",
  publish: true,
  term: "Wix CMS",
  alsoCalled: ["Wix Content Manager", "Wix Data", "CMS collections"],
  category: "wix",
  topics: ["platform", "running"],
  updated: "2026-12-11",
  seo: {
    title: "What is the Wix CMS? Collections and dynamic pages, explained",
    description:
      "The Wix CMS stores content in collections, separate from the page design, and fills dynamic pages from them. What it's for, its page limits, and how it differs in Wix Harmony.",
  },
  short:
    "The Wix CMS is Wix's built-in content management system. It stores content such as text, images and videos in collections, which work like databases kept separate from the page design. Elements like repeaters, galleries and dynamic pages pull from those collections, so you design a layout once and every item gets its own page.",
  summary: "Wix's built-in database for content, used to fill repeaters, galleries and dynamic pages.",
  whyItMatters: [
    "Without a CMS, every project, team member or property listing is a page someone builds by hand, and changing the layout means changing every one of them. With collections, you add an item to a list and the site builds its page for you.",
    "It's also what lets a team update the site safely: content is edited in a table, away from the design, so nobody breaks a layout by changing a price or a photo.",
  ],
  howWeHandle: [
    "Anything that repeats on a site (projects, services, team, locations, listings) goes into a collection, not onto hand-built pages.",
    "We design one dynamic item page per collection, so a new entry looks finished the moment it's added.",
    "At handover we show your team how to add and edit items in the CMS, so routine updates don't need us.",
  ],
  mistakes: [
    "Building dozens of near-identical static pages instead of one dynamic page. Wix caps a site at 298 pages, including up to 100 static ones, and dynamic item pages don't use that quota.",
    "Starting in Wix Harmony and expecting the full CMS. Wix notes the CMS works differently there, without some features such as input elements and sandbox collections.",
    "Leaving the SEO fields of a dynamic page blank, so hundreds of item pages share one title and description.",
  ],
  faq: [
    {
      q: "Is the Wix CMS free?",
      a: "The Wix CMS comes built into Wix sites, so you don't add or buy it as a separate app. Some features, such as manage-item dynamic pages, are only in the Wix Studio editor.",
    },
    {
      q: "What is a dynamic page in the Wix CMS?",
      a: "A dynamic page in the Wix CMS is one layout connected to a collection. You design it once, and each item in the collection gets its own version of the page with its own URL.",
    },
    {
      q: "Does the Wix CMS work in Wix Harmony?",
      a: "Partly. Wix says the CMS works differently in Wix Harmony, where some features, such as input elements, sandbox collections and CMS presets, aren't available.",
    },
  ],
  related: ["wix-studio", "headless-cms", "velo", "wix-harmony"],
  audit: {
    heading: "Updating your Wix site page by page?",
    paragraph:
      "We'll review it by hand and show you on video which pages should be CMS collections, in fix order.",
  },
  next: [
    {
      label: "Wix Studio development",
      href: "/services/wix-studio-development",
      desc: "CMS collections, dynamic pages and custom features, built properly.",
    },
    {
      label: "Wix Harmony vs Wix Studio",
      href: "/blog/wix-harmony-vs-wix-studio",
      desc: "Why the editor you start in decides what the CMS can do.",
    },
    {
      label: "Wix Studio vs Webflow",
      href: "/compare/wix-studio-vs-webflow",
      desc: "Two CMS-led platforms, compared side by side.",
    },
  ],
  sources: [
    {
      label: "Wix Help Center: CMS (Content Management System): An Overview",
      href: "https://support.wix.com/en/article/cms-formerly-content-manager-an-overview",
      note: "Collections as databases separate from the editor; dynamic page types; 298-page quota with up to 100 static pages; CMS differences in Wix Harmony",
      checked: "2026-12-11",
    },
    {
      label: "Wix Help Center: CMS: What is a Dynamic Page?",
      href: "https://support.wix.com/en/article/cms-what-is-a-dynamic-page",
      note: "Design once; item URLs generated without using the page quota",
      checked: "2026-12-11",
    },
  ],
};
