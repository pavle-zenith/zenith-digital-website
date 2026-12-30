"use client";

import { useId, useRef } from "react";

import { keepLast } from "@/components/sections/free-audit/keepLast";
import type { Guarantee } from "@/content/guarantee";

/**
 * The delivery guarantee's line on The Zenith, and its terms in a dialog. The
 * words arrive as props, and only while the guarantee is switched on
 * (content/guarantee.ts): never import them here, or they'd ship in the
 * browser's JavaScript even while it's off. The type import carries none.
 */
export function GuaranteeNote({ line, link, close, terms }: Guarantee) {
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();

  return (
    <div className="mt-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-white/20 pt-5">
      <p className="text-body font-medium">{keepLast(line)}</p>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        className="text-body underline decoration-white/40 underline-offset-4 transition hover:decoration-white"
      >
        {link}
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={id}
        // A click on the backdrop lands on the dialog itself.
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="tone-light m-auto w-[min(34rem,calc(100vw-2.5rem))] rounded-card border border-light-border bg-light-bg p-0 text-light-text backdrop:bg-night/70"
      >
        <div className="p-6 sm:p-8">
          <h4 id={id} className="font-display text-h3 font-medium leading-tight tracking-tight text-balance">
            {line}
          </h4>
          <dl className="mt-5 flex flex-col gap-4">
            {terms.map((t) => (
              <div key={t.title}>
                <dt className="text-body font-medium">{t.title}</dt>
                <dd className="mt-1 text-body text-light-muted">{keepLast(t.body)}</dd>
              </div>
            ))}
          </dl>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="btn btn-animated mt-7 w-full sm:w-auto"
          >
            {close}
          </button>
        </div>
      </dialog>
    </div>
  );
}
