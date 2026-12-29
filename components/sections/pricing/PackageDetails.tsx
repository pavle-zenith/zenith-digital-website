"use client";

import { useId, useState } from "react";

import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { MORPH } from "@/lib/morph";
import { cn } from "@/lib/utils";

/**
 * On phones, folds a package's list behind a row of its own so the prices stay
 * close together. From md the list is simply open. It's in the HTML either way.
 */
export function PackageDetails({ label, name, children }: { label: string; name: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
        className="flex min-h-11 w-full items-center justify-between gap-2 text-body font-medium md:hidden"
      >
        <span>
          {label}
          <span className="sr-only"> in {name}</span>
        </span>
        <FeatureIcon name="chevron-down" className={cn("h-4 w-4 transition-transform", MORPH, open && "rotate-180")} />
      </button>
      <div
        id={id}
        className={cn(
          "max-md:grid max-md:transition-[grid-template-rows,visibility]",
          MORPH,
          open ? "max-md:grid-rows-[1fr]" : "max-md:invisible max-md:grid-rows-[0fr]",
        )}
      >
        <div className="max-md:overflow-hidden">{children}</div>
      </div>
    </>
  );
}
