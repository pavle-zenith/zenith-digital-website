import type { GlossaryTerm } from "../types";

// Second batch (11 Dec 2026). OWNER: check the "How Zenith Digital handles it" lines.
export const conversionRateOptimization: GlossaryTerm = {
  slug: "conversion-rate-optimization",
  publish: true,
  term: "Conversion rate optimisation",
  alsoCalled: ["CRO", "Conversion rate optimization", "Conversion optimisation"],
  category: "build",
  topics: ["planning", "running"],
  updated: "2026-12-11",
  seo: {
    title: "What is conversion rate optimisation? More enquiries, same traffic",
    description:
      "Conversion rate optimisation is improving a website so more visitors take the action you want, like booking a call or buying. How conversion rate is calculated, and where to start.",
  },
  short:
    "Conversion rate optimisation (CRO) is the work of improving a website so a bigger share of visitors take the action you want, such as booking a call, sending an enquiry or buying. Conversion rate is the number of conversions divided by the number of visits or interactions: 50 enquiries from 1,000 visits is a 5% conversion rate.",
  summary: "Improving a site so more of the same visitors book, enquire or buy.",
  whyItMatters: [
    "Getting more traffic is slow and often expensive. Converting more of the visitors you already have is usually the faster way to more enquiries, and it makes every future visitor worth more.",
    "It's also how you find out whether the problem is the traffic or the page: a page that gets visits but no enquiries has a conversion problem, not a traffic one.",
  ],
  howWeHandle: [
    "We set up tracking for the actions that matter, such as form submissions and booking clicks, before changing anything, so improvements can be measured.",
    "We start with the pages that get the most visits and the fewest enquiries.",
    "Changes are specific and tested one at a time where traffic allows: the headline, the offer, the proof near the button, the length of the form.",
  ],
  mistakes: [
    "Redesigning the whole site when one page and one form are the problem.",
    "Changing things without tracking conversions first, so nobody knows whether it helped.",
    "Copying another site's design instead of fixing what stops your own visitors.",
  ],
  faq: [
    {
      q: "How is conversion rate calculated?",
      a: "Divide the number of conversions by the number of visits or interactions in the same period. Google Ads gives the example of 50 conversions from 1,000 interactions as a 5% conversion rate.",
    },
    {
      q: "What's a good conversion rate for a website?",
      a: "It depends on the industry, the price and where visitors come from, so the most useful comparison is with your own site last month, not someone else's average.",
    },
    {
      q: "Is conversion rate optimisation the same as SEO?",
      a: "No. SEO brings more of the right visitors to the site; conversion rate optimisation turns more of those visitors into enquiries or sales. They work best together.",
    },
  ],
  related: ["landing-page", "website-audit", "core-web-vitals"],
  audit: {
    heading: "Getting visits but no enquiries?",
    paragraph:
      "We'll review your site by hand and show you on video what's stopping visitors from acting, in fix order.",
  },
  next: [
    {
      label: "Getting traffic but no enquiries?",
      href: "/blog/traffic-but-no-enquiries",
      desc: "Why visitors leave without getting in touch.",
    },
    {
      label: "Why are your ads getting clicks but no leads?",
      href: "/blog/ads-clicks-but-no-leads",
      desc: "When the ad works and the page doesn't.",
    },
    {
      label: "Landing pages",
      href: "/services/landing-pages",
      desc: "Pages built around one offer and one action.",
    },
  ],
  sources: [
    {
      label: "Google Ads Help: Conversion rate: Definition",
      href: "https://support.google.com/google-ads/answer/2684489",
      note: "Conversions divided by trackable interactions; 50 from 1,000 is 5%",
      checked: "2026-12-11",
    },
  ],
};
