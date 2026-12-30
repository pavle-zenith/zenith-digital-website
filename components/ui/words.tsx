import { Fragment } from "react";

import { keepLastPlain } from "@/components/sections/free-audit/keepLast";
import { money } from "@/components/ui/money";

/** Keeps "6-month" and the like in one piece, on top of `keepLast`: browsers may break a line after a hyphen. */
export function words(text: string) {
  return keepLastPlain(text)
    .split(/(\w+-\w+)/)
    .map((part, i) =>
      i % 2 ? (
        <span key={i} className="whitespace-nowrap">
          {part}
        </span>
      ) : (
        <Fragment key={i}>{money(part)}</Fragment>
      ),
    );
}
