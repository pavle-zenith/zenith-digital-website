import type { GlossaryTerm } from "../types";

// Second batch (11 Dec 2026). OWNER: check the "How Zenith Digital handles it" lines.
export const responsiveDesign: GlossaryTerm = {
  slug: "responsive-design",
  publish: true,
  term: "Responsive design",
  alsoCalled: ["Responsive website", "Mobile-friendly design", "Breakpoints"],
  category: "build",
  topics: ["platform", "planning"],
  updated: "2026-12-11",
  seo: {
    title: "What is responsive design? Breakpoints and mobile-friendly sites",
    description:
      "Responsive design is building a website that adapts its layout to every screen size. How breakpoints work, including in Wix Studio, and the mistakes that break sites on phones.",
  },
  short:
    "Responsive design means building a website so its layout adapts to the size of the screen, from a phone to a wide desktop monitor. The points where the layout changes are called breakpoints. Wix Studio, for example, starts each page with desktop, tablet and mobile breakpoints and lets you set up to six.",
  summary: "Building a site whose layout adapts to every screen size, from phone to desktop.",
  whyItMatters: [
    "Many visitors to a small-business website arrive on a phone. A page designed for desktop and squeezed onto a small screen is where enquiries are lost: text too small, buttons too close together, forms that are painful to fill in.",
    "It also affects how fast and stable the page feels on phones, which feeds into Core Web Vitals.",
  ],
  howWeHandle: [
    "We design key pages for mobile alongside desktop, not as an afterthought.",
    "Every page is checked at each breakpoint before launch, including in-between sizes like small laptops and large phones.",
    "Buttons, forms and phone numbers are sized and spaced for thumbs.",
  ],
  mistakes: [
    "Designing only the desktop version and letting the platform shrink it for phones.",
    "Hiding important content on mobile to make the layout fit.",
    "Checking only the default breakpoints and missing the sizes in between.",
  ],
  faq: [
    {
      q: "What are breakpoints in responsive design?",
      a: "Breakpoints are the screen widths where a layout changes, for example from three columns on desktop to one on a phone. Each breakpoint can have its own adjustments.",
    },
    {
      q: "How many breakpoints does Wix Studio have?",
      a: "Wix Studio starts with three breakpoints, for desktop, tablet and mobile, and lets you set up to six per page or section.",
    },
    {
      q: "Is responsive design the same as a mobile site?",
      a: "No. A separate mobile site is a second version of the website. Responsive design is one site whose layout adapts to each screen size.",
    },
  ],
  related: ["wix-studio", "editor-x", "core-web-vitals"],
  audit: {
    heading: "Does your site work on a phone?",
    paragraph:
      "We'll review it by hand on mobile and desktop and show you on video what's costing you enquiries, in fix order.",
  },
  next: [
    {
      label: "Wix Studio website design",
      href: "/services/wix-studio-website-design",
      desc: "Sites designed for every screen from the start.",
    },
    {
      label: "Wix vs Wix Studio",
      href: "/blog/wix-vs-wix-studio",
      desc: "Why Wix Studio gives you more control over every breakpoint.",
    },
  ],
  sources: [
    {
      label: "Wix Help Center: Studio Editor: Managing Breakpoints",
      href: "https://support.wix.com/en/article/studio-editor-managing-breakpoints",
      note: "Three default breakpoints (desktop, tablet, mobile); custom breakpoints; up to 6 per page or master section",
      checked: "2026-12-11",
    },
  ],
};
