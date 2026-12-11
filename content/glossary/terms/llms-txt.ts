import type { GlossaryTerm } from "../types";

// Deliberately honest about status: a proposal, not a standard, and Google
// says it isn't needed for its AI features. That candour is the angle.
export const llmsTxt: GlossaryTerm = {
  slug: "llms-txt",
  publish: true,
  term: "llms.txt",
  alsoCalled: ["llms.txt file", "/llms.txt"],
  category: "seo-aeo",
  topics: ["found"],
  updated: "2026-11-30",
  seo: {
    title: "What is llms.txt? What it does, and what it doesn't",
    description:
      "llms.txt is a proposed Markdown file that gives AI tools a short, clean summary of your site. Who proposed it, how it works, and why it's not a ranking shortcut.",
  },
  short:
    "llms.txt is a proposed file, written in Markdown and usually placed at your site's root (yoursite.com/llms.txt), that gives AI tools a short, clean overview of what the site is and links to its most useful pages. Jeremy Howard of Answer.AI proposed it in September 2024. It's a community proposal, not an official web standard.",
  summary: "A proposed Markdown file that gives AI tools a short, clean summary of your site.",
  whyItMatters: [
    "AI assistants and agents read websites differently from people: navigation, scripts and layout get in the way. llms.txt hands them the essentials in plain text: who you are, what you offer and where the key pages are.",
    "It's not a shortcut to AI visibility. Google says you don't need new machine-readable files or AI text files to appear in AI Overviews or AI Mode. Treat llms.txt as a cheap, useful extra for AI tools that read it, not as the reason a site gets cited.",
  ],
  howWeHandle: [
    "We add an llms.txt to the sites we build when it fits: a few lines on what the business does, then links to the pages an assistant should read first.",
    "We keep it in step with the site, because an out-of-date summary is worse than none.",
    "We don't sell it as an AI ranking fix. Clear pages that Google can index do more.",
  ],
  example:
    "This site has one at thezenithdigital.com/llms.txt: a short description of Zenith Digital followed by links to our services, case studies and guides.",
  mistakes: [
    "Expecting llms.txt to make Google cite you. Google says it isn't required for its AI features.",
    "Writing it as marketing copy. It's read by machines that want plain facts and links.",
    "Setting it up once and forgetting it while the site changes underneath.",
  ],
  faq: [
    {
      q: "Is llms.txt an official standard?",
      a: "No. It's a proposal first published in September 2024 by Jeremy Howard of Answer.AI, open for community input. It isn't an IETF or W3C standard.",
    },
    {
      q: "Does Google use llms.txt?",
      a: "Google says you don't need to create new machine-readable files, AI text files or markup to appear in AI Overviews or AI Mode. llms.txt can still help other AI tools that choose to read it.",
    },
    {
      q: "What goes in an llms.txt file?",
      a: "A Markdown heading with your site's name, an optional short summary, then sections listing links to your key pages with a note on each. The proposal requires only the heading.",
    },
  ],
  related: ["aeo", "schema-markup", "ai-overviews"],
  audit: {
    heading: "Not sure what AI tools see on your site?",
    paragraph:
      "We'll review it by hand and send a video on what's stopping it being found and quoted, in fix order.",
  },
  next: [
    {
      label: "SEO, AEO and PPC",
      href: "/services/seo-aeo-ppc",
      desc: "Getting found on Google and in AI answers.",
    },
    {
      label: "Is Wix Studio good for SEO?",
      href: "/blog/is-wix-studio-good-for-seo",
      desc: "What a Wix Studio site handles for you.",
    },
  ],
  sources: [
    {
      label: "llmstxt.org: The /llms.txt file",
      href: "https://llmstxt.org/",
      note: "The proposal: Jeremy Howard, Answer.AI, first published 3 September 2024; Markdown format; root or sub-path; H1 the only required section",
      checked: "2026-11-30",
    },
    {
      label: "Google Search Central: AI features and your website",
      href: "https://developers.google.com/search/docs/appearance/ai-features",
      note: "No new machine-readable files, AI text files or markup needed to appear in AI Overviews or AI Mode",
      checked: "2026-11-30",
    },
  ],
};
