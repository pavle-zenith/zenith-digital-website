/**
 * Private sales proposals (`/proposal/[slug]`). One content file per prospect,
 * listed in `./index.ts`; nothing client-specific lives in a component.
 *
 * Two shapes share the route:
 *   - `ProposalPage`: a build proposal (Pulse). Shape fixed by
 *     Docs/Proposal_Page_Handoff.md §4.
 *   - `AuditProposalPage` (`kind: "audit"`): a review of the prospect's
 *     current site followed by an offer, laid out as one reading
 *     column (Woodstone 024). Its template words travel in `labels`, because
 *     the page can be in the client's language rather than English.
 */

import type { DocumentTracking } from "../tracking";

export type Severity = "critical" | "high" | "medium";

export interface ProposalImage {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  /**
   * A narrower drawing of the same diagram for phones, where the wide one's
   * text would shrink past reading. Screenshots don't need one.
   */
  small?: { src: string; width: number; height: number };
}

export interface ProposalPage {
  kind?: "build";
  slug: string;
  client: string;                 // "Pulse Electrical & Pulse Catering"
  contact: string;                // "Mike"
  date: string;
  meta: { title: string; description: string };
  /** RAVEN's tracking fields. Never rendered: see content/tracking.ts. */
  tracking?: DocumentTracking;

  hero: {
    eyebrow: string;
    heading: string;
    lead: string[];
    primaryCta: { label: string; href: string };    // in-page anchor
    secondaryCta: { label: string; href: string };
  };

  summary: { heading: string; cards: { title: string; body: string }[] };   // 3 cards

  findings: {
    heading: string;
    intro: string;
    items: {
      id: string;
      title: string;
      severity: Severity;
      site: string;               // "Pulse Electrical" | "Pulse Catering" | "Both"
      points: string[];
      evidence?: ProposalImage[];
    }[];
    working: { heading: string; items: string[]; closing: string };
  };

  plan: {
    heading: string;
    intro: string;
    sites: {
      name: string;
      domain: string;             // display only, never linked
      note?: string;
      pages: { name: string; detail?: string }[];
    }[];
    builtIn: { heading: string; items: string[] };
  };

  handover: {
    heading: string;
    intro: string;
    steps: { title: string; body: string }[];
    closing: string;
  };

  gbp: { heading: string; intro: string; items: string[] };

  investment: {
    heading: string;
    builds: { name: string; wasPrice: string; price: string }[];
    total: { label: string; wasPrice: string; price: string; saving: string };
    includes: string;
    delivery: string;
    paymentOptions: { name: string; detail: string; schedule: string[] }[];
    care: { name: string; price: string; priceNote: string; items: string[]; note: string };
  };

  timeline: { heading: string; rows: { when: string; what: string }[] };

  close: {
    heading: string;
    body: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    signoff: string;
  };
}

/**
 * Body copy as it is written: a string is a paragraph, an array is a bulleted
 * list. Lets a finding say "three addresses:" and then list them, without a
 * field per shape.
 */
export type Prose = (string | string[])[];

export interface AuditProposalFinding {
  /** Anchor. */
  id: string;
  /** "Nalaz 1". */
  number: string;
  title: string;
  /** Left out on a page that sets `hideSeverity`, rather than faked. */
  severity?: Severity;
  /** The area it belongs to, e.g. "Konverzija". */
  tag: string;
  seen: Prose;
  why: Prose;
  proposal: Prose;
  /** Annotated screenshots, shown after "what we saw". */
  evidence?: ProposalImage[];
}

export interface AuditProposalPage {
  kind: "audit";
  slug: string;
  client: string;
  /** BCP 47 tag for everything the page says, e.g. "sr-Latn". */
  lang: string;
  meta: { title: string; description: string; ogTitle: string; ogLocale: string };
  /** RAVEN's tracking fields. Never rendered: see content/tracking.ts. */
  tracking?: DocumentTracking;
  /**
   * A proposal rather than an audit (SalesWings): the findings read "today,
   * then on Wix", so they carry no severity badges and no severity tally.
   */
  hideSeverity?: boolean;

  /** The template's own words, in the page's language. */
  labels: {
    jump: string;
    severity: Record<Severity, string>;
    seen: string;
    why: string;
    proposal: string;
    duration: string;
    price: string;
    mobileBar: string;
    /** Shown in place of an image the owner has not supplied yet. */
    missingImage: string;
    /** The link under the `proof` card; "Read the case study" when unset. */
    readCaseStudy?: string;
  };

  hero: {
    eyebrow: string;
    heading: string;
    lead: string;
    /** "Pripremljeno za" / "Woodstone 024, Subotica", and so on. */
    meta: { label: string; value: string }[];
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
  };

