/**
 * content/project-request.ts: every word on /project-request, and the single
 * source of truth for both the client form and the server whitelist, as
 * content/partnerships.ts is for PartnerForm. Built from
 * Docs/Project_Request_Handoff.md §5 and §6, then cut down (owner, 27 Nov
 * 2026: "averlo styled with 4 short questions and a form like averlo's").
 *
 * Choice values are short stable ids, never the labels. The form submits ids,
 * the server accepts only ids listed here, and lib/projectRequest.ts reasons
 * about ids, so rewording a label can never break the scope logic or let an
 * unlisted value through. Labels are what get stored and emailed. `icon`
 * names map to the form's own Lucide set (components/forms/ProjectRequestForm.tsx).
 *
 * What the cut took out: the 15-tile page list and the service count became
 * one size question in the homepage tiers' page bands; the features list,
 * the store, platform, Google traffic, copy, photos, brand and liked-sites
 * questions, and the reply-channel choice are gone. The message box on the
 * form takes the rest, and the email lists what to ask on the reply.
 */

import { quoteOf } from "./testimonials-data";

export type ChoiceOption = {
  value: string;
  label: string;
  /** A Lucide icon name from the form's set. */
  icon?: string;
  /** Selecting it clears the others, and selecting another clears it. */
  exclusive?: boolean;
};

export type ChoiceQuestion = {
  label: string;
  hint?: string;
  options: ChoiceOption[];
};

export type TextQuestion = {
  label: string;
  hint?: string;
  placeholder?: string;
  maxLength: number;
};

/** Option builder: keeps the lists below readable as one line per tile. */
const o = (value: string, label: string, icon?: string, exclusive?: boolean): ChoiceOption => ({
  value,
  label,
  ...(icon ? { icon } : null),
  ...(exclusive ? { exclusive } : null),
});

