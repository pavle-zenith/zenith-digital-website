import Link from "next/link";

import { ArrowSwap } from "@/components/ui/ArrowSwap";
import { cn, isInternal } from "@/lib/utils";
import type { CtaLink, Tone } from "@/lib/types";

/**
 * The site's button (owner's style, 30 Dec 2026; the CSS is in globals.css).
 *
 * `tone` is the ground it stands on. The main button is Midnight Ink on light
 * ground, daylight photos included, and white on navy and night photos, where
 * ink disappears. The second one is white with a hairline on light and only an
 * outline on dark, so it never looks like the main one.
 *
 * `size="lg"` is for a hero and at most one button in a section. On phones every
 * button is full width and pairs stack.
 */
function classes(variant: "primary" | "secondary", tone: Tone, size: "md" | "lg") {
  const dark = tone === "dark";
  const look =
    variant === "primary"
      ? dark
        ? "btn-white"
        : "btn-animated"
      : dark
        ? "border border-white/30 text-text transition hover:bg-white/10"
        : "btn-line";
  return cn("group btn w-full active:scale-[.99] sm:w-auto", size === "lg" && "btn-lg", look);
}

export function Button({
  cta,
  tone = "dark",
  size = "md",
  className,
  children,
  onClick,
}: {
  cta: CtaLink;
  tone?: Tone;
  size?: "md" | "lg";
  className?: string;
  children?: React.ReactNode;
  /**
   * Fires alongside navigation. The mobile nav drawer needs this: a CTA that
   * routes but leaves the drawer open drops the visitor on the new page with
   * the menu still covering it.
   */
  onClick?: (event: React.MouseEvent<HTMLAnchorElement>) => void;
}) {
  const variant = cta.variant || "primary";
  const cls = cn(classes(variant, tone, size), className);
  const label = children ?? cta.label;
  if (isInternal(cta.href)) {
    return (
      <Link href={cta.href} className={cls} onClick={onClick}>
        {label}
        <ArrowSwap />
      </Link>
    );
  }
  // mailto: and tel: hand off to the mail or phone app. In a new tab they
  // leave a blank tab behind, so only real external pages open in one.
  const handsOff = /^(mailto|tel):/.test(cta.href);
  return (
    <a
      href={cta.href}
      className={cls}
      rel={handsOff ? undefined : "noopener"}
      target={handsOff ? undefined : "_blank"}
      onClick={onClick}
    >
      {label}
      <ArrowSwap />
    </a>
  );
}
