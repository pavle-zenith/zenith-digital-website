import type { GlossaryTerm } from "../types";

export const velo: GlossaryTerm = {
  slug: "velo",
  publish: true,
  term: "Velo",
  alsoCalled: ["Velo by Wix", "Wix Dev Mode", "Corvid"],
  category: "wix",
  topics: ["platform"],
  updated: "2026-11-30",
  seo: {
    title: "What is Velo by Wix? Custom code on a Wix site, explained",
    description:
      "Velo is Wix's development platform for adding custom code to a Wix site: page and backend code, databases, APIs and packages. What it can do, and where it doesn't work.",
  },
  short:
    "Velo is Wix's development platform for adding custom code to a Wix site. You turn on Dev Mode in the editor, then write JavaScript for pages and the backend, work with Wix's databases or external ones, call outside APIs and use npm packages. It works in the Wix Editor and Wix Studio, but not in Wix Harmony.",
  summary: "Wix's platform for adding custom code to a Wix site: page and backend code, data and APIs.",
  whyItMatters: [
    "Velo is what lets a Wix site do things the editor alone can't: custom forms and calculations, filtered listings, integrations with your CRM or booking system, member features. It's often the difference between \"we have to leave Wix\" and \"we can build it here\".",
    "It also sets a ceiling on which editor you choose. Wix's developer documentation says Harmony doesn't support site code, and points any project that needs it at the Wix Editor or Wix Studio.",
  ],
  howWeHandle: [
    "We reach for Velo before stacking third-party apps, because code we write is code we can maintain and you aren't paying monthly for an app to do one job.",
    "Custom features are documented at handover, so whoever works on the site next knows what the code does.",
    "When a project needs more than Velo can reasonably carry, we say so and price a custom build instead.",
  ],
  mistakes: [
    "Starting a site in Wix Harmony and planning custom features around Velo. Harmony doesn't support site code.",
    "Copying coded pages without checking the events. Wix says event handlers added through the Properties and Events panel stop working when copied.",
    "Installing several paid apps to do what a few lines of Velo would.",
  ],
  faq: [
    {
      q: "Does Velo work in Wix Studio?",
      a: "Yes. Velo works in the Wix Editor and Wix Studio. Wix Harmony is the exception: Wix's developer documentation says it doesn't support site code.",
    },
    {
      q: "What can you build with Velo?",
      a: "Page and backend code in JavaScript, databases through Wix Data or an external database, HTTP functions, npm packages, scheduled jobs and calls to outside APIs, all inside a Wix site.",
    },
    {
      q: "Is Velo the same as Corvid?",
      a: "Yes. Corvid was Velo's earlier name; Wix's help article for Velo still sits at an address that says \"corvid\".",
    },
  ],
  related: ["wix-studio", "wix-harmony", "headless-cms", "wix-headless", "wix-app-market"],
  audit: {
    heading: "Hit the limits of your Wix site?",
    paragraph:
      "We'll review it by hand and tell you on video what can be built where it is, and what can't.",
  },
  next: [
    {
      label: "Wix Studio development",
      href: "/services/wix-studio-development",
      desc: "Wix Studio sites that do what the editor can't.",
    },
    {
      label: "Should you move your Wix site to custom code?",
      href: "/blog/wix-to-custom-code",
      desc: "When Velo isn't enough, and what a custom build changes.",
    },
    {
      label: "Wix Studio vs Next.js",
      href: "/compare/wix-studio-vs-nextjs",
      desc: "Wix with code, or a fully custom site, side by side.",
    },
  ],
  sources: [
    {
      label: "Wix for Developers: About Velo",
      href: "https://dev.wix.com/docs/velo/articles/getting-started/about-velo",
      note: "Full-stack development platform; page code, backend code, web modules, packages, scheduled jobs (last updated 16 August 2026)",
      checked: "2026-11-30",
    },
    {
      label: "Wix Help Center: About Velo by Wix",
      href: "https://support.wix.com/en/article/about-velo-by-wix",
      note: "Dev Mode; Node.js backend; Wix Data and external databases; npm packages and HTTP functions",
      checked: "2026-11-30",
    },
    {
      label: "Wix for Developers: About Wix Harmony",
      href: "https://dev.wix.com/docs/develop-websites/articles/get-started/about-wix-harmony",
      note: "Harmony doesn't support site code; use the Wix Editor or Wix Studio for code",
      checked: "2026-11-30",
    },
    {
      label: "Wix for Developers: Copying and deleting coded sites, pages and elements",
      href: "https://dev.wix.com/docs/develop-websites/articles/coding-with-velo/overview/copying-and-deleting-coded-sites-pages-and-elements",
      note: "Event handlers added via the Properties and Events panel stop working when copied",
      checked: "2026-08-19",
    },
  ],
};
