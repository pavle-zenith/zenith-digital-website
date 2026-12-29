/**
 * The delivery guarantee on The Zenith (owner's brief, 29 Dec 2026).
 *
 * OFF until the owner says so. To show it, change `on` to true: the line and its
 * terms then appear on The Zenith's card.
 *
 * While it's off, nothing about it may reach a visitor: not the page, the schema,
 * /pricing.md, llms.txt or the browser's JavaScript. So only server components
 * may import this file, and they pass the words on only when it's on.
 */
const guarantee = {
  on: false as boolean,
  line: "Live in 5 weeks, or €470 off your final payment.",
  link: "How it works",
  close: "Close",
  terms: [
    {
      title: "When the 5 weeks start",
      body: "When we have your deposit and everything on the content checklist.",
    },
    {
      title: "When they pause",
      body: "While we wait more than 2 working days for your feedback, while a scope change is agreed, or while something outside our control holds us up, like domain access. We confirm pauses and restarts in writing.",
    },
    {
      title: "When it counts as done",
      body: "When the finished site is with you for final approval. No reply within 5 working days counts as approved.",
    },
  ],
};

export type Guarantee = Omit<typeof guarantee, "on">;

/** The guarantee's words, or null while it's switched off. */
export function liveGuarantee(): Guarantee | null {
  if (!guarantee.on) return null;
  const { line, link, close, terms } = guarantee;
  return { line, link, close, terms };
}