  /**
   * `points` are what is missing (crosses); `fixes`, under their own small
   * heading, what has to change (ticks).
   */
  summary: {
    id: string;
    heading: string;
    body: string[];
    points: string[];
    fixesHeading: string;
    fixes: string[];
  };
  /** Left out where the figures would only repeat the offer (LMFHR). */
  stats?: { id: string; heading: string; items: { value: string; label: string }[] };
  findings: { id: string; heading: string; intro: string; items: AuditProposalFinding[] };

  /** Left out on a proposal with nothing to show yet (LMFHR's care plan). */
  mockup?: {
    id: string;
    heading: string;
    body: string;
    /** null until the owner supplies the client's mockup. */
    image: ProposalImage | null;
    points: { lead: string; text: string }[];
  };

  /**
   * Optional "similar project" between the mockup and the offer: one shipped
   * case study as proof. `href` is the study's own page (/case-studies/slug),
   * and its image and industry come from that study's card. `quote` is a
   * testimonial id from content/testimonials-data.ts: the words are looked
   * up, never retyped here. Optional: never borrow another client's quote.
   */
  proof?: {
    id: string;
    heading: string;
    client: string;
    line: string;
    stats: { value: string; label: string }[];
    href: string;
    /** Left out when the study has no testimonial of its own (Katie Hailey). */
    quote?: string;
  };

  /**
   * Optional row of client testimonials, in the proof's place before the
   * offer (Expedite). `quotes` are testimonial ids from
   * content/testimonials-data.ts: the words are looked up, never retyped.
   */
  testimonials?: {
    id: string;
    heading: string;
    quotes: string[];
  };

  /**
   * One priced offer: what it is, how long, how much, and what it covers.
   * Left out on an audit with no paid offer (Gardner), which then has no
   * price, project or payment wording anywhere, and no timeline or needs.
   */
  offer?: {
    id: string;
    heading: string;
    intro: string;
    name: string;
    duration: string;
    /** The standard price, shown struck before `price` (e.g. a nonprofit rate). */
    wasPrice?: string;
    price: string;
    items: string[];
    /** Terms under the offer: tax, payment, what the price leaves out, validity. */
    notes: string[];
    /**
     * Duration and price set at card-heading size instead of the display
     * figure, for wordy values ("$100 / client / month") that would otherwise
     * shout and wrap (LMFHR).
     */
    compactFigures?: boolean;
  };

  /**
   * Optional audit score under the offer. NO SCORE IS TYPED: every number is
   * computed from `areas[].checks` by content/audits/score.ts, the same method
   * as the audit pages (a pass counts 1, a partial pass a half), so the page
   * can never show a score its checks don't support. `stages` names the
   * three bands in the page's language (under 40, 40 to 74, 75 and up).
   */
  score?: {
    id: string;
    heading: string;
    intro?: string;
    todayLabel: string;
    stages: { poor: string; fair: string; good: string };
    /** One line on how the score is counted, given the number of checks. */
    method: (checks: number) => string;
    /** Printed under the bar: what the offer does to these checks. */
    launchNote?: string;
    areas: {
      name: string;
      checks: { label: string; status: "pass" | "partial" | "fail" }[];
    }[];
  };

  /**
   * Optional section after the offer, before the timeline: what the client's
   * team gets to run the site once it's live. Points as the mockup's.
   */
  handoff?: {
    id: string;
    heading: string;
    body: string;
    points: { lead: string; text: string }[];
  };

  /**
   * "Where to start": the order to work in, for an audit with no offer. Set
   * as the timeline's rows; the hero and the mobile bar point here when there
   * is no offer.
   */
  priorities?: {
    id: string;
    heading: string;
    intro?: string;
    rows: { when: string; what: string }[];
  };

  timeline?: {
    id: string;
    heading: string;
    rows: {
      what: string;
      /** A short aside after the step, on the same line: "(Wix, photos)". */
      detail?: string;
      /** A sentence on what the step covers, on its own line under it. */
      description?: string;
      when: string;
    }[];
  };
  needs?: { id: string; heading: string; items: string[] };
  faq: { id: string; heading: string; items: { q: string; a: string }[] };

  close: {
    id: string;
    heading: string;
    body: string;
    primaryCta: { label: string; href: string };
    secondaryCta?: { label: string; href: string };
    /** Reassurance figures shown before the button, tied to the client's concerns. */
    stats?: { value: string; label: string }[];
    /** The founder's photo beside the signature. */
    photo?: { src: string; alt: string };
    signature: string[];
  };
}

export type AnyProposal = ProposalPage | AuditProposalPage;
