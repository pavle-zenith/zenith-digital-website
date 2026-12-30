import { keepLast } from "@/components/sections/free-audit/keepLast";

/** Keeps "6-month" and the like in one piece, on top of `keepLast`: browsers may break a line after a hyphen. */
export function words(text: string) {
  return keepLast(text)
    .split(/(\w+-\w+)/)
    .map((part, i) =>
      i % 2 ? (
        <span key={i} className="whitespace-nowrap">
          {part}
        </span>
      ) : (
        part
      ),
    );
}
