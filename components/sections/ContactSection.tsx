import { keepLast } from "@/components/sections/free-audit/keepLast";
import { Section } from "@/components/ui/Section";
import { ContactForm } from "@/components/forms/ContactForm";
import { bookContact } from "@/content/book-a-call";

/** Marks for the direct-contact chips, keyed off the content's `icon`. */
const CONTACT_ICONS: Record<string, React.ReactNode> = {
  // lucide:mail
  email: (
    <path
      d="M22 7.5v9a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 2 16.5v-9A2.5 2.5 0 0 1 4.5 5h15A2.5 2.5 0 0 1 22 7.5zm-2 .5-8 5-8-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  // simple-icons:whatsapp
  whatsapp: (
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12 12 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.83 9.83 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.8 11.8 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.9 11.9 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.82 11.82 0 0 0-3.48-8.413Z" />
  ),
};

/**
 * The contact block's text: heading, paragraph and the direct-route chips
 * (email, WhatsApp). Shared by ContactSection and the /book-a-call hero,
 * which sets it beside the calendar (owner, 20 Nov 2026, a conversion test).
 * `compact` drops the heading to h3 size for the narrower hero column.
 */
export function ContactIntro({ compact = false }: { compact?: boolean }) {
  return (
    <>
      <h2
        className={
          compact
            ? "font-display text-h3 font-medium leading-snug tracking-tight text-balance"
            : "font-display text-h2 font-medium leading-tight tracking-tight text-balance"
        }
      >
        {bookContact.heading}
      </h2>
      <p
        className={
          compact
            ? "mt-2 max-w-md text-body leading-relaxed text-light-muted"
            : "mt-4 max-w-md text-body-lg font-medium text-light-muted"
        }
      >
        {keepLast(bookContact.paragraph)}
      </p>

      {/* Icon chips, matching the founder section's profile links. The
          label survives as the accessible name, so a screen reader still
          hears "Email" rather than "link". */}
      <ul className={compact ? "mt-4 flex flex-wrap items-center gap-2" : "mt-6 flex flex-wrap items-center gap-2"}>
        {bookContact.direct.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              aria-label={link.label}
              title={link.label}
              {...(link.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
              className="flex h-10 w-10 items-center justify-center rounded-[6px] border border-light-border bg-light-bg text-light-text transition hover:border-accent hover:text-accent"
            >
              <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden>
                {CONTACT_ICONS[link.icon]}
              </svg>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}

/**
 * Contact block, heading and direct routes left, form right. Was below the
 * FAQ on /book-a-call; since 20 Nov 2026 the form sits beside the calendar
 * in BookHero instead (a conversion test). Kept so the old layout is a
 * one-line swap back in app/(site)/book-a-call/page.tsx. Tinted on the frame
 * column, not the section element, so the grey stops at the side rails.
 */
export function ContactSection() {
  return (
    <Section
      id="contact"
      tone="light"
      // scroll-mt goes on the section, since that's the anchor target.
      className="scroll-mt-[calc(5rem+var(--announce-h))]"
      frameClassName="bg-light-surface !py-12 md:!py-20"
    >
      <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="lg:sticky lg:top-[calc(6rem+var(--announce-h))] lg:self-start">
          <ContactIntro />
        </div>

        <ContactForm />
      </div>
    </Section>
  );
}
