import type { GlossaryTerm } from "../types";

export const websiteMigration: GlossaryTerm = {
  slug: "website-migration",
  publish: true,
  term: "Website migration",
  alsoCalled: ["Site migration", "Platform migration", "Site move"],
  category: "migration",
  topics: ["moving"],
  updated: "2026-11-30",
  seo: {
    title: "What is a website migration? And how to keep your rankings",
    description:
      "A website migration moves a site to a new platform, domain or URL structure. What carries over, what usually breaks, and how to move without losing search traffic.",
  },
  short:
    "A website migration is moving a site somewhere new: to another platform, such as WordPress to Wix Studio, to a new domain, or to a new URL structure. The content and design usually come with it in some form. What decides whether the move goes well is everything around them: redirects, page structure, forms, integrations and tracking.",
  summary: "Moving a site to a new platform, domain or URL structure without losing what it has earned.",
  whyItMatters: [
    "A migration is where most of a site's hidden value can be lost: pages that rank, links other sites point to, form connections, analytics history. None of it shows on the new design, so it's easy to launch a better-looking site that quietly performs worse.",
    "Google's guidance for site moves comes down to planning: map every old URL to its new one, redirect each with a permanent redirect, verify both versions in Search Console and expect rankings to fluctuate for a while, even when the move is done right.",
  ],
  howWeHandle: [
    "Before anything is built, we inventory the old site: every page, every URL with search traffic or links, every form and integration.",
    "Each old URL gets a 301 redirect to its closest new page, set up before launch, not after.",
    "After launch we watch Search Console for URLs still returning errors and fix them, and we keep the redirects in place.",
  ],
  mistakes: [
    "Treating the migration as a redesign. The design is the visible part; redirects, forms and tracking are what break.",
    "Launching first and planning redirects later. By then Google has already found the dead ends.",
    "Moving platform, domain and URL structure all at once without a map, so nobody can tell which change caused a drop.",
  ],
  faq: [
    {
      q: "Will I lose my Google rankings if I migrate my website?",
      a: "Not if it's planned. Rankings drop when old URLs disappear without redirects or ranking pages get cut. Google says some fluctuation is normal during a move, even when it's done right.",
    },
    {
      q: "How long does a website migration take?",
      a: "It depends on the size of the site and what has to be rebuilt. A small brochure site can move in a couple of weeks; a site with a store, members or a large blog takes longer, mostly in planning and checking rather than building.",
    },
    {
      q: "Can I migrate my website to Wix Studio myself?",
      a: "For a small site with few pages, no store or members and little search traffic, often yes. The more pages, stored data and Google traffic a site has, the more a mistake costs, and the more it's worth having someone who has done it before.",
    },
  ],
  related: ["301-redirect", "website-audit", "wix-studio", "domain-transfer", "404-error"],
  audit: {
    heading: "Planning a move?",
    paragraph:
      "Get a baseline first. We'll review your current site by hand and show you on video what's working in search, so the new one keeps it.",
  },
  next: [
    {
      label: "Website migration",
      href: "/services/website-migration",
      desc: "We move your site and keep what it has earned in search.",
    },
    {
      label: "Website migration checklist",
      href: "/resources/website-migration-checklist",
      desc: "Every step of a move, with free redirect map templates.",
    },
    {
      label: "Moving from WordPress to Wix Studio",
      href: "/services/wordpress-to-wix-studio",
      desc: "What transfers from WordPress, and what has to be rebuilt.",
    },
  ],
  sources: [
    {
      label: "Google Search Central: Site moves with URL changes",
      href: "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes",
      note: "URL mapping, redirects, verifying both sites, expected fluctuation after a move",
      checked: "2026-11-23",
    },
    {
      label: "Google Search Central: Redirects and Google Search",
      href: "https://developers.google.com/search/docs/crawling-indexing/301-redirects",
      note: "Permanent redirects for moved URLs",
      checked: "2026-11-23",
    },
    {
      label: "Search Console Help: Change of Address tool",
      href: "https://support.google.com/webmasters/answer/9370220?hl=en",
      note: "For domain changes; keep redirects at least 180 days",
      checked: "2026-11-23",
    },
  ],
};
