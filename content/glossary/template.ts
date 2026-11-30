import type { GlossaryCategory } from "./types";

/**
 * The words around every glossary page, the same on each one: the hub at
 * /glossary and the term pages at /glossary/[slug] (glossary brief, 30 Nov
 * 2026). Each term's own copy lives in its file in ./terms.
 */
export const glossaryTemplate = {
  path: "/glossary",

  /**
   * Added to a term's `seo.title` so every title names Zenith Digital, as
   * every other page does (owner, 30 Nov 2026). Skipped if the title already
   * carries the name.
   */
  titleSuffix: " | Zenith Digital",

  breadcrumb: { home: "Home", hub: "Glossary" },

  /** One icon per category: the term page's eyebrow and every term card. */
  categoryIcons: {
    wix: "layout-grid",
    migration: "transfer",
    "seo-aeo": "search",
    build: "code",
  } satisfies Record<GlossaryCategory, string>,

  term: {
    alsoCalled: "Also called",
    inShortLabel: "In short",
    updatedLabel: "Updated",
    whyItMatters: "Why it matters",
    howWeHandle: "How Zenith Digital handles it",
    example: "Example",
    mistakes: "Common mistakes",
    faq: { heading: ["Questions,", "answered"], subhead: "Straight answers. Each one stands on its own." },
    /** One slider: the term's `next` links first, then its related terms. */
    explore: { heading: "Keep exploring", prev: "Previous", next: "Next" },
    /** Folded into one closed toggle, as on the comparisons. */
    sources: {
      summary: (count: number, checked: string) => `Sources: ${count} pages, checked ${checked}`,
      intro: "Primary documentation behind the claims above, so you can check them rather than take our word for it.",
    },
    /**
     * The sticky audit column beside the body. The heading and paragraph come
     * from each term's `audit`; the note restates /free-website-audit's own
     * promises, nothing new.
     */
    audit: {
      label: "Free website audit",
      icon: "gauge",
      note: "Hand-reviewed · 2 business days",
      cta: { label: "Get my free audit", href: "/free-website-audit" },
    },
    prevNext: { label: "More terms, A to Z", prev: "Previous term", next: "Next term" },
  },

  /**
   * What each "Keep exploring" card is, read from where it points (a term's
   * `next` carries a label, link and description, but no kind or icon).
   */
  kinds: {
    article: { kind: "Article", icon: "pen" },
    migrationGuide: { kind: "Migration guide", icon: "transfer" },
    service: { kind: "Service", icon: "briefcase" },
    comparison: { kind: "Comparison", icon: "split" },
    tool: { kind: "Tool", icon: "calculator" },
    industry: { kind: "Industry", icon: "compass" },
    glossary: { kind: "Glossary", icon: "book-a" },
    glossaryTerm: { kind: "Glossary term", icon: "book-a" },
    // A free resource uses its own eyebrow ("Free checklist"); this is the icon.
    resource: { kind: "Free resource", icon: "clipboard" },
    page: { kind: "Page", icon: "layers" },
  },

  hub: {
    eyebrowIcon: "book-a",
    count: { one: "term", many: "terms" },
    updatedLabel: "Updated",
    filterLabel: "Filter by category",
    allCategories: "All terms",
    lettersLabel: "Jump to a letter",
    /** Terms that start with a digit ("301 redirect") file under this. */
    digits: "0-9",
  },
};
