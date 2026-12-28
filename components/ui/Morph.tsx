"use client";

import { Children, useLayoutEffect, useRef, useState } from "react";

import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { MORPH } from "@/lib/morph";
import { cn } from "@/lib/utils";

/**
 * The site's one way for tabs to change (owner, 28 Dec 2026: "they should
 * morph into each other", then "implement that site wide"). Nothing jumps:
 * the mark on the open tab slides to the next one, the old content fades out
 * as the new one fades in, and any change of height glides. Everything runs
 * on one clock, MORPH. Lists of rows that open in place are MorphList.
 */

/**
 * The mark on the open tab: a fill behind it, or a 2px `line` along its
 * bottom edge. Put it first in the row, which needs `relative isolate`,
 * and mark the open tab with `data-tab-on`; a filled one wears TAB_ON. It measures that tab, so tabs may be
 * any size, wrap, or sit in a row that scrolls. `active` tells it to look
 * again.
 */
export function TabMarker({
  active,
  line = false,
  className,
}: {
  active: number | string | null;
  line?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [box, setBox] = useState<{ x: number; y: number; w: number; h: number } | null>(null);

  useLayoutEffect(() => {
    const row = ref.current?.parentElement;
    if (!row) return;
    const measure = () => {
      const tab = row.querySelector<HTMLElement>("[data-tab-on]");
      setBox(tab ? { x: tab.offsetLeft, y: tab.offsetTop, w: tab.offsetWidth, h: tab.offsetHeight } : null);
    };
    measure();
    const seen = new ResizeObserver(measure);
    seen.observe(row);
    for (const tab of row.children) seen.observe(tab);
    return () => seen.disconnect();
  }, [active]);

  return (
    <span
      ref={ref}
      aria-hidden
      hidden={!box}
      data-marker={(box && !line) || undefined}
      className={cn(
        "peer/tabs pointer-events-none absolute left-0 top-0 bg-accent transition-[transform,width,height]",
        MORPH,
        line ? "z-10" : "-z-10 rounded-[6px]",
        className,
      )}
      style={
        box
          ? {
              width: box.w,
              height: line ? 2 : box.h,
              transform: `translate(${box.x}px, ${line ? box.y + box.h - 2 : box.y}px)`,
            }
          : undefined
      }
    />
  );
}

/**
 * Panels that share one box, as tall as the tallest, so changing tab never
 * moves the page. For sets of much the same length. Each child is a panel;
 * the closed ones stay in the HTML but out of sight and out of the
 * accessibility tree.
 */
export function MorphStack({
  active,
  children,
  className,
  panelClassName,
}: {
  active: number;
  children: React.ReactNode;
  className?: string;
  panelClassName?: string;
}) {
  return (
    <div className={cn("grid", className)}>
      {Children.toArray(children).map((panel, i) => (
        <div
          key={i}
          className={cn(
            "col-start-1 row-start-1 min-w-0 transition-[opacity,visibility]",
            i === active ? "delay-75 duration-300" : "invisible opacity-0 duration-150",
            panelClassName,
          )}
        >
          {panel}
        </div>
      ))}
    </div>
  );
}

/**
 * An icon square that belongs to a card, not to a tab: the square stays and
 * only the symbol in it changes. Inside the MorphStack it would blink out and
 * back on every change. `className` gives it its size and colours.
 */
export function MorphIcon({
  active,
  names,
  className,
  iconClassName,
}: {
  active: number;
  names: string[];
  className?: string;
  iconClassName?: string;
}) {
  return (
    <div className={cn("grid shrink-0 place-items-center rounded-[6px]", className)}>
      <MorphStack active={active}>
        {names.map((name, i) => (
          <FeatureIcon key={i} name={name} className={iconClassName} />
        ))}
      </MorphStack>
    </div>
  );
}

/**
 * Around panels of different lengths, where only the open one takes up space:
 * the box glides from the old height to the new and the new panel fades in.
 * A change taller than the screen (a long list filtered down to a few) skips
 * the glide and only fades.
 */
export function MorphPanels({
  active,
  children,
  className,
}: {
  active: number | string | null;
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const last = useRef<{ active: typeof active; height: number } | null>(null);

  useLayoutEffect(() => {
    const box = ref.current;
    if (!box) return;
    const was = last.current;
    const height = box.offsetHeight;
    last.current = { active, height };

    if (was && was.active !== active && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const inner = box.firstElementChild;
      inner?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400, easing: "ease-out" });
      const glide = Math.abs(was.height - height);
      if (glide > 1 && glide < window.innerHeight) {
        box.animate(
          [
            { height: `${was.height}px`, overflow: "clip" },
            { height: `${height}px`, overflow: "clip" },
          ],
          { duration: 500, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
        );
      }
    }

    // The height also changes with the window and as pictures load.
    const seen = new ResizeObserver(() => {
      if (last.current && !box.getAnimations().length) last.current.height = box.offsetHeight;
    });
    seen.observe(box);
    return () => seen.disconnect();
  }, [active]);

  return (
    <div ref={ref} className={className}>
      <div>{children}</div>
    </div>
  );
}
