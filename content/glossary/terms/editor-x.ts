import type { GlossaryTerm } from "../types";

// People still search Editor X tutorials, pricing and comparisons ("webflow
// vs editor x"), so the entry exists to say where it went.
// OWNER: Wix's two pages disagree on timing (one says the move "starts in
// November", the FAQ says it completed in January 2025). The entry uses the
// FAQ's completed date.
export const editorX: GlossaryTerm = {
  slug: "editor-x",
  publish: true,
  term: "Editor X",
  category: "wix",
  topics: ["platform"],
  updated: "2026-11-30",
  seo: {
    title: "What was Editor X? Where it went and what replaced it",
    description:
      "Editor X was Wix's earlier platform for designers. Wix replaced it with Wix Studio, and every Editor X site has moved to the Studio Editor. What changed for you.",
  },
  short:
    "Editor X was Wix's earlier website editor for designers and agencies. Wix replaced it with Wix Studio: you can no longer create Editor X sites, and Wix says every Editor X site was moved to the Studio Editor by January 2025, with the live sites unchanged.",
  summary:
    "Wix's earlier editor for designers, replaced by Wix Studio. Every Editor X site has moved over.",
  whyItMatters: [
    "A lot of tutorials, templates and comparisons still say Editor X. If you're reading one, it now applies to Wix Studio, and some of the details will have changed.",
    "If your site was built on Editor X, it already runs in the Studio Editor. Wix kept the live site, dashboard data, SEO settings, Premium plan, domain and Velo code, but a few older features, such as vertical sections, can now only be removed, not edited.",
  ],
  howWeHandle: [
    "When we take over a site that started on Editor X, we check for the features Wix froze in the move (vertical sections, some click and hover interactions, image scroll effects) and rebuild them in Studio before changing that part of the page.",
    "We confirm which plan the site is on. Wix lets an old Editor X plan stay connected while it's renewed, and switching to a Studio plan can mean losing some features, so it's worth checking before you change anything.",
  ],
  mistakes: [
    "Following an Editor X tutorial step by step in the Studio Editor. Menus and some features have moved or changed.",
    "Deleting an old vertical section or scroll effect to tidy it up. Wix says those can't be added back once removed.",
    "Switching an old Editor X plan to a Studio plan without checking what's included.",
  ],
  faq: [
    {
      q: "Does Editor X still exist?",
      a: "No. Wix says Editor X completed its transition to Wix Studio in January 2025, and new Editor X sites can't be created.",
    },
    {
      q: "Is Editor X the same as Wix Studio?",
      a: "Wix Studio replaced Editor X. Editor X sites were updated to the Studio Editor, which adds a workspace for managing many sites and more tools for code.",
    },
    {
      q: "Does my old Editor X Premium plan still work?",
      a: "Yes, as long as you keep renewing it. Wix says the plan stays connected to the site, and switching to a Studio plan is optional but may mean losing some existing features.",
    },
  ],
  related: ["wix-studio", "wix-harmony", "responsive-design"],
  audit: {
    heading: "Still running a site that began in Editor X?",
    paragraph:
      "It runs in the Studio Editor now. We'll review it by hand and send a video on what to fix first.",
  },
  next: [
    {
      label: "Wix vs Wix Studio",
      href: "/blog/wix-vs-wix-studio",
      desc: "Where Wix Studio came from, and how it differs from the standard Wix Editor.",
    },
    {
      label: "Wix Studio vs Webflow",
      href: "/compare/wix-studio-vs-webflow",
      desc: "The comparison people used to make with Editor X, brought up to date.",
    },
    {
      label: "Wix Studio development",
      href: "/services/wix-studio-development",
      desc: "Wix Studio sites that do what the editor can't.",
    },
  ],
  sources: [
    {
      label: "Wix Help Center: Wix Studio FAQs, transitioning from Editor X",
      href: "https://support.wix.com/en/article/wix-studio-faqs-transitioning-from-editor-x",
      note: "Transition completed in January 2025; all Editor X sites updated to the Studio Editor without affecting live performance",
      checked: "2026-11-30",
    },
    {
      label: "Wix Help Center: Updating an Editor X site to the Studio Editor",
      href: "https://support.wix.com/en/article/updating-an-editor-x-site-to-the-studio-editor",
      note: "No new Editor X sites; what carries over (live site, dashboard data, SEO settings, plans, domains, Velo code) and what's frozen (vertical sections, some interactions, scroll effects); plan stays connected while renewed",
      checked: "2026-11-30",
    },
  ],
};
