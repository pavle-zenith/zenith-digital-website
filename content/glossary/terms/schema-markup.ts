import type { GlossaryTerm } from "../types";

export const schemaMarkup: GlossaryTerm = {
  slug: "schema-markup",
  publish: true,
  term: "Schema markup",
  alsoCalled: ["Structured data", "Schema.org markup", "JSON-LD"],
  category: "seo-aeo",
  topics: ["found"],
  updated: "2026-11-30",
  seo: {
    title: "What is schema markup? Structured data in plain English",
    description:
      "Schema markup is code that tells search engines exactly what a page is about: a business, a product, a FAQ. What it does, what it doesn't guarantee, and how it's added.",
  },
  short:
    "Schema markup, also called structured data, is code added to a page that tells search engines exactly what the content is: a business and its address, a product and its price, an article and its author. Google reads it to understand the page and can use it for richer search results. Google recommends the JSON-LD format.",
  summary: "Code that tells search engines exactly what a page is: a business, a product, an article.",
  whyItMatters: [
    "Search engines are good at reading pages, but structured data removes the guesswork: this is the business name, this is the opening time, this is the price. It's what makes pages eligible for enhanced results like product details or breadcrumbs in Google.",
    "Two limits are worth knowing. Google says the markup must describe content that's actually visible on the page, and adding it doesn't guarantee an enhanced result. It also isn't required for Google's AI Overviews: Google says no special structured data is needed there.",
  ],
  howWeHandle: [
    "Every site we build gets the basics: who the business is, its pages and breadcrumbs, and the right type for each page, such as an article or a service.",
    "Markup only ever describes what's on the page, as Google requires.",
    "We validate it with Google's Rich Results Test before launch.",
  ],
  example:
    "Each term in this glossary carries DefinedTerm, FAQPage and BreadcrumbList markup describing exactly what's on the page.",
  mistakes: [
    "Marking up content that isn't on the page, such as reviews you don't show. Google says not to.",
    "Expecting markup to guarantee rich results. It makes a page eligible; Google decides.",
    "Leaving out required properties, which stops the page qualifying for an enhanced result at all.",
  ],
  faq: [
    {
      q: "Does schema markup help SEO?",
      a: "It helps search engines understand a page and makes it eligible for enhanced results, which can make a listing more useful to click. It isn't a ranking shortcut on its own.",
    },
    {
      q: "What format should schema markup use?",
      a: "Google supports JSON-LD, Microdata and RDFa, and recommends JSON-LD in most cases because it's the easiest to add and maintain.",
    },
    {
      q: "Do I need schema markup to appear in AI Overviews?",
      a: "No. Google says there's no special schema.org structured data you need to add to appear in AI Overviews or AI Mode.",
    },
  ],
  related: ["aeo", "llms-txt", "website-audit", "google-business-profile", "ai-overviews"],
  audit: {
    heading: "Not sure your structured data is right?",
    paragraph:
      "We'll review your site by hand and send a video on what search engines can and can't understand, in fix order.",
  },
  next: [
    {
      label: "SEO, AEO and PPC",
      href: "/services/seo-aeo-ppc",
      desc: "Technical SEO, structured data and AI search, done properly.",
    },
    {
      label: "Is Wix Studio good for SEO?",
      href: "/blog/is-wix-studio-good-for-seo",
      desc: "What Wix Studio adds for you, and what still needs doing.",
    },
  ],
  sources: [
    {
      label: "Google Search Central: Introduction to structured data markup",
      href: "https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data",
      note: "Definition; JSON-LD, Microdata and RDFa supported, JSON-LD recommended; markup must describe visible content; required properties for eligibility (last updated 10 December 2025)",
      checked: "2026-11-30",
    },
    {
      label: "Google Search Central: AI features and your website",
      href: "https://developers.google.com/search/docs/appearance/ai-features",
      note: "No special schema.org structured data needed for AI Overviews or AI Mode",
      checked: "2026-11-30",
    },
  ],
};
