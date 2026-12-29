import Image from "next/image";

import { ContactForm } from "@/components/forms/ContactForm";
import { keepLast } from "@/components/sections/free-audit/keepLast";
import { ContactIcon } from "@/components/ui/ContactIcon";
import { Section } from "@/components/ui/Section";
import { bookContact as c } from "@/content/book-a-call";

/**
 * "Rather write?", the last section of /book-a-call: email and WhatsApp left,
 * the form right, on wind-cut snow at night. A different picture from the
 * hero's mountains, so the page doesn't end where it began.
 */
export function ContactSection() {
  return (
    <Section
      id="contact"
      tone="dark"
      divide={false}
      // scroll-mt goes on the section, since that's the anchor target.
      className="relative isolate scroll-mt-[calc(4rem+var(--announce-h))] overflow-hidden !bg-night"
      frameClassName="!py-10 md:!py-20"
    >
      <Image src={c.image} alt="" fill sizes="(max-width: 767px) 300vw, 100vw" className="-z-10 object-cover" />
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-night via-night/35 to-night/10" />

      <div className="grid gap-7 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <div>
          <h2 className="font-display text-h2 font-medium leading-tight tracking-tight text-white">{c.heading}</h2>
          <p className="mt-3 max-w-[26rem] text-body-lg font-medium text-white/80">{keepLast(c.paragraph)}</p>
          <ul className="mt-3 flex flex-col md:mt-5">
            {c.direct.map((way) => (
              <li key={way.href}>
                <a
                  href={way.href}
                  {...(way.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
                  className="group inline-flex min-h-11 items-center gap-3 font-medium text-white"
                >
                  <ContactIcon name={way.icon} className="h-5 w-5 shrink-0" />
                  <span className="underline decoration-white/40 underline-offset-4 transition group-hover:decoration-white">
                    {way.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <ContactForm />
      </div>
    </Section>
  );
}
