import type { GlossaryTerm } from "../types";

// New product (announced 2 November 2026). Wix's help article says the editor
// was "released in September 2026" while the press release is dated
// 2 November; the entry uses the announcement. Pricing: owner confirmed on
// 30 Nov 2026 that Studio Two sites use the same plans as Wix Studio.
export const wixStudioTwo: GlossaryTerm = {
  slug: "wix-studio-two",
  publish: true,
  term: "Wix Studio Two",
  alsoCalled: ["Studio Two", "Studio Two Editor", "Wix Studio 2"],
  category: "wix",
  topics: ["platform"],
  updated: "2026-11-30",
  seo: {
    title: "What is Wix Studio Two? How it differs from Wix Studio",
    description:
      "Wix Studio Two is Wix's new AI-native editor for agencies, announced in November 2026. What it is, how it relates to Wix Studio and Harmony, and how it's priced.",
  },
  short:
    "Wix Studio Two is a new editor for agencies and professionals that Wix announced in November 2026. It combines AI generation through Wix's assistant Aria, drag-and-drop design and real React code that can be exported or deployed outside Wix. It's a separate editor from Wix Studio, built on the same foundation as Wix Harmony.",
  summary: "Wix's new AI-native editor for agencies, separate from Wix Studio, with exportable React code.",
  whyItMatters: [
    "Studio Two doesn't replace Wix Studio, at least not yet. Wix says existing Wix Studio sites remain supported and partners can keep building in both editors during the rollout, so a Studio site you have today isn't going anywhere.",
    "What changes is the ceiling. Studio Two works in standard React code you can export to tools like Claude, Codex or Cursor, and sites can run outside Wix entirely. That makes Wix a less closed choice than it used to be, which matters if you worry about being locked in.",
  ],
  howWeHandle: [
    "We build client sites in Wix Studio today and are testing Studio Two as it rolls out. We'll recommend it for a project when it's the better tool, not because it's new.",
    "If your site relies on Wix Blocks apps, we check that first: Wix says Harmony and Studio Two don't support them.",
    "For anything that needs custom code or a site you can take elsewhere, we compare Studio Two with a fully custom build and tell you which fits.",
  ],
  mistakes: [
    "Rebuilding a working Wix Studio site in Studio Two because it's newer. Wix says Studio sites remain supported.",
    "Assuming every app carries over. Wix says Studio Two doesn't support Blocks apps, and they can't be migrated automatically.",
    "Treating AI output as finished. Wix's own help says Aria may produce unexpected or inaccurate results and should be reviewed.",
  ],
  faq: [
    {
      q: "Is Wix Studio Two the same as Wix Studio?",
      a: "No. Wix describes Studio Two as a separate editor from Wix Studio. It's built on the same foundation as Wix Harmony, and existing Wix Studio sites remain supported alongside it.",
    },
    {
      q: "How much does Wix Studio Two cost?",
      a: "Studio Two sites run on the same plans as Wix Studio, so there's no separate Studio Two price. It's rolling out to Wix Partners first, then gradually to all users.",
    },
    {
      q: "Can you export a Wix Studio Two site?",
      a: "Yes, according to Wix. Studio Two projects can be exported as standard React projects to continue in tools like Claude, Codex or Cursor, and sites can be deployed outside Wix entirely.",
    },
  ],
  related: ["wix-studio", "wix-harmony", "velo"],
  audit: {
    heading: "Wondering if your site needs Studio Two?",
    paragraph:
      "We'll review your current site by hand and tell you on video whether a new editor would fix anything, or whether the fixes are simpler.",
  },
  next: [
    {
      label: "Wix Studio vs Wix Harmony",
      href: "/blog/wix-harmony-vs-wix-studio",
      desc: "Where the AI-first editors fit, side by side.",
    },
    {
      label: "Should you move your Wix site to custom code?",
      href: "/blog/wix-to-custom-code",
      desc: "When a fully custom build beats any Wix editor.",
    },
    {
      label: "Wix Studio development",
      href: "/services/wix-studio-development",
      desc: "Wix sites that do what the editor can't.",
    },
  ],
  sources: [
    {
      label: "Wix press release: Wix introduces Studio Two (2 November 2026)",
      href: "https://www.wix.com/press-room/home/post/wix-introduces-studio-two-a-truly-open-ai-native-visual-editor-for-professional-web-creation",
      note: "AI-native editor for agencies; React export; deploy outside Wix; same foundation as Harmony; Studio sites remain supported; rolling out to Partners first",
      checked: "2026-11-30",
    },
    {
      label: "Wix Help Center: Studio Two Editor, working with Aria",
      href: "https://support.wix.com/en/article/studio-two-editor-working-with-aria",
      note: "Aria as the built-in AI partner; results should be reviewed; says released September 2026",
      checked: "2026-11-30",
    },
    {
      label: "Wix for Developers: About apps in Wix Harmony and Wix Studio Two",
      href: "https://dev.wix.com/docs/build-apps/get-started/overview/about-apps-in-wix-harmony-and-wix-studio-two",
      note: "Studio Two is a separate editor from Wix Studio; Blocks apps not supported",
      checked: "2026-11-30",
    },
  ],
};
