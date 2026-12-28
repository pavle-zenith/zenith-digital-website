/** Shortest last line we accept, in characters: about a third of a phone's.
    Always two words at least, however long the last one is. */
const LAST_LINE = 13;

/**
 * Joins the last few words of a text, so a paragraph never ends on a word or
 * two alone. The rest wraps normally and fills its column: `text-balance` and
 * `text-pretty` stop left-aligned text well short of the right edge on a
 * phone (Safari does it with both), so body copy here uses neither (owner,
 * 28 Dec 2026). Balance is for headings and centred text.
 */
export function keepLast(text: string): string {
  const words = text.split(" ");
  let end = words.pop() ?? "";
  while (words.length > 1 && (end.length < LAST_LINE || !end.includes("\u00a0"))) end = `${words.pop()}\u00a0${end}`;
  return [...words, end].join(" ");
}
