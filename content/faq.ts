import { commercials, bothTracksAnswer } from "./partnerships";
import { packageSentences, websitePackage, weekRunningCost } from "./packages";
import { landingSentence } from "./service-pages/landing-pages";

const ascent = websitePackage("ascent");
const week = websitePackage("week");

/*
 * /faq — the master FAQ set and the site's densest AEO asset. Every answer is
 * a definitive, standalone statement an AI can quote (no "it depends"
 * openers). Page-level FAQs stay on their pages; where questions overlap they
 * import from here (services re-uses `whyWixItem`; partner numbers come from
 * content/partnerships.ts commercials, package prices from content/packages.ts).
 *
 * Payment terms and the landing-page retail price were both set by the owner
 * on 26 Aug 2026; no bracketed placeholders remain.
 */

// Shared with /services (single source, no drift).
export const whyWixItem = {
  q: "Why Wix Studio and not WordPress or Webflow?",
  a: "For most businesses it's the fastest route to a premium, editable, SEO-ready site with no plugin maintenance and no licensing traps. You own it and your team can run it. When a project genuinely outgrows Wix, we build fully custom. This site is the proof.",
};

// 1. Hero (dark, compact). Anchor pills derive from the categories below.
export const fHero = {
  heading: "What to ask a Wix agency before you hire one",
  support:
    "Hiring a web team can feel risky, especially if you've been burned before. These are the questions worth putting to any agency you're considering, and where Zenith Digital stands on each of them, in plain language.",
};

// 2. The six categories. `id` doubles as the anchor target for the hero pills.
export type FaqCategory = {
  id: string;
  label: string;
  items: { q: string; a: string }[];
  /** A text link under the category's questions. */
  link?: { label: string; href: string };
};