export const projectRequest = {
  meta: {
    title: "Project request | Zenith Digital",
    description:
      "Four quick questions and your details. It takes about a minute. You don't need to know the technical side.",
  },

  wordmark: "zenith digital",

  // The first screen, before question one.
  intro: {
    eyebrow: "Project request · about 1 minute",
    heading: "Get a price and a timeline for your website",
    lead: "Four quick questions, mostly taps. You don't need to know the technical side. If you're not sure about something, say so and I'll help you decide.",
    // What happens after Start: the screen's main trust element, as a
    // numbered list. Keep it to three lines so it fits above the actions on a
    // phone.
    nextLabel: "What happens next",
    next: [
      "Answer four questions. It takes about a minute.",
      "I read every request myself. There's no sales team.",
      "Within one working day you get a price range, a timeline and anything I need to check. No call needed, no obligation.",
    ],
    founder: {
      name: "Pavle Maoduš, founder of Zenith Digital",
      credentials: "Wix Partner, Legend tier · Shopify Partner",
    },
    // Below the fold on a phone: proof for the person who scrolls before
    // tapping Start. The claim is the homepage's ("100+ websites launched").
    proof: {
      label: "100+ websites launched for businesses in the UK, EU and US",
      avatars: [
        "/avatars/ivan-belobrajdic.jpg",
        "/avatars/flynn-blackie.jpg",
        "/avatars/gemma-sole.jpg",
        "/avatars/uros-stanimirovic.jpg",
        "/avatars/finlay-wellington.webp",
      ],
    },
    // About working together rather than results: this reader is deciding
    // whether to hand over a project. Resolved from the testimonial source of
    // truth, so the wording can't drift.
    testimonial: quoteOf("ivan-belobrajdic", "Director, Bel'Istria"),
    // White marks, inverted on the light ground as on /book-a-call.
    logos: [
      { src: "/logos-white/wix-studio.png", alt: "Wix Studio", className: "h-6" },
      { src: "/logos-white/shopify-partners.png", alt: "Shopify Partners", className: "h-7" },
    ],
    privacy: "Your answers only go to me. No mailing list, no spam.",
  },

  // One question a screen (owner, 27 Nov 2026, after averlo.co/booking): the
  // count in the header reads "2 / 5", out of the screens these answers show.
  progressLabel: "Progress",
  counter: (n: number, total: number) => `${n} / ${total}`,
  counterLabel: (n: number, total: number) => `Question ${n} of ${total}`,

  need: {
    label: "What do you need?",
    hint: "Pick everything that applies.",
    options: [
      o("new-site", "A new website", "globe"),
      o("redesign", "A redesign of my website", "refresh"),
      o("store", "An online store", "bag"),
      o("landing", "A landing page", "target"),
      o("migrate", "Moving my website", "transfer"),
      o("seo", "More visitors from Google", "search"),
      o("unsure", "Not sure yet", "help", true),
    ],
  } satisfies ChoiceQuestion,

  // Skipped when the need is only a landing page or Google work. The bands
  // are the homepage tiers' (up to 5 pages, up to 12), so the answer reads
  // straight onto a tier.
  size: {
    label: "Roughly how big is the site?",
    hint: "Count the pages you'd expect, like Home, About, Services and Contact.",
    options: [
      o("up-to-5", "Up to 5 pages", "file"),
      o("6-12", "6 to 12 pages", "files"),
      o("13+", "More than 12 pages", "layers"),
      o("unsure", "Not sure", "help"),
    ],
  } satisfies ChoiceQuestion,

  deadline: {
    label: "When do you need it live?",
    options: [
      o("asap", "As soon as possible", "zap"),
      o("month", "Within a month", "calendar"),
      o("1-3-months", "In one to three months", "range"),
      o("no-rush", "No rush", "hourglass"),
      o("fixed", "There's a fixed date", "flag"),
    ],
  } satisfies ChoiceQuestion,

  deadlineDate: { label: "Which date?", maxLength: 10 } satisfies TextQuestion,

  deadlineReason: {
    label: "What's happening on that date?",
    placeholder: "Opening the second clinic",
    maxLength: 200,
  } satisfies TextQuestion,

  // A slider over the bands, as on averlo.co/booking, plus "Not sure" as a
  // pill under it. Optional: Continue works with neither.
  budget: {
    label: "What budget are you working with?",
    hint: "Drag to a range. Optional, and it only helps me suggest the right size of project.",
    empty: "Drag to choose",
    options: [
      o("under-1000", "Under €1,000"),
      o("1000-2500", "€1,000 to €2,500"),
      o("2500-5000", "€2,500 to €5,000"),
      o("5000+", "More than €5,000"),
      o("unsure", "Not sure. Tell me what it would cost", "help"),
    ],
  },

  // The form: the last screen.
  contactStep: { label: "Last one. How do I reach you?" },
  name: { label: "Your name", maxLength: 120 } satisfies TextQuestion,
  email: { label: "Email", maxLength: 254 } satisfies TextQuestion,
  company: { label: "Business name (optional)", maxLength: 120 } satisfies TextQuestion,
  phone: { label: "Phone or WhatsApp (optional)", maxLength: 32 } satisfies TextQuestion,
  currentUrl: {
    label: "Current website (optional)",
    placeholder: "yourbusiness.com",
    maxLength: 300,
  } satisfies TextQuestion,
  note: {
    label: "Tell me a bit about the project (optional)",
    placeholder: "What your business does, what the site needs to do, anything already decided.",
    maxLength: 1500,
  } satisfies TextQuestion,

  consent: {
    before: "Your answers go to Pavle at Zenith Digital and are used only to prepare your quote.",
    link: "Privacy policy",
    href: "/privacy",
  },

  buttons: {
    start: "Start",
    back: "Back",
    next: "Continue",
    submit: "Send my request",
    pending: "Sending…",
  },

  errors: {
    pick: "Pick an option, or choose “Not sure”.",
    pickOne: "Pick an option.",
    name: "Add your name.",
    emailEmpty: "Add your email.",
    email: "That doesn't look like an email address.",
    phone: "That doesn't look like a phone number.",
    url: "That doesn't look like a website address.",
    rateLimited: "Too many requests. Try again in a bit.",
    failed:
      "That didn't send. Your answers are still here, so try again, or email hello@thezenithdigital.com.",
  },

  success: {
    heading: (firstName: string) => `Thanks, ${firstName}. It's with me now.`,
    body: "I'll read it and reply within one working day, with a price range, a timeline and anything I need to check with you. If something can't be priced from the form, I'll ask you directly.",
    more: "Something to add in the meantime?",
    emailLink: "Email Pavle",
    whatsappLink: "WhatsApp",
  },
};

export type ProjectRequestContent = typeof projectRequest;
