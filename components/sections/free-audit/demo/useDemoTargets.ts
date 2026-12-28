"use client";

import { useEffect, useState, type RefObject } from "react";

export type Box = { x: number; y: number; w: number; h: number };
export type DemoMeasure = {
  /** The visible part of the drawn page. */
  stage: { w: number; h: number };
  /** The whole drawn page, taller than the stage, and how much it is scaled (1 on the audit page). */
  page: { h: number; scale: number };
  /** Every `data-demo-target`, in page coordinates. */
  boxes: Record<string, Box>;
};

/**
 * Measures the drawn website and the parts marked `data-demo-target`, so the
 * marks and the cursor always sit on the real elements: at every
 * width, and again when the fonts arrive. Null until the first measure.
 *
 * Targets are measured against the page they're on, not the window, so a
 * page that is mid-scroll gives the same answer as one at rest.
 */
export function useDemoTargets(stageRef: RefObject<HTMLElement | null>): DemoMeasure | null {
  const [measure, setMeasure] = useState<DemoMeasure | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const page = stage?.querySelector<HTMLElement>("[data-demo-page]");
    if (!stage || !page) return;
    const targets = [...page.querySelectorAll<HTMLElement>("[data-demo-target]")];

    const read = () => {
      const s = stage.getBoundingClientRect();
      if (!s.width) return;
      const p = page.getBoundingClientRect();
      const onPage = (el: HTMLElement): Box => {
        const r = el.getBoundingClientRect();
        return { x: r.left - p.left, y: r.top - p.top, w: r.width, h: r.height };
      };
      setMeasure({
        stage: { w: s.width, h: s.height },
        page: { h: p.height, scale: p.width / page.offsetWidth },
        boxes: Object.fromEntries(targets.map((el) => [el.dataset.demoTarget, onPage(el)])),
      });
    };

    // Fires once on observe, then on every size change, font swaps included.
    const observer = new ResizeObserver(read);
    [stage, page, ...targets].forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [stageRef]);

  return measure;
}
