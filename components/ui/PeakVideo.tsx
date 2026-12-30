"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

/**
 * Each file, fetched once and shared by every place that shows it: Safari
 * otherwise downloads it again for each one.
 */
const files = new Map<string, Promise<string>>();
function loadFile(src: string) {
  let file = files.get(src);
  if (!file) {
    file = fetch(src)
      .then((res) => {
        if (!res.ok) throw new Error(`${res.status}`);
        return res.blob();
      })
      .then((blob) => URL.createObjectURL(blob))
      .catch((err) => {
        files.delete(src); // the next one to come on screen tries again
        throw err;
      });
    files.set(src, file);
  }
  return file;
}

/**
 * A mountain's drifting cloud, laid over its still: the homepage's hero and
 * closing section, the free audit's hero, closing section and step 2, and the
 * hero of /services/website-and-seo. `src` is the file, whose first
 * frame is the still. It is asked for only once the page has finished loading,
 * and only without reduced motion or data saver. It fills the still's box and
 * fades in when it plays, so nothing moves and a blocked autoplay just leaves
 * the still. It plays only while it's on screen. Give it the still's
 * `object-position`, or the two won't line up.
 */
export function PeakVideo({
  src,
  className,
  media,
}: {
  src: string;
  className?: string;
  /** Only where this media query matches, e.g. "(min-width: 1024px)". */
  media?: string;
}) {
  const [playing, setPlaying] = useState(false);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = video.current;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!v || calm || saver || (media && !window.matchMedia(media).matches)) return;

    let onScreen = false;
    const seen = new IntersectionObserver(
      (entries) => {
        onScreen = entries.at(-1)?.isIntersecting ?? false;
        if (!onScreen) {
          v.pause();
          return;
        }
        loadFile(src)
          .then((url) => {
            if (!v.src) v.src = url;
            if (!onScreen) return;
            // React sets `muted` as a property only; iOS also wants it before play().
            v.muted = true;
            return v.play();
          })
          .catch(() => {});
      },
      { rootMargin: "200px" },
    );
    let timer: ReturnType<typeof setTimeout>;
    const ask = () => {
      timer = setTimeout(() => seen.observe(v), 400);
    };
    if (document.readyState === "complete") ask();
    else window.addEventListener("load", ask, { once: true });
    return () => {
      onScreen = false;
      clearTimeout(timer);
      seen.disconnect();
      window.removeEventListener("load", ask);
    };
  }, [src, media]);

  return (
    <video
      ref={video}
      muted
      loop
      playsInline
      preload="none"
      tabIndex={-1}
      onPlaying={() => setPlaying(true)}
      className={cn(
        "absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
        playing ? "opacity-100" : "opacity-0",
        className,
      )}
    />
  );
}
