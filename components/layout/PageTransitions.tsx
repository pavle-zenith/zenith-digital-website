"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";

/** Paths that aren't app pages: the Studio, the static /p/ pages, APIs. */
const NOT_A_PAGE = /^\/(studio|p|api)(\/|$)/;
/** Anything with a file extension (llms.txt, PDFs, images). */
const FILE = /\.[a-z0-9]{2,5}$/i;
/** Longest the old page stays frozen waiting for the new one, in ms. */
const MAX_WAIT = 1500;

/**
 * PAGE SWITCHES (owner, 1 Dec 2026: "clean snappy", like DesignMe and By
 * Crawford). The announcement bar and nav hold still; under them the new
 * page dissolves in over the old one with a small rise, in about 320ms (owner,
 * 11 Dec 2026: no dark flash). The motion lives in globals.css
 * (::view-transition-*); this only starts it.
 *
 * HOW. The browser's View Transitions API, no library: a click on an
 * internal link is taken over before Next's <Link> sees it (Link skips a
 * click whose default is already prevented), and the navigation runs inside
 * document.startViewTransition. The transition waits until the new path has
 * committed, which a layout effect on the pathname signals, so the browser
 * snapshots the finished page, already scrolled by Next.
 *
 * WHAT IT LEAVES ALONE, so those keep their normal behaviour:
 *  - the first load (nothing animates, so load speed and LCP don't change);
 *  - back and forward;
 *  - links on the same page (anchors, the glossary and blog filters);
 *  - new tabs, modified clicks, downloads, other sites, files, /studio, /p/;
 *  - browsers without the API, and anyone who prefers reduced motion.
 * A link can opt out with `data-no-transition`.
 */
export function PageTransitions() {
  const router = useRouter();
  const pathname = usePathname();
  const pending = useRef<(() => void) | null>(null);
  const busy = useRef(false);

  // The new route has committed: let the browser take the "after" snapshot.
  useLayoutEffect(() => {
    pending.current?.();
    pending.current = null;
  }, [pathname]);

  useEffect(() => {
    if (!("startViewTransition" in document)) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const onClick = (e: MouseEvent) => {
      if (busy.current || reduced.matches) return;
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]");
      if (!(a instanceof HTMLAnchorElement)) return;
      if ((a.target && a.target !== "_self") || a.hasAttribute("download") || a.hasAttribute("data-no-transition")) {
        return;
      }
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      if (NOT_A_PAGE.test(url.pathname) || FILE.test(url.pathname)) return;

      e.preventDefault();
      busy.current = true;
      const committed = new Promise<void>((resolve) => {
        pending.current = resolve;
      });
      const transition = document.startViewTransition(() => {
        router.push(url.pathname + url.search + url.hash);
        // A slow page doesn't hold the old one frozen for long.
        return Promise.race([committed, new Promise<void>((r) => setTimeout(r, MAX_WAIT))]);
      });
      transition.finished.finally(() => {
        busy.current = false;
      });
    };

    // Capture phase on the document runs before React's own handlers.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  return null;
}
