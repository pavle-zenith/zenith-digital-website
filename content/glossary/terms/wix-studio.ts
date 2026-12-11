import type { GlossaryTerm } from "../types";

// OWNER: check the three "How Zenith Digital handles it" lines describe how
// you actually work before publishing.
export const wixStudio: GlossaryTerm = {
  slug: "wix-studio",
  publish: true,
  term: "Wix Studio",
  alsoCalled: ["Studio Editor", "Wix Studio Editor"],
  category: "wix",
  topics: ["platform"],
  updated: "2026-11-30",
  seo: {
    title: "What is Wix Studio? Definition and how it differs from Wix",
    description:
      "Wix Studio is Wix's platform for agencies and professional designers, separate from the standard Wix Editor. What it is, what it adds and when it's worth it.",
  },
  short:
    "Wix Studio is Wix's website platform for agencies and professional designers. It's a separate product from the standard Wix Editor, with its own editor, responsive layouts you control at every breakpoint, a workspace for managing many client sites, and built-in tools for adding code. Wix released it in August 2023.",
  summary:
    "Wix's separate platform for agencies and designers, with full control over every screen size.",
  whyItMatters: [
    "Wix Studio isn't a premium tier of Wix. A site built in the standard Wix Editor doesn't open in the Studio Editor, so which one your site sits on decides how much control a designer has over each screen size, how much custom code the site can carry, and what it can grow into.",
    "Since May 2026, a Wix Editor site can create a Studio version that keeps its dashboard, business data and apps. The design doesn't come with it, so the pages are rebuilt in the Studio Editor.",
  ],
  howWeHandle: [
    "We design and build Wix sites in Wix Studio, so desktop, tablet and mobile are each laid out on purpose rather than squeezed down from desktop.",
    "We set the site up so your team edits text, images and CMS items from the dashboard and editor without breaking the layout.",
    "When a site needs something the editor can't do, we add it with Velo code instead of stacking third-party apps.",
  ],
  example:
    "Knode AI's site moved from classic Wix to Wix Studio. The project is listed on our Wix Marketplace partner profile.",
  mistakes: [
    "Treating Wix Studio as a bigger Wix plan. It's a separate product with its own editor and its own plans.",
    "Expecting the design to carry over from the Wix Editor. Wix's Studio version route keeps business data and apps, not the pages.",
    "Publishing the Studio version before it's finished. Publishing it unpublishes the Wix Editor version for good.",
  ],
  faq: [
    {
      q: "Is Wix Studio the same as Wix?",
      a: "No. Wix Studio and the standard Wix Editor are two products from the same company. They have different editors, and a site built in one doesn't open in the other.",
    },
    {
      q: "Can I move my Wix site to Wix Studio?",
      a: "Yes, but the design is rebuilt. Since May 2026, a Wix Editor site on a Premium plan can create a Studio version that keeps its dashboard, business data and apps, while the pages are rebuilt in the Studio Editor.",
    },
    {
      q: "Who is Wix Studio for?",
      a: "Wix built Wix Studio for agencies and freelancers. Businesses benefit when they want a designer-built site their own team can still edit, without moving off Wix.",
    },
  ],
  related: ["wix-harmony", "editor-x", "301-redirect", "wix-cms", "responsive-design"],
  audit: {
    heading: "Is your Wix site doing its job?",
    paragraph:
      "Send us the address. We'll review it by hand and send a video on what's costing you enquiries, and whether Wix Studio would fix it.",
  },
  next: [
    {
      label: "Wix vs Wix Studio",
      href: "/blog/wix-vs-wix-studio",
      desc: "What actually differs, where Harmony fits, and which one your site needs.",
    },
    {
      label: "Moving from Wix Editor to Wix Studio",
      href: "/services/wix-classic-to-wix-studio",
      desc: "The two routes Wix documents, and what carries over on each.",
    },
    {
      label: "Wix Studio website design",
      href: "/services/wix-studio-website-design",
      desc: "Wix Studio sites that win enquiries, and your team can edit.",
    },
  ],
  sources: [
    {
      label: "Wix press release: Introducing Wix Studio (1 August 2023)",
      href: "https://www.nasdaq.com/press-release/introducing-wix-studio-the-ultimate-web-creation-platform-for-agencies-and",
      note: "Release date, audience (agencies and freelancers), breakpoint control, client workspace, code tools",
      checked: "2026-11-30",
    },
    {
      label: "Wix press release: Wix Studio open to all global users (16 October 2023)",
      href: "https://www.nasdaq.com/press-release/wix-studio-the-ultimate-web-creation-platform-for-agencies-and-freelancers-now",
      note: "Launched to Wix Partners first, then opened to all agencies and freelancers",
      checked: "2026-11-30",
    },
    {
      label: "Wix Help Center: Creating a Studio version of a Wix Editor site",
      href: "https://support.wix.com/en/article/studio-editor-creating-a-studio-version-of-a-wix-editor-site",
      note: "May 2026 route: keeps dashboard, business data and apps, not the design; publishing unpublishes the Editor version",
      checked: "2026-11-17",
    },
    {
      label: "Wix Marketplace: Zenith Digital partner profile",
      href: "https://www.wix.com/studio/community/partners/zenith-digital",
      note: "Knode AI's Classic Wix to Wix Studio project",
      checked: "2026-08-19",
    },
  ],
};
