import type { GlossaryTerm } from "../types";

// Buyers say "Wix Classic"; Wix's documentation says "Wix Editor". Both names
// appear early, then each is used where it fits.
export const wixEditor: GlossaryTerm = {
  slug: "wix-editor",
  publish: true,
  term: "Wix Editor",
  alsoCalled: ["Wix Classic", "Classic Wix", "the standard Wix editor"],
  category: "wix",
  topics: ["platform"],
  updated: "2026-11-30",
  seo: {
    title: "What is the Wix Editor (Wix Classic)? And how it differs from Studio",
    description:
      "The Wix Editor, often called Wix Classic, is Wix's drag-and-drop builder for people making their own site. How it works, its limits, and how it differs from Wix Studio.",
  },
  short:
    "The Wix Editor, often called Wix Classic, is Wix's drag-and-drop website builder for people creating their own site. You place elements on a canvas, and the mobile version is a separate view that starts as a copy of desktop. It's a different product from Wix Studio and Wix Harmony, with its own Premium plans.",
  summary: "Wix's classic drag-and-drop builder for people making their own site, separate from Wix Studio.",
  whyItMatters: [
    "Most Wix sites built before Wix Studio existed sit on the Wix Editor, so if your site is a few years old, this is probably what you're on. It's fine for a simple site you run yourself, but layouts are adjusted per device by hand, and a site that needs a lot of repeating content or several people editing it tends to outgrow it.",
    "Moving up isn't a switch. Since May 2026 a Wix Editor site can create a Studio version that keeps its dashboard, business data and apps, but the pages themselves are rebuilt in the Studio Editor, and Premium plans for the two products aren't interchangeable.",
  ],
  howWeHandle: [
    "When you come to us on the Wix Editor, we first check whether the site is actually holding you back. A simple site that does its job can stay where it is.",
    "If it needs to move, we rebuild it in Wix Studio using Wix's Studio version route, so contacts, bookings, products and apps stay put while the design is rebuilt properly for every screen size.",
    "We map every URL before the switch, so rankings the old site earned carry over.",
  ],
  example:
    "Knode AI's site moved from classic Wix to Wix Studio. The project is listed on our Wix Marketplace partner profile.",
  mistakes: [
    "Editing the mobile view and expecting desktop to change too. Wix says mobile changes don't affect the desktop version.",
    "Assuming a bigger Wix plan turns your site into a Wix Studio site. They're separate products with separate plans.",
    "Publishing a half-finished Studio version. Publishing it unpublishes the Wix Editor site for good.",
  ],
  faq: [
    {
      q: "Is the Wix Editor the same as Wix Classic?",
      a: "Yes. \"Wix Classic\" is what most people call the Wix Editor, the original drag-and-drop builder, to tell it apart from Wix Studio and Wix Harmony. Wix's own documentation calls it the Wix Editor.",
    },
    {
      q: "What's the difference between the Wix Editor and Wix Studio?",
      a: "The Wix Editor is built for people making their own site, with a separate mobile view. Wix Studio is built for agencies and designers, with control over every breakpoint and a workspace for client sites. A site built in one doesn't open in the other.",
    },
    {
      q: "Can I upgrade my Wix Editor site to Wix Studio?",
      a: "Partly. Since May 2026, a Wix Editor site on a Premium plan can create a Studio version that keeps its dashboard, business data and apps. The design doesn't carry over, so the pages are rebuilt in the Studio Editor.",
    },
  ],
  related: ["wix-studio", "wix-harmony", "wix-premium-plans"],
  audit: {
    heading: "Still on the classic Wix Editor?",
    paragraph:
      "We'll review your site by hand and send a video on what's holding it back, and whether moving to Wix Studio is worth it.",
  },
  next: [
    {
      label: "Moving from Wix Editor to Wix Studio",
      href: "/services/wix-classic-to-wix-studio",
      desc: "The two routes Wix documents, and what carries over on each.",
    },
    {
      label: "Wix vs Wix Studio",
      href: "/blog/wix-vs-wix-studio",
      desc: "What actually differs, and which one your site needs.",
    },
    {
      label: "Free website audit",
      href: "/free-website-audit",
      desc: "Find out whether your Wix site is holding you back before you move it.",
    },
  ],
  sources: [
    {
      label: "Wix Help Center: About the mobile editor",
      href: "https://support.wix.com/en/article/wix-editor-about-the-mobile-editor",
      note: "Mobile view starts as a reflection of desktop; mobile changes don't affect desktop",
      checked: "2026-11-30",
    },
    {
      label: "Wix Help Center: Creating a Studio version of a Wix Editor site",
      href: "https://support.wix.com/en/article/studio-editor-creating-a-studio-version-of-a-wix-editor-site",
      note: "May 2026 route: keeps dashboard, business data and apps, not the design; publishing unpublishes the Editor version",
      checked: "2026-11-17",
    },
    {
      label: "Wix Help Center: Upgrading your Wix site",
      href: "https://support.wix.com/en/article/upgrading-your-site-to-a-premium-plan",
      note: "Wix Studio plans can't be transferred to Wix Editor sites and vice versa",
      checked: "2026-11-30",
    },
  ],
};
