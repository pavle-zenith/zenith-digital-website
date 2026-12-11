import type { GlossaryTerm } from "../types";

// Second batch (11 Dec 2026). OWNER: check the "How Zenith Digital handles it" lines.
export const websiteMaintenance: GlossaryTerm = {
  slug: "website-maintenance",
  publish: true,
  term: "Website maintenance",
  alsoCalled: ["Website care plan", "Website upkeep", "Website support"],
  category: "build",
  topics: ["running"],
  updated: "2026-12-11",
  seo: {
    title: "What is website maintenance? What a site needs after launch",
    description:
      "Website maintenance is the ongoing work that keeps a site secure, accurate and working after launch. What the platform handles for you, and what still needs a person.",
  },
  short:
    "Website maintenance is the ongoing work that keeps a site secure, up to date and working after it launches: content updates, fixing broken links and forms, checking search performance and keeping integrations running. On hosted platforms such as Wix, the platform handles servers, security updates and SSL, so maintenance is mostly about the content and the business side.",
  summary: "The ongoing work that keeps a site secure, accurate and working after launch.",
  whyItMatters: [
    "A website starts going out of date the day it launches: prices change, staff leave, offers end and forms quietly stop sending. Visitors notice before the business does.",
    "On self-hosted sites, skipped updates are also a security risk. On hosted platforms like Wix, the platform covers security, but nobody covers your content unless someone is responsible for it.",
  ],
  howWeHandle: [
    "We hand over every site with a short list of what the team can update themselves and how.",
    "For clients on a care plan, we check forms, broken links and Search Console regularly and fix issues before they cost enquiries.",
    "Changes are agreed in plain language, with the hours or price confirmed before work starts.",
  ],
  mistakes: [
    "Assuming a hosted platform means no maintenance. Wix handles security and hosting, not your content or forms.",
    "Not testing the contact form after changes, and losing enquiries for weeks.",
    "Keeping the site's logins with one person or an old agency, so nobody can make a quick fix.",
  ],
  faq: [
    {
      q: "Does a Wix site need maintenance?",
      a: "Yes, but less than a self-hosted site. Wix handles hosting, SSL and security monitoring, so maintenance on Wix is mostly keeping content, forms and integrations accurate and working.",
    },
    {
      q: "What does website maintenance include?",
      a: "Usually content updates, checking forms and links, monitoring search performance and keeping integrations working. On self-hosted sites it also includes software and security updates.",
    },
    {
      q: "Is website maintenance the same as hosting?",
      a: "No. Hosting is where the site lives. Maintenance is the ongoing work of keeping what's on it accurate, secure and working.",
    },
  ],
  related: ["website-audit", "google-search-console", "404-error", "wix-app-market"],
  audit: {
    heading: "Not sure what's broken on your site?",
    paragraph:
      "We'll review it by hand and show you on video what needs fixing, in order of what it's costing you.",
  },
  next: [
    {
      label: "Pricing",
      href: "/pricing",
      desc: "What a site costs to build and to look after.",
    },
    {
      label: "How much does a business website cost?",
      href: "/blog/business-website-cost",
      desc: "Build costs and the running costs people forget.",
    },
  ],
  sources: [
    {
      label: "Wix Help Center: Wix Security Measures Overview",
      href: "https://support.wix.com/en/article/wix-security-measures-overview",
      note: "HTTPS automatically enabled; TLS 1.2+ with automatic SSL; regular vulnerability scanning; 24/7 security monitoring",
      checked: "2026-12-11",
    },
  ],
};
