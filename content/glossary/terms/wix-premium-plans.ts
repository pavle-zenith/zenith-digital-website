import type { GlossaryTerm } from "../types";

// No prices on purpose: Wix changes them, and the pricing post owns the numbers.
export const wixPremiumPlans: GlossaryTerm = {
  slug: "wix-premium-plans",
  publish: true,
  // Held until the post it links /blog/business-website-cost is live (scheduled for 1 Dec).
  releaseDate: "2026-12-01",
  term: "Wix Premium plans",
  alsoCalled: ["Wix plans", "Wix site plans", "Wix Studio plans"],
  category: "wix",
  topics: ["planning", "running"],
  updated: "2026-11-30",
  seo: {
    title: "Wix Premium plans explained: what you get and what you don't",
    description:
      "A Wix Premium plan is the paid upgrade a Wix site needs for its own domain, no Wix ads and online payments. What a plan covers, and why Wix Studio plans are separate.",
  },
  short:
    "A Wix Premium plan is the paid upgrade a Wix site needs to run as a business site. It lets you connect your own domain, removes Wix ads, and unlocks online payments and more storage. Each plan covers one site, and Wix Studio and Studio Two sites use separate Studio plans that can't be moved to Wix Editor sites.",
  summary: "The paid upgrade a Wix site needs for its own domain, no Wix ads and online payments.",
  whyItMatters: [
    "A free Wix site runs on a wixsite.com address with Wix ads on every page, and it can't take payments. For a business, the plan isn't optional; the question is which one.",
    "Plans are per site and per product. A plan bought for a Wix Editor site doesn't cover a Wix Studio site, and if a plan lapses, Wix says the site reverts to a free Wix address and your domain is disconnected.",
  ],
  howWeHandle: [
    "We price the plan into every proposal separately from our fee, so you see what Wix charges and what we charge.",
    "Plans sit in your name, on your Wix account, so the site and its billing stay yours.",
    "When we move a site to Wix Studio, we plan how the existing plan is reassigned or upgraded so you don't pay twice.",
  ],
  mistakes: [
    "Launching a business site on a free plan. Wix ads and a wixsite.com address cost trust from the first visit.",
    "Buying a Wix Editor plan for a site you're about to rebuild in Wix Studio. Wix says the two plan types can't be transferred to each other.",
    "Letting a plan lapse. Wix says the site reverts to a free Wix address and any connected domain is disconnected.",
  ],
  faq: [
    {
      q: "Do I need a Wix Premium plan?",
      a: "For a business site, yes. Without one, your site runs on a wixsite.com address, shows Wix ads on every page and can't accept online payments.",
    },
    {
      q: "Can I use my Wix Premium plan on a Wix Studio site?",
      a: "Not directly. Wix says Wix Studio plans can't be transferred to Wix Editor sites and the other way round, so moving to Studio means upgrading to a Studio plan.",
    },
    {
      q: "Can I get a refund on a Wix Premium plan?",
      a: "Wix offers a 14-day money-back guarantee on first-time Premium plan purchases. Renewals and upgrades aren't covered.",
    },
  ],
  related: ["wix-editor", "wix-studio", "wix-studio-two"],
  audit: {
    heading: "Paying for a Wix plan that isn't paying off?",
    paragraph:
      "We'll review your site by hand and send a video on what's costing you enquiries, in the order we'd fix it.",
  },
  next: [
    {
      label: "How much does a Wix Studio website cost?",
      href: "/blog/wix-studio-pricing",
      desc: "The plan, the build and what else to budget for.",
    },
    {
      label: "How much should a business website cost?",
      href: "/blog/business-website-cost",
      desc: "What drives the price, whatever the platform.",
    },
    {
      label: "Wix Studio website design",
      href: "/services/wix-studio-website-design",
      desc: "A Wix Studio site your team can edit, priced up front.",
    },
  ],
  sources: [
    {
      label: "Wix Help Center: Upgrading your Wix site",
      href: "https://support.wix.com/en/article/upgrading-your-site-to-a-premium-plan",
      note: "Free site limits (wixsite.com address, Wix ads, no payments); one plan per site; Studio plans not transferable to Editor sites; 14-day money-back guarantee; expiry reverts the site",
      checked: "2026-11-30",
    },
  ],
};
