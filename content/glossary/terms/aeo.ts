import type { GlossaryTerm } from "../types";

export const aeo: GlossaryTerm = {
  slug: "aeo",
  publish: true,
  term: "AEO (answer engine optimisation)",
  alsoCalled: ["Answer engine optimization", "AI search optimisation", "LLM SEO"],
  category: "seo-aeo",
  topics: ["found"],
  updated: "2026-11-30",
  seo: {
    title: "What is AEO (answer engine optimisation)? A plain explanation",
    description:
      "AEO is the work of getting your pages quoted and cited in AI answers from Google, ChatGPT and other assistants. What it involves, what's hype, and where to start.",
  },
  short:
    "AEO, answer engine optimisation, is the work of getting your website quoted and cited when people ask AI tools a question: Google's AI Overviews and AI Mode, ChatGPT search, Perplexity and similar. In practice it's good SEO plus content written so a short, accurate answer can be lifted straight off the page, and making sure the AI crawlers are allowed in.",
  summary: "Getting your pages quoted and cited in AI answers from Google, ChatGPT and other assistants.",
  whyItMatters: [
    "More searches now end in an AI answer rather than a list of links. If your page is the source that answer quotes, your name is in front of the buyer even when they don't click; if it isn't, a competitor's is.",
    "It's also full of hype. Google says there are no special requirements or new files needed to appear in AI Overviews or AI Mode: a page has to be indexed and eligible to show with a snippet. Most of AEO is doing the fundamentals well.",
  ],
  howWeHandle: [
    "Every key page answers its main question in the first two or three sentences, in plain words, so it can be quoted as it stands.",
    "We check that Google and the AI search crawlers can reach the site. OpenAI, for example, says sites that block OAI-SearchBot won't be shown in ChatGPT search answers.",
    "Claims are specific and sourced, with dates, because a vague page has nothing worth citing.",
  ],
  mistakes: [
    "Buying an \"AI optimisation\" package that's mostly new files and markup. Google says none is required for its AI features.",
    "Blocking AI crawlers by accident in robots.txt or a security setting, then wondering why you never appear.",
    "Burying the answer under a long introduction. AI answers quote the clearest sentence on the page, wherever it is.",
  ],
  faq: [
    {
      q: "Is AEO different from SEO?",
      a: "Mostly no. AEO builds on SEO: a page has to be indexed and trusted before any AI answer can use it. The difference is in how content is written, with direct, quotable answers near the top.",
    },
    {
      q: "Do I need special markup or files for AI Overviews?",
      a: "No. Google says there are no additional requirements, special schema or AI text files needed to appear in AI Overviews or AI Mode. The page must be indexed and eligible to show with a snippet.",
    },
    {
      q: "How do I show up in ChatGPT search?",
      a: "Start by letting OpenAI's search crawler in. OpenAI says sites that opt out of OAI-SearchBot won't be shown in ChatGPT search answers. After that, it's clear, specific content that answers the question.",
    },
  ],
  related: ["llms-txt", "schema-markup", "website-audit", "ai-overviews"],
  audit: {
    heading: "Is your site visible to AI search?",
    paragraph:
      "We'll review it by hand and send a video on what's stopping Google and AI answers from using it, in fix order.",
  },
  next: [
    {
      label: "SEO, AEO and PPC",
      href: "/services/seo-aeo-ppc",
      desc: "Getting found on Google and in AI answers.",
    },
    {
      label: "Website and SEO package",
      href: "/services/website-and-seo",
      desc: "A new website, then monthly work on Google and AI answers, for one price.",
    },
    {
      label: "Is Wix Studio good for SEO?",
      href: "/blog/is-wix-studio-good-for-seo",
      desc: "What Wix Studio handles for you, and what it doesn't.",
    },
    {
      label: "Free website audit",
      href: "/free-website-audit",
      desc: "Includes a check on how findable your site is.",
    },
  ],
  sources: [
    {
      label: "Google Search Central: AI features and your website",
      href: "https://developers.google.com/search/docs/appearance/ai-features",
      note: "No additional requirements, special schema or AI text files to appear in AI Overviews or AI Mode; page must be indexed and snippet-eligible (last updated 10 December 2025)",
      checked: "2026-11-30",
    },
    {
      label: "OpenAI: Overview of OpenAI crawlers",
      href: "https://developers.openai.com/api/docs/bots",
      note: "OAI-SearchBot surfaces sites in ChatGPT search; opted-out sites aren't shown in ChatGPT search answers",
      checked: "2026-11-30",
    },
  ],
};