export const fCategories: FaqCategory[] = [
  {
    id: "fit",
    label: "Fit",
    items: [
      {
        q: "What kind of businesses do you work with?",
        a: "Established and growing businesses that have outgrown a template site or been burned by a slow agency: tourism and hospitality, e-commerce, coaches and speakers, course creators, professional services, and SaaS. UK, EU, and US, from Belgrade and Edinburgh.",
      },
      {
        q: "Who isn't a good fit?",
        a: "Bargain hunters shopping five agencies on price. Projects with no content and no willingness to create any. And anyone who wants a site that just looks nice without caring whether it converts. We'd rather tell you now than disappoint you later.",
      },
      {
        q: "We're tiny / just starting out. Too small?",
        a: `Probably not: ${packageSentences.week} If that's a stretch, wait until it isn't. A website pays for itself when there's a real business behind it. Start with the free audit; it costs nothing and tells you what to do either way.`,
      },
      {
        q: "Do you work with agencies?",
        a: "Yes, two ways: white-label production under your brand, or referrals where you send an introduction and earn a commission. See the partnerships page.",
      },
    ],
  },
  {
    id: "platform-tech",
    label: "Platform & tech",
    items: [
      whyWixItem,
      {
        q: "Why isn't your own site on Wix?",
        a: "Because we build custom too. Wix Studio is our front door and where most clients start; this site is what our custom work looks like when you need more.",
      },
      {
        q: "Do you use templates?",
        a: "We don't buy or resell them. The Zenith, our 30-day website, is designed from scratch around your buyers. Templates are what our clients are usually escaping.",
      },
      {
        q: "Can you migrate us without losing rankings?",
        a: "We do everything that protects them: full URL mapping, 1:1 redirects, metadata parity, and post-launch index monitoring, all agreed in writing. Nobody can guarantee what Google does, but if something drops because of the move, fixing it is our job. We've migrated 35+ page sites with impressions up 257% the following year.",
      },
      {
        q: "What about AI search (AEO)?",
        a: "Built in, not bolted on. Clean structure, schema, and definitive content so you show up in Google and in AI-generated answers.",
      },
    ],
  },
  {
    id: "pricing-scope",
    label: "Pricing & scope",
    link: { label: "See every price", href: "/pricing" },
    items: [
      {
        q: "How much does a website cost?",
        a: `Fixed and published. ${packageSentences.week} ${packageSentences.zenith} ${packageSentences.ascent} ${landingSentence} No surprise invoices.`,
      },
      {
        q: "Do prices change after we start?",
        a: "No. You approve a fixed price before we begin. Extras come from a published add-ons list, agreed before any work happens.",
      },
      {
        q: "What's not included?",
        a: `Content photography, video production, and logo design are scoped separately if you need them. You pay for your domain and hosting yourself, about ${weekRunningCost}, in your own name, so there's nothing to rent from us. With The Search Ascent, both are included.`,
      },
      {
        q: "How do payments work?",
        a: `Website in a week is paid upfront. The Zenith is 50% to start and 50% at launch. The Search Ascent is ${ascent.price} a month with a 6-month minimum, and no website fee upfront. No financing, no interest, no card tricks.`,
      },
    ],
  },
  {
    id: "process-timelines",
    label: "Process & timelines",
    items: [
      {
        q: "How fast can we launch?",
        a: `Website in a week is live ${week.delivery} after we have your answers and photos. The Zenith, up to 12 pages, is live in 30 days, once we have what we need from you. Landing pages go live in about a week.`,
      },
      {
        q: "What does the process look like?",
        a: "A free 20-minute call, an intake form, a same-day proposal with a fixed price, then the Zenith Sprint: discovery, research, wireframes and copy, design and build with you reviewing live, launch and handover.",
      },
      {
        q: "Who actually does the work?",
        a: "The same small senior team on every project, led by Pavle, the founder. No rotating staff, no juniors learning on your budget, no account managers between you and the people building.",
      },
      {
        q: "How much of my time will this take?",
        a: "A kickoff call, a form, and feedback at two or three review points. We write the copy and drive the schedule. Most clients spend a few hours total.",
      },
    ],
  },
  {
    id: "after-launch",
    label: "After launch",
    items: [
      {
        q: "Can we edit the site ourselves?",
        a: "Yes, on every package. Your team changes text and pictures without a developer, on Wix Studio or on a custom build, where we set up a simple editor. The Zenith also comes with a recorded walkthrough of your own site.",
      },
      {
        q: "Who owns the website?",
        a: "You do. The site, the content, the design, all of it. When you pay once, it's yours at launch. On The Search Ascent, where the website comes with the monthly price, it's yours after month 6. We never hold a site hostage.",
      },
      {
        q: "What support do we get?",
        a: "30 days of free support after launch on every build, with responses within 24 hours. After that, just call us when you need something, or move to The Search Ascent, where support is part of every month.",
      },
      {
        q: "What if something breaks?",
        a: "No site we've built has gone down in production, going back to the first ones in 2019. If anything's wrong in your support window, we fix it, no invoice.",
      },
    ],
  },
  {
    id: "partnerships",
    label: "Partnerships",
    items: [
      {
        q: "How does white-label work?",
        a: `You sell and own the client relationship; we build under your brand. Unbranded deliverables, NDA, landing pages ${commercials.landingPages}, production retainers from €1,099/mo. Your client never hears our name.`,
      },
      {
        q: "How do referrals work?",
        a: `Introduce us to a business that needs a site. If it closes, you earn ${commercials.referralCommission} of the first project's value, excluding VAT, ${commercials.referralPayout}, and ${commercials.referralStepUp}. Landing pages, websites, stores and migrations all count. You stay out of delivery entirely.`,
      },
      {
        q: "Can I be both?",
        a: bothTracksAnswer,
      },
    ],
  },
];

// 3. Sticky contact rail beside the categories.
export const fContact = {
  heading: "Prefer to just ask?",
  text: "Email or call, and you'll talk to the person who'd actually build your site.",
  email: "hello@thezenithdigital.com",
  phone: "+381 64 97 60617",
};

// 4. Final CTA band
export const fFinalCta = {
  heading: ["Sounds fair?", "Let's look at your site."],
  paragraph:
    "A free 20-minute call. We'll tell you honestly what's holding your site back, and what it would take to fix it.",
  cta: { label: "Book a call", href: "/book-a-call" },
  ctaSecondary: { label: "Free website audit", href: "/free-website-audit" },
};
