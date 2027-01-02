import type { GlossaryTerm } from "../types";

// OWNER: Wix's "in development" list changes. Re-check the two help articles
// below before publishing, and on every update of this entry.
export const wixHarmony: GlossaryTerm = {
  slug: "wix-harmony",
  publish: true,
  term: "Wix Harmony",
  alsoCalled: ["Wix Harmony Editor", "Harmony"],
  category: "wix",
  topics: ["platform"],
  updated: "2027-01-02",
  seo: {
    title: "What is Wix Harmony? Definition, limits and switching",
    description:
      "Wix Harmony is Wix's AI-assisted editor, released in January 2026. What it is, what it can't do yet, and why a Harmony site can't move to Wix Editor or Studio.",
  },
  short:
    "Wix Harmony is the Wix editor released in January 2026 that mixes drag-and-drop editing with a built-in AI assistant. Wix built it for people creating their own site without code. It's separate from the Wix Editor and Wix Studio, and a site created in Harmony can't be transferred to either of them.",
  summary:
    "Wix's AI-assisted editor from January 2026. A Harmony site can't move to the Wix Editor or Studio.",
  whyItMatters: [
    "Leaving Harmony depends on where you're going. Wix says a Harmony site can't be transferred to the Wix Editor or the Studio Editor, so that means building a new site and moving your Premium plan across. It can move to Studio Two with its pages, design, data and apps, though a Premium site then needs a Studio plan and can't go back.",
    "It also has the lowest ceiling of the three Wix editors. Wix still lists the CMS and Wix Multilingual among the features it's working on, and Harmony doesn't support site code. A business that will need CMS-driven pages, more than one language or custom functionality can outgrow it quickly.",
  ],
  howWeHandle: [
    "Before anyone starts a site in Harmony, we check what it needs to do over the next two years: a CMS, more than one language, bookings with custom rules or code all point to Wix Studio instead.",
    "If you're already on Harmony and have hit its limits, we rebuild the site in Wix Studio and move the Premium plan, contacts and products over using the routes Wix documents.",
    "Members can't be moved between sites, so we plan how existing members sign up again before launch.",
  ],
  mistakes: [
    "Starting a business site in Harmony that will need a CMS or multiple languages, then finding there's no path to the Wix Editor or Wix Studio without a rebuild.",
    "Assuming you can switch to any editor later. Wix only offers a move to Studio Two, and not yet for sites with custom elements generated in Harmony.",
    "Planning custom features around Velo. Harmony doesn't support site code; only snippets added as custom code.",
  ],
  faq: [
    {
      q: "Can I switch from Wix Harmony to the Wix Editor or Wix Studio?",
      a: "No. Wix says a site created with the Wix Harmony Editor can't be transferred to the Wix Editor or the Studio Editor. You build a new site in the other editor and reassign your Premium plan and domain to it. The exception is Studio Two: Wix lets you create a Studio Two version of a Harmony site that keeps its design.",
    },
    {
      q: "Does Wix Harmony have a CMS?",
      a: "Not yet. Wix lists the CMS among the apps it's working on bringing to Harmony, along with Wix Multilingual, Wix Hotels, Wix Music and Wix Referral Programs.",
    },
    {
      q: "Can you add code to a Wix Harmony site?",
      a: "Only snippets. Wix Harmony doesn't support site code such as page code, backend code, routers or scheduled jobs, though you can add HTML, JavaScript and CSS snippets as custom code.",
    },
  ],
  related: ["wix-studio", "editor-x", "wix-cms"],
  audit: {
    heading: "Built your site in Wix Harmony?",
    paragraph:
      "We'll review it by hand and tell you on video what's holding it back, and whether it has room to grow where it is.",
  },
  next: [
    {
      label: "Wix Harmony to Wix Studio",
      href: "/services/wix-harmony-to-wix-studio",
      desc: "What carries over, what doesn't, and how the move works.",
    },
    {
      label: "Wix Harmony vs Wix Studio",
      href: "/blog/wix-harmony-vs-wix-studio",
      desc: "Which editor fits your site, side by side.",
    },
    {
      label: "Wix vs Wix Studio",
      href: "/blog/wix-vs-wix-studio",
      desc: "All three Wix editors, and the ceiling test for choosing.",
    },
  ],
  sources: [
    {
      label: "Wix Studio blog: moving a Wix Harmony site to Studio Two",
      href: "https://www.wix.com/studio/blog/move-wix-harmony-site-to-studio-two",
      note: "Studio Two version created from Site Actions; keeps pages, design, data and apps; Premium sites need a Studio plan to publish; not for sites with custom Harmony elements",
      checked: "2027-01-02",
    },
    {
      label: "Wix Help Center: Introducing the Wix Harmony Editor",
      href: "https://support.wix.com/en/article/introducing-the-wix-harmony-editor",
      note: "Hybrid drag-and-drop and AI editor; a Harmony site can't be transferred to the Wix Editor or Studio Editor; features in development",
      checked: "2026-11-30",
    },
    {
      label: "Wix Help Center: The difference between Wix Editor and Wix Harmony",
      href: "https://support.wix.com/en/article/wix-harmony-editor-the-difference-between-wix-editor-and-wix-harmony",
      note: "Released January 2026; in-development list including CMS and Wix Multilingual (article updated 4 August 2026)",
      checked: "2026-11-30",
    },
    {
      label: "Wix for Developers: About Wix Harmony",
      href: "https://dev.wix.com/docs/develop-websites/articles/get-started/about-wix-harmony",
      note: "Built for self-creators without code; no site code; custom code snippets allowed (last updated 10 November 2026)",
      checked: "2026-11-30",
    },
    {
      label: "Wix Help Center: Moving members between sites",
      href: "https://support.wix.com/en/article/request-moving-members-from-one-site-to-another-in-your-wix-account",
      note: "Member lists can't be exported and imported between sites",
      checked: "2026-08-20",
    },
  ],
};
