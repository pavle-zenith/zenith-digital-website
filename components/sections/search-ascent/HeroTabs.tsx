"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";
import css from "./hero.module.css";

type Tab = {
  id: string;
  label: string;
  short: string;
  /** Its scene is made up, and says so. */
  example?: boolean;
};

/**
 * The hero's window: four tabs, and the scene each one opens. It turns by
 * itself while it's on screen, and stops turning for good once someone picks a
 * tab. The scenes come in as children from the server (HeroScenes.tsx), so only
 * the turning is in the browser.
 *
 * There's no timer: the line under the open tab fills over 7.5 seconds
 * (hero.module.css), and when it's full the next tab opens. Holding the line
 * holds the tabs. Without motion nothing turns, and every scene is its finished
 * picture.
 */
export function HeroTabs({
  tabs,
  scenes,
  ground,
  labels,
}: {
  tabs: Tab[];
  scenes: React.ReactNode[];
  /** The texture behind all of them, which stays put while they change. */
  ground: string;
  labels: { group: string; example?: string; pause: string; play: string };
}) {
  const root = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  // The scene on its way out keeps moving until it has faded.
  const [last, setLast] = useState<{ now: number; before: number | null }>({ now: 0, before: null });
  const [turning, setTurning] = useState(false);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);

  if (last.now !== index) setLast({ now: index, before: last.now });

  useEffect(() => {
    if (last.before === null) return;
    const id = setTimeout(() => setLast((l) => ({ ...l, before: null })), 400);
    return () => clearTimeout(id);
  }, [last]);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setTurning(true);
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: "-15% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const moving = visible && !paused;

  return (
    <div
      ref={root}
      role="group"
      aria-label={labels.group}
      className="overflow-hidden rounded-card border-4 border-white/45 bg-light-bg bg-clip-padding text-left backdrop-blur-xl"
    >
      <div
        className="grid grid-cols-4 border-b border-light-border"
        onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setHeld(false)}
      >
        {tabs.map((tab, i) => {
          const on = i === index;
          return (
            <button
              key={tab.id}
              type="button"
              aria-pressed={on}
              onClick={() => {
                setTurning(false);
                setPaused(false);
                setIndex(i);
              }}
              className={cn(
                "relative min-h-12 border-l border-light-border px-1 py-3.5 text-center font-display text-[0.875rem] font-medium leading-snug whitespace-nowrap transition first:border-l-0 focus-visible:-outline-offset-2 sm:text-body md:py-5",
                on
                  ? "bg-light-surface text-light-text"
                  : "bg-light-bg text-light-muted hover:bg-light-surface/60 hover:text-light-text",
              )}
            >
              <span className="lg:hidden">{tab.short}</span>
              <span className="hidden lg:inline">{tab.label}</span>
              {on ? (
                <span
                  key={turning ? "turning" : "still"}
                  aria-hidden
                  className={cn("absolute inset-x-0 bottom-0 h-0.5 bg-accent", turning && css.fill)}
                  style={turning ? { animationPlayState: moving && !held ? "running" : "paused" } : undefined}
                  onAnimationEnd={() => setIndex((i + 1) % tabs.length)}
                />
              ) : null}
            </button>
          );
        })}
      </div>

      <div
        className={cn(
          "relative isolate h-[27.5rem] overflow-hidden bg-night md:h-[clamp(28rem,40vw,36.5rem)]",
          !moving && "hold-animations",
        )}
      >
        <Image src={ground} alt="" fill sizes="(min-width: 1440px) 1312px, 100vw" className="-z-10 object-cover" />
        {scenes.map((scene, i) => (
          <div
            key={tabs[i].id}
            aria-hidden={i !== index || undefined}
            className={cn(css.scene, i === index && css.open, (i === index || i === last.before) && css.play)}
          >
            {scene}
          </div>
        ))}

        <div className="absolute bottom-3 right-3 z-10 flex items-center gap-2 text-[0.875rem] font-medium leading-none text-light-text md:bottom-4 md:right-4">
          {labels.example ? (
            <span className={cn("rounded-btn bg-white/85 px-2.5 py-2 transition-opacity duration-300", !tabs[index].example && "opacity-0")}>
              {labels.example}
            </span>
          ) : null}
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? labels.play : labels.pause}
            className="grid h-11 w-11 place-items-center rounded-btn bg-white/85 transition hover:bg-white motion-reduce:hidden"
          >
            <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4 fill-current">
              {paused ? <path d="M7 4l13 8-13 8z" /> : <path d="M6 5h4v14H6zM14 5h4v14h-4z" />}
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
