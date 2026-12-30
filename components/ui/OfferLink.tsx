"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** A link to an offer's page inside a sentence. On that page itself it's plain text. */
export function OfferLink({ href, children }: { href: string; children: React.ReactNode }) {
  if (usePathname() === href) return <>{children}</>;
  return (
    <Link href={href} className="font-medium underline decoration-current/40 underline-offset-4 transition hover:decoration-current">
      {children}
    </Link>
  );
}
