import type { GlossaryTerm } from "../types";

// The example is the homepage's own MOD line; keep them in step.
export const landingPage: GlossaryTerm = {
  slug: "landing-page",
  publish: true,
  // Held until the post it links /blog/ads-clicks-but-no-leads is live (scheduled for 8 Dec).
  releaseDate: "2026-12-08",
  term: "Landing page",
  alsoCalled: ["Campaign landing page", "Ad landing page"],
  category: "build",
  topics: ["planning"],
  updated: "2026-11-30",
  seo: {
    title: "What is a landing page? And what makes one convert",
    description:
      "A landing page is a single page built for one offer and one action, usually the page an ad or email sends people to. What belongs on one, and what Google Ads looks for.",
  },
  short:
    "A landing page is a single page built around one offer and one action, such as booking a call, buying a product or signing up. It's usually where an ad, email or campaign sends people, so it drops the distractions of a full website and keeps everything focused on that offer. Google Ads rates how relevant and useful it is to the people who click.",
  summary: "A single page built around one offer and one action, usually where an ad sends people.",
  whyItMatters: [
    "Sending paid traffic to a homepage is the most common way ads waste money: the visitor clicked on one offer and lands on a page about everything. A focused landing page matches the ad, answers the obvious questions and makes the next step obvious.",
    "It affects what you pay, too. Google Ads measures landing page experience, how relevant and useful the page is likely to be to people who click, and reports it as above average, average or below average for each keyword.",
  ],
  howWeHandle: [
    "One page, one offer, one action: the headline matches the ad or campaign that sends people there.",
    "Proof sits next to the ask: real testimonials, results and clear pricing or next steps.",
    "Forms are short and tracked, so you can see which campaign produced which enquiry.",
  ],
  example:
    "We've built more than 15 landing pages for MOD Digital's marketing campaigns, which generated over EUR 1M in client revenue.",
  mistakes: [
    "Sending ads to the homepage instead of a page about the offer in the ad.",
    "Adding full site navigation, which gives visitors a dozen ways to leave before they act.",
    "A headline that doesn't match the ad, so people who clicked can't tell they're in the right place.",
  ],
  faq: [
    {
      q: "What's the difference between a landing page and a website?",
      a: "A website covers the whole business and lets people explore. A landing page covers one offer and asks for one action, usually for people arriving from an ad or campaign.",
    },
    {
      q: "How does Google Ads judge a landing page?",
      a: "Google Ads estimates how relevant and useful the page will be to people who click your ad, and rates landing page experience as above average, average or below average for each keyword.",
    },
    {
      q: "Can I build a landing page on Wix Studio?",
      a: "Yes. Wix Studio handles single-page campaigns well, including forms connected to Wix's CRM. For very high-traffic or heavily tested campaigns, a custom-coded page can be faster.",
    },
  ],
  related: ["headless-cms", "website-audit", "conversion-rate-optimization"],
  audit: {
    heading: "Ads getting clicks but no enquiries?",
    paragraph:
      "Send us the page. We'll review it by hand and send a video on what's stopping visitors from acting, in fix order.",
  },
  next: [
    {
      label: "Landing pages",
      href: "/services/landing-pages",
      desc: "Campaign pages built around one offer and one action.",
    },
    {
      label: "Why are your ads getting clicks but no leads?",
      href: "/blog/ads-clicks-but-no-leads",
      desc: "When the ad works and the page doesn't.",
    },
    {
      label: "MOD Digital case study",
      href: "/case-studies/mod-digital",
      desc: "Landing pages for marketing campaigns, built as a partner.",
    },
  ],
  sources: [
    {
      label: "Google Ads Help: Landing page experience",
      href: "https://support.google.com/google-ads/answer/1659694",
      note: "How Google Ads estimates landing page relevance and usefulness; above average, average and below average statuses",
      checked: "2026-11-30",
    },
  ],
};
