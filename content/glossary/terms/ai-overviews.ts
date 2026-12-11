import type { GlossaryTerm } from "../types";

// Second batch (11 Dec 2026). OWNER: check the "How Zenith Digital handles it" lines.
export const aiOverviews: GlossaryTerm = {
  slug: "ai-overviews",
  publish: true,
  term: "AI Overviews",
  alsoCalled: ["Google AI Overviews", "AI Mode", "Google AI search"],
  category: "seo-aeo",
  topics: ["found"],
  updated: "2026-12-11",
  seo: {
    title: "What are Google AI Overviews? And how a site gets cited in them",
    description:
      "AI Overviews are Google's AI-written answers at the top of search, with links to the pages they draw on. How pages get included, and why Google says no special markup is needed.",
  },
  short:
    "AI Overviews are the AI-written answers Google shows at the top of some search results, with links to the web pages they draw on. To be eligible, a page must be indexed and able to appear in Google Search with a snippet. Google says no special markup or AI text files are needed: the same practices that help normal search apply.",
  summary: "Google's AI-written answers at the top of search, linking to the pages they draw on.",
  whyItMatters: [
    "For many questions, people now read Google's answer before any website. Being one of the pages it cites keeps your business in front of them, even when they don't scroll down.",
    "It also changes what a click is worth: people who click through from an AI answer have usually read the summary already and arrive further along in their decision.",
  ],
  howWeHandle: [
    "Pages answer the question they target in the first few sentences, in plain language, so they're easy to quote.",
    "We keep facts current and sourced, because a page with an outdated price or claim is less likely to be trusted.",
    "We track the generative AI reporting in Search Console where it's available, alongside normal search data.",
  ],
  mistakes: [
    "Paying for special \"AI optimisation\" markup. Google says there's no special schema.org markup needed for its AI features.",
    "Blocking snippets or indexing on the pages you want cited. A page has to be indexed and eligible for a snippet.",
    "Writing long introductions before the answer, so the quotable part is buried.",
  ],
  faq: [
    {
      q: "How do I get my site into Google AI Overviews?",
      a: "Make sure the page is indexed and eligible to show with a snippet, then answer the question clearly. Google says there's no special markup or file you need to add.",
    },
    {
      q: "What's the difference between AI Overviews and AI Mode?",
      a: "Both are generative AI features in Google Search. AI Overviews appear above normal results for some searches; AI Mode is a separate, conversational search experience. Google's guidance for site owners covers both.",
    },
    {
      q: "Can I see AI Overviews traffic in Google Search Console?",
      a: "Google says Search Console shows how people find your content through its generative AI features, including AI Overviews and AI Mode.",
    },
  ],
  related: ["aeo", "llms-txt", "schema-markup", "google-indexing"],
  audit: {
    heading: "Want your business in AI answers?",
    paragraph:
      "We'll review your key pages by hand and show you on video what's stopping them being cited, in fix order.",
  },
  next: [
    {
      label: "SEO, AEO and PPC",
      href: "/services/seo-aeo-ppc",
      desc: "Getting found in Google and quoted in AI answers.",
    },
    {
      label: "Is Wix Studio good for SEO?",
      href: "/blog/is-wix-studio-good-for-seo",
      desc: "What a Wix Studio site handles for search, and what it doesn't.",
    },
  ],
  sources: [
    {
      label: "Google Search Central: Optimizing your website for generative AI features on Google Search",
      href: "https://developers.google.com/search/docs/appearance/ai-features",
      note: "AI Overviews and AI Mode; must be indexed and eligible for a snippet; no special schema.org markup or AI text files needed; Search Console reporting",
      checked: "2026-12-11",
    },
  ],
};
