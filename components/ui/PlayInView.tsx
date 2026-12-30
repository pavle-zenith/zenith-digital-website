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
}: {
  children: React.ReactNode;
  className?: string;
  /** How much of it must show before it starts. */
  threshold?: number;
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

  return (
    <div ref={ref} className={cn("min-w-0", className, phase === "hold" && "hold-animations")}>
      {/* A new key restarts what the page load already set going. */}
      <div key={phase === "server" ? "server" : "live"} className="h-full">
        {children}
      </div>
    </div>
  );
}
