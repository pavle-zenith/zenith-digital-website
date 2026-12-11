import type { GlossaryTerm } from "../types";

// Backed by "website audit agency" (59 impressions) and the "free website
// audit" searches. OWNER: confirm the three audit areas match the free audit.
export const websiteAudit: GlossaryTerm = {
  slug: "website-audit",
  publish: true,
  term: "Website audit",
  alsoCalled: ["Site audit", "Website review", "SEO audit"],
  category: "seo-aeo",
  topics: ["planning", "found"],
  updated: "2026-11-30",
  seo: {
    title: "What is a website audit? What it checks and when you need one",
    description:
      "A website audit is a structured review of what's stopping a site from bringing in business: search visibility, speed, structure and how well it turns visitors into enquiries.",
  },
  short:
    "A website audit is a structured review of what's holding a website back. A useful one covers three things: whether Google and AI answer engines can find and understand the site, whether it works well on every device, and whether visitors who arrive actually turn into enquiries. It ends with a short list of fixes in order of impact.",
  summary: "A structured review of what's stopping a site from being found and bringing in enquiries.",
  whyItMatters: [
    "Most underperforming sites aren't failing for one dramatic reason. It's a page Google can't index, a form that quietly stopped sending, a slow mobile layout, a homepage that doesn't say what the business does. An audit finds those before you spend money on a redesign or ads.",
    "It's also the honest way to decide whether you need a new site at all. Sometimes the fix is three changes to the one you have.",
  ],
  howWeHandle: [
    "Every audit is reviewed by a person, not just a tool, and comes back as a short video walkthrough of what to fix first.",
    "We check what Google needs to show a page at all (indexing and snippets), the technical basics, mobile layout and the path from visit to enquiry.",
    "You get the findings whether or not you work with us, and we'll tell you if the right answer is to keep the site you have.",
  ],
  mistakes: [
    "Treating an automated score as an audit. A tool can flag 200 warnings; it can't tell you which three matter for your business.",
    "Auditing only SEO. A site that ranks but doesn't convert has the same problem as one nobody finds.",
    "Commissioning a redesign before an audit, then rebuilding the same problems into the new site.",
  ],
  faq: [
    {
      q: "How much does a website audit cost?",
      a: "It ranges from free automated reports to paid consultancy. Zenith Digital's audit is free, hand-reviewed and delivered as a video walkthrough within 2 business days.",
    },
    {
      q: "What does a website audit include?",
      a: "At minimum: whether search engines can index and show your pages, technical and speed issues, how the site works on mobile, and whether the content and forms turn visitors into enquiries, with the fixes ranked by impact.",
    },
    {
      q: "Why isn't my website showing up on Google?",
      a: "Usually because pages aren't indexed, are blocked from crawling, or don't answer what people search for. Google says a page must be indexed and eligible for a snippet to appear in Search and its AI features.",
    },
  ],
  related: ["aeo", "schema-markup", "website-migration", "conversion-rate-optimization", "core-web-vitals"],
  audit: {
    heading: "Want one for your site?",
    paragraph:
      "Send us the address. We'll review it by hand and send a video walkthrough of what to fix first, within 2 business days.",
  },
  next: [
    {
      label: "Free website audit",
      href: "/free-website-audit",
      desc: "Hand-reviewed, with a video walkthrough of what to fix first.",
    },
    {
      label: "Why isn't my Wix website showing up on Google?",
      href: "/blog/wix-website-not-showing-on-google",
      desc: "The usual reasons, and how to check each one.",
    },
    {
      label: "Why does your website get traffic but no enquiries?",
      href: "/blog/traffic-but-no-enquiries",
      desc: "When people arrive but don't get in touch.",
    },
  ],
  sources: [
    {
      label: "Google Search Central: AI features and your website",
      href: "https://developers.google.com/search/docs/appearance/ai-features",
      note: "A page must be indexed and eligible to be shown with a snippet to appear in Search and its AI features",
      checked: "2026-11-30",
    },
  ],
};
