"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Reserves the height of the tallest panel in a list where one row is always
 * open (components/ui/MorphList), so changing row never resizes the section.
 *
 * WHY THIS EXISTS. These lists expand the open panel with a 0fr/1fr grid row.
 * Left to their own heights they resize the page on every change, worst when
 * a timer drives it. Bodies differ in length, so each auto-advance resized the
 * section and shoved everything below it up and down while the reader was
 * looking at something else. On a phone, where the panels stack and the copy
 * rewraps to more lines, the swing is several hundred pixels.
 *
 * WHY IT MEASURES rather than taking a fixed min-height. A hardcoded value has
 * to be picked per breakpoint and goes stale the moment the copy changes, which
 * is why the one place that tried it scoped the number to sm and up and left
 * phones jumping. Measuring the real rendered bodies is correct at every width
 * and survives an editor rewriting the text.
 *
 * Usage: put `ref` on the element wrapping the list, mark each panel's content
 * element with `data-panel-body` and each title row with `data-panel-row`, and
 * apply `minHeight` to a wrapper INSIDE each panel's clip. On the clip itself
 * it holds the opening row at full height from the first frame, while the old
 * row is still closing, and the page jumps. `rows` are the title rows' heights.
 */
export function useEqualPanelHeight<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [minHeight, setMinHeight] = useState<number>();
  const [rows, setRows] = useState<number[]>();

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    // Measures the content elements, never the wrappers minHeight is applied
    // to, so a measurement can't feed back into the value it produced.
    const measure = () => {
      let max = 0;
      root
        .querySelectorAll<HTMLElement>("[data-panel-body]")
        .forEach((el) => (max = Math.max(max, el.offsetHeight)));
      setMinHeight(max || undefined);
      const heights = [...root.querySelectorAll<HTMLElement>("[data-panel-row]")].map((el) => el.offsetHeight);
      setRows(heights.length ? heights : undefined);
    };

    measure();
    window.addEventListener("resize", measure);
    // Text reflows when the real face swaps in, which changes every body's
    // height after the first measurement.
    document.fonts?.ready.then(measure).catch(() => {});
    return () => window.removeEventListener("resize", measure);
  }, []);

  return { ref, minHeight, rows };
}
