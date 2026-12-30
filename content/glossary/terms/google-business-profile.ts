import type { GlossaryTerm } from "../types";

// Second batch (11 Dec 2026). OWNER: check the "How Zenith Digital handles it" lines.
export const googleBusinessProfile: GlossaryTerm = {
  slug: "google-business-profile",
  publish: true,
  term: "Google Business Profile",
  alsoCalled: ["Google My Business", "GBP", "Google Maps listing"],
  category: "seo-aeo",
  topics: ["found"],
  updated: "2026-12-11",
  seo: {
    title: "What is a Google Business Profile? And how local ranking works",
    description:
      "A Google Business Profile is your free listing on Google Search and Maps. How Google ranks local results by relevance, distance and prominence, and what you can improve.",
  },
  short:
    "A Google Business Profile is a free listing that shows your business on Google Search and Google Maps, with your address, hours, photos and reviews. Google ranks local results mainly on relevance, distance and prominence, and you can't pay for a better position. Complete, accurate and verified profiles are more likely to appear.",
  summary: "Your free listing on Google Search and Maps, and the basis of local search results.",
  whyItMatters: [
    "For a business that serves a local area, the map listing is often seen before the website. People call, ask for directions or read reviews straight from it.",
    "It works with your website, not instead of it: the profile links to the site, and a site that clearly states what you do and where helps Google judge relevance.",
  ],
  howWeHandle: [
    "We make sure the business name, address and phone number match exactly on the profile and the website.",
    "Service pages on the site name the areas you cover, so the profile and site tell Google the same story.",
    "At handover we point clients to the profile tasks worth doing regularly: replying to reviews and adding real photos.",
  ],
  mistakes: [
    "Leaving the profile unverified or half filled in. Google says complete, accurate profiles are more likely to show in local results.",
    "Different addresses or phone numbers on the profile, the website and directories.",
    "Never replying to reviews, good or bad.",
  ],
  faq: [
    {
      q: "Is a Google Business Profile free?",
      a: "Yes. Creating and managing a Google Business Profile is free, and Google says there's no way to request or pay for a better local ranking.",
    },
    {
      q: "How does Google rank Google Business Profiles?",
      a: "Google says local results are mainly based on relevance, distance and prominence. Prominence draws on things like reviews and how well known the business is online.",
    },
    {
      q: "Is Google Business Profile the same as Google My Business?",
      a: "Yes. Google My Business was the earlier name for what's now called Google Business Profile.",
    },
  ],
  related: ["schema-markup", "aeo", "google-search-console"],
  audit: {
    heading: "Not showing up on Google Maps?",
    paragraph:
      "We'll review your site and listing by hand and show you on video what's holding you back locally.",
  },
  next: [
    {
      label: "SEO, AEO and PPC",
      href: "/services/seo-aeo-ppc",
      desc: "Local search, AI answers and ads for service businesses.",
    },
    {
      label: "Website and SEO package",
      href: "/services/website-and-seo",
      desc: "A new website and monthly work on Google and AI search, for one price.",
    },
    {
      label: "Websites for local businesses",
      href: "/industries/local-business",
      desc: "Sites built to turn local searches into calls.",
    },
    {
      label: "Websites for trades",
      href: "/industries/trades",
      desc: "Sites for trades that live on local search.",
    },
  ],
  sources: [
    {
      label: "Google Business Profile Help: Tips to improve your local ranking on Google",
      href: "https://support.google.com/business/answer/7091",
      note: "Relevance, distance and prominence; complete and accurate info; verify; respond to reviews; no way to pay for a better ranking",
      checked: "2026-12-11",
    },
  ],
};
