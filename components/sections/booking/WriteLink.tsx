"use client";

/** Down to the contact form with its first field ready to type in. Without JavaScript it's a plain anchor. */
export function WriteLink({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className={className}
      onClick={(e) => {
        const section = document.querySelector(href);
        const field = section?.querySelector<HTMLElement>("input:not([type=hidden])");
        if (!section || !field) return;
        // Following the link would take the focus off the field again.
        e.preventDefault();
        section.scrollIntoView();
        field.focus({ preventScroll: true });
        window.history.replaceState(null, "", href);
      }}
    >
      {children}
    </a>
  );
}
