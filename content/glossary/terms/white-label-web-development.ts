import type { GlossaryTerm } from "../types";

// For agencies and consultants, not end clients: it points at /partnerships.
// The example uses the homepage's own Techtonnik line. OWNER: the three
// "How Zenith Digital handles it" lines come from the Smith Brothers partner
// agreement; confirm they are your standard white-label terms.
export const whiteLabelWebDevelopment: GlossaryTerm = {
  slug: "white-label-web-development",
  publish: true,
  term: "White-label web development",
  alsoCalled: ["White-label web design", "Web fulfilment", "Outsourced web development"],
  category: "build",
  topics: ["planning"],
  updated: "2026-11-30",
  seo: {
    title: "What is white-label web development? How it works for agencies",
    description:
      "White-label web development is when one studio builds websites that another agency sells under its own name. How it works, what to agree up front, and what to watch for.",
  },
  short:
    "White-label web development is when a studio builds websites that another agency or consultant sells to its clients under its own brand. The agency owns the client relationship and the price; the white-label partner designs, builds and hands over the site without its name appearing anywhere. It lets agencies offer websites without hiring a development team.",
  summary: "A studio builds the websites; your agency sells and delivers them under its own name.",
  whyItMatters: [
    "For a marketing, SEO or branding agency, websites are often the project clients ask for next. White-label lets you say yes without hiring developers, and keep the margin and the relationship.",
    "The risk is everything you can't see: missed deadlines, sites your client can't edit, a partner who later approaches your client directly. A written agreement covering scope, delivery dates, ownership and no-solicitation is what makes it safe.",
  ],
  howWeHandle: [
    "We work under your brand: no Zenith Digital credit, link or logo on the client's site unless you agree in writing.",
    "Each project starts with a written order covering scope, price and delivery date, with a credit if we deliver late for reasons on our side.",
    "Your clients stay yours. We don't contact, pitch or take work from them directly.",
  ],
  example:
    "Techtonnik has used us as its web fulfilment partner since 2023, with more than 10 websites and 2 web apps delivered.",
  mistakes: [
    "Starting without a written agreement on who owns the client, the code and the design.",
    "Choosing a partner on price alone, then finding the sites can't be edited by your client after handover.",
    "Not agreeing on communication: one named contact and response times on each side.",
  ],
  faq: [
    {
      q: "Is white-label web development the same as outsourcing?",
      a: "It's a form of outsourcing where the work is delivered under your agency's brand. The client deals only with you, and the developer stays invisible.",
    },
    {
      q: "Who owns a white-label website?",
      a: "That's set by your agreement. With Zenith Digital, once a project is paid in full, all rights in the design, code and content pass to the agency or its client, as the agency directs.",
    },
    {
      q: "Can I be a referral partner instead of white-label?",
      a: "Yes. Referral means you introduce a client and we deliver under the Zenith Digital name, for a commission. White-label means you sell and manage the client yourself at partner pricing.",
    },
  ],
  related: ["website-migration", "landing-page"],
  audit: {
    heading: "Want to see how we review a site?",
    paragraph:
      "Send us one of your client sites. We'll review it by hand and send a video on what we'd fix first, so you can judge the work.",
  },
  next: [
    {
      label: "White-label and referral partnerships",
      href: "/partnerships",
      desc: "How partnering with Zenith Digital works, and what it costs.",
    },
    {
      label: "Techtonnik case study",
      href: "/case-studies/techtonnik",
      desc: "A web fulfilment partnership since 2023.",
    },
    {
      label: "Should you outsource web development or hire in-house?",
      href: "/blog/outsource-web-development-or-hire",
      desc: "When a partner beats a hire, and when it doesn't.",
    },
  ],
  sources: [],
};
