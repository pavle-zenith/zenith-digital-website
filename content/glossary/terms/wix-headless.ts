import type { GlossaryTerm } from "../types";

// Second batch (11 Dec 2026). OWNER: check the "How Zenith Digital handles it" lines.
export const wixHeadless: GlossaryTerm = {
  slug: "wix-headless",
  publish: true,
  term: "Wix Headless",
  alsoCalled: ["Headless Wix", "Wix business APIs"],
  category: "wix",
  topics: ["platform"],
  updated: "2026-12-11",
  seo: {
    title: "What is Wix Headless? Wix's business tools behind a custom site",
    description:
      "Wix Headless lets a custom-built frontend use Wix's eCommerce, bookings, members, CMS and blog through its APIs. How it differs from Wix Studio, and when it makes sense.",
  },
  short:
    "Wix Headless lets you build a website's frontend on any tech stack and power it with Wix's business tools through their APIs: eCommerce, bookings, events, memberships, the CMS and the blog. The front of the site is custom code; Wix runs the business side behind it. The frontend can be hosted by Wix or on your own hosting.",
  summary: "Wix's business tools (store, bookings, members, CMS) powering a custom-coded frontend.",
  whyItMatters: [
    "It removes an old trade-off. You no longer have to choose between Wix's ready-made store, bookings and member features and a fully custom, very fast frontend: a headless build can have both.",
    "It also means a business already running on Wix can get a custom site without moving its products, bookings or members to a new system.",
  ],
  howWeHandle: [
    "We suggest Wix Headless when a site needs custom performance or design and Wix's business features, and the client is happy for a developer to own the frontend.",
    "When the team needs to edit pages visually themselves, we usually recommend Wix Studio instead, because a headless frontend is changed in code.",
    "We document which parts live in Wix and which live in the code, so whoever runs the site next knows where to look.",
  ],
  mistakes: [
    "Going headless for a simple brochure site. It adds a codebase to maintain where Wix Studio would do the job.",
    "Assuming the team can still edit layouts in the Wix editor. In a headless build, the frontend is code.",
    "Treating Wix Headless as the same thing as Velo. Velo adds code to a Wix-built site; headless replaces the Wix-built frontend entirely.",
  ],
  faq: [
    {
      q: "Is Wix Headless free?",
      a: "Wix says Wix Headless is free to start, with premium upgrades for things like payments, analytics and custom domains.",
    },
    {
      q: "What's the difference between Wix Headless and Wix Studio?",
      a: "Wix Studio is a visual editor where Wix builds and hosts the whole site. Wix Headless uses Wix only for the business side, such as the store or bookings, while the frontend is built in code on any stack.",
    },
    {
      q: "Which frameworks work with Wix Headless?",
      a: "Wix Headless works with any web framework. Wix recommends Astro when Wix manages the hosting, and supports other frameworks and self-hosting too.",
    },
  ],
  related: ["headless-cms", "velo", "wix-studio", "wix-cms"],
  audit: {
    heading: "Outgrowing your Wix site?",
    paragraph:
      "We'll review it by hand and tell you on video whether Wix Studio, Velo or a headless build fits what you need.",
  },
  next: [
    {
      label: "Custom website development",
      href: "/services/custom-website-development",
      desc: "Fast, custom-coded sites, with or without Wix behind them.",
    },
    {
      label: "Wix Studio vs Next.js",
      href: "/compare/wix-studio-vs-nextjs",
      desc: "A visual Wix build or a custom-coded site, compared.",
    },
    {
      label: "Should you move your Wix site to custom code?",
      href: "/blog/wix-to-custom-code",
      desc: "When the editor stops being enough.",
    },
  ],
  sources: [
    {
      label: "Wix for Developers: About Wix Headless",
      href: "https://dev.wix.com/docs/go-headless/get-started/about-wix-headless",
      note: "Custom frontend on any stack powered by Wix business APIs; eCommerce, bookings, events, memberships, CMS and blog; Wix-managed or self-managed hosting; free to start",
      checked: "2026-12-11",
    },
  ],
};
