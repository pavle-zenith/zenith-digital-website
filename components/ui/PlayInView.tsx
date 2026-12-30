"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

/**
 * Holds the CSS animations inside it at their first frame until it scrolls into
 * view, then lets them play once. For pieces that would otherwise act out their
 * scene off screen, on page load.
 *
 * The server sends the piece as it is, so with no JavaScript the animations
 * simply run on load and end on the finished picture. With reduced motion
 * nothing is held: the global rule in globals.css jumps to that picture.
 */
export function PlayInView({
  children,
  className,
  threshold = 0.45,
  replay = false,
}: {
  children: React.ReactNode;
  className?: string;
  /** How much of it must show before it starts. */
  threshold?: number;
  /** Once it's finished, a mouse coming back to the card around it plays it again. */
  replay?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"server" | "hold" | "play">("server");

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= threshold) {
          setPhase("play");
          io.disconnect();
        } else {
          setPhase("hold");
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  useEffect(() => {
    const el = ref.current;
    const card = replay ? el?.closest("article") : null;
    if (!el || !card || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const again = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const scene = el.getAnimations({ subtree: true });
      if (scene.every((a) => a.playState === "finished")) scene.forEach((a) => a.play());
    };
    card.addEventListener("pointerenter", again);
    return () => card.removeEventListener("pointerenter", again);
  }, [replay]);

  return (
    <div ref={ref} className={cn("min-w-0", className, phase === "hold" && "hold-animations")}>
      {/* A new key restarts what the page load already set going. */}
      <div key={phase === "server" ? "server" : "live"} className="h-full">
        {children}
      </div>
    </div>
  );
}
