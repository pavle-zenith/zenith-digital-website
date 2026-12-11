import type { GlossaryTerm } from "../types";

// Second batch (11 Dec 2026). OWNER: check the "How Zenith Digital handles it" lines.
export const wixMultilingual: GlossaryTerm = {
  slug: "wix-multilingual",
  publish: true,
  term: "Wix Multilingual",
  alsoCalled: ["Multilingual Wix site", "Wix translation"],
  category: "wix",
  topics: ["platform", "found"],
  updated: "2026-12-11",
  seo: {
    title: "What is Wix Multilingual? Translating a Wix site for search",
    description:
      "Wix Multilingual translates a Wix site into over 180 languages, manually or automatically, with separate SEO settings and hreflang tags per language. How it works and what to check.",
  },
  short:
    "Wix Multilingual is Wix's built-in tool for running a site in more than one language. You translate pages manually or automatically into over 180 languages, and each language can have its own text, images and SEO settings. Wix adds hreflang tags so search engines show visitors the version in their language.",
  summary: "Wix's built-in tool for translating a site into other languages, with SEO per language.",
  whyItMatters: [
    "If you sell to more than one country, a translated site reaches people searching in their own language, and Google can show them the right version instead of your English one.",
    "Done badly, it does the opposite: untranslated SEO titles, machine translations nobody checked and mixed-language pages look careless to visitors and confuse search engines.",
  ],
  howWeHandle: [
    "We plan languages before design, so layouts leave room for longer words in German or French.",
    "Automatic translation is a first draft: a native speaker or the client reviews every page before it goes live.",
    "Each language gets its own page titles, descriptions and URL slugs, written for how people search in that language.",
  ],
  mistakes: [
    "Publishing automatic translations without a human review.",
    "Translating the page text but leaving the SEO title, description and image alt text in English.",
    "Picking a URL structure (subdirectories, subdomains or language parameters) without thinking about it, then changing it later and moving every translated URL.",
  ],
  faq: [
    {
      q: "How many languages does Wix Multilingual support?",
      a: "Wix says Wix Multilingual can translate a site manually or automatically into over 180 languages.",
    },
    {
      q: "Does Wix Multilingual handle hreflang tags?",
      a: "Yes. Wix adds hreflang and x-default tags to multilingual pages automatically, so search engines can match each language version to the right visitors.",
    },
    {
      q: "Can each language have its own SEO settings in Wix Multilingual?",
      a: "Yes. Each language can have its own page titles, descriptions, URL slugs, image alt text and links.",
    },
  ],
  related: ["wix-studio", "canonical-tag", "google-indexing"],
  audit: {
    heading: "Selling in more than one language?",
    paragraph:
      "We'll review your site by hand and show you on video what each language version is missing, in fix order.",
  },
  next: [
    {
      label: "Wix Studio website design",
      href: "/services/wix-studio-website-design",
      desc: "Wix Studio sites designed for every language you sell in.",
    },
    {
      label: "Is Wix Studio good for SEO?",
      href: "/blog/is-wix-studio-good-for-seo",
      desc: "What Wix Studio handles for search, and what you still have to do.",
    },
  ],
  sources: [
    {
      label: "Wix Help Center: Wix Multilingual: An Overview",
      href: "https://support.wix.com/en/article/wix-multilingual-an-overview",
      note: "Manual or automatic translation into over 180 languages; subdirectories, subdomains or language parameters",
      checked: "2026-12-11",
    },
    {
      label: "Wix Help Center: Wix Multilingual: Optimizing SEO Settings for Multilingual Sites",
      href: "https://support.wix.com/en/article/wix-multilingual-optimizing-seo-settings-for-multilingual-sites",
      note: "Automatic hreflang and x-default tags; per-language titles, descriptions, slugs and alt text",
      checked: "2026-12-11",
    },
  ],
};
