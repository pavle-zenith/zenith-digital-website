import Image from "next/image";
import Link from "next/link";

import { AskAi } from "@/components/layout/AskAi";
import { CopyrightText } from "@/components/layout/Copyright";
import { FooterClock } from "@/components/layout/FooterClock";
import { keepLast } from "@/components/sections/free-audit/keepLast";
import { footer } from "@/content/home";
import { migrationGuides } from "@/content/migration-guides";
import { hubRoutable } from "@/content/industries";
import { compareHubRoutable } from "@/content/comparisons";
import { costCalculatorRoutable } from "@/content/tools/status";
import { glossaryRoutable } from "@/lib/glossary-index";
import { resourcesHubRoutable } from "@/lib/resources-index";
import { servesRaw } from "@/lib/utils";

/**
 * Footer (light, live-site layout). Top: mission paragraph left, three live city
 * clocks right. Then a hairline and the link columns (Company / Resources /
 * Move to Wix Studio / Contact information). Below, the partner logo strip with a boxed free-audit
 * CTA on the right (in place of socials). A meta bar carries the copyright and
 * legal links, and the giant uppercase wordmark blends up from the very bottom.
 */
export function Footer() {
  return (
    <footer className="tone-light overflow-hidden bg-light-bg text-light-text">
      {/* Mission + city clocks — top rule confined to the frame column */}
      <div className="frame frame-divide flex flex-col justify-between gap-10 pb-12 pt-16 md:flex-row md:items-start">
        <p className="max-w-md text-body-lg">{keepLast(footer.mission)}</p>
        <div className="flex gap-12">
          {footer.clocks.map((c) => (
            <FooterClock key={c.city} city={c.city} tz={c.tz} />
          ))}
        </div>
      </div>

      {/* Middle of the footer — link columns + partner strip share one
          inverted-texture layer, confined to the frame column and fading out
          into the white footer at its top and bottom edges. */}
      <div className="relative">
        <div
          className="pointer-events-none absolute inset-y-0 left-1/2 w-full max-w-[var(--container-site)] -translate-x-1/2 overflow-hidden"
          aria-hidden
        >
          <Image
            src="/textures/studio-texture.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-[0.28] invert"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, color-mix(in srgb, var(--color-light-bg) 92%, transparent) 0%, color-mix(in srgb, var(--color-light-bg) 55%, transparent) 60%, color-mix(in srgb, var(--color-light-bg) 20%, transparent) 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, var(--color-light-bg) 0%, transparent 18%, transparent 82%, var(--color-light-bg) 100%)",
            }}
          />
        </div>

        <div className="frame frame-divide relative py-12">
          {/* Four link columns. Phones: Company and Resources side by side,
              then the guides and contact at full width. Tablets: two by two.
              From lg: one row of four. Ask AI sits beside them only from xl,
              where the row has room for both; below that it drops under. */}
          <div className="flex flex-col gap-12 xl:flex-row xl:items-start xl:justify-between">
            <div className="grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-4">
              {footer.columns.map((col) => (
                <div key={col.heading}>
                  <h2 className="mb-5 font-mono text-label uppercase track-label text-light-muted">
                    {col.heading}
                  </h2>
                  {/* Phones: the gap moves into each link as padding, so rows
                      keep their 31px pitch but the tap target is the full
                      row rather than the 19px line of text. */}
                  <ul className="lg:space-y-3">
                    {/* A link marked requiresHub (Industries),
                        requiresCompare (Compare platforms),
                        requiresCalculator, requiresResources or
                        requiresGlossary waits for its page to have a
                        route, so the footer never links a 404. */}
                    {col.links
                      .filter(
                        (link) =>
                          (!("requiresHub" in link) || hubRoutable) &&
                          (!("requiresCompare" in link) || compareHubRoutable) &&
                          (!("requiresCalculator" in link) || costCalculatorRoutable) &&
                          (!("requiresResources" in link) || resourcesHubRoutable) &&
                          (!("requiresGlossary" in link) || glossaryRoutable),
                      )
                      .map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="inline-block py-1.5 font-display font-medium transition hover:text-accent lg:py-0"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              {/* Migration guides: one link per published guide, so an
                  unpublished one never reaches the footer. Phones give it
                  the full width, so "Wix Harmony to Wix Studio" holds one
                  line instead of breaking in a half-width column. */}
              <div className="col-span-2 md:col-span-1">
                <h2 className="mb-5 font-mono text-label uppercase track-label text-light-muted">
                  {footer.guidesHeading}
                </h2>
                <ul className="lg:space-y-3">
                  {migrationGuides.map((guide) => (
                    <li key={guide.slug}>
                      <Link
                        href={`/services/${guide.slug}`}
                        className="inline-block py-1.5 font-display font-medium transition hover:text-accent lg:py-0"
                      >
                        {guide.platform} to Wix Studio
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact information. Full width on phones too: in the
                  right-hand half column the email ran past the frame. */}
              <div className="col-span-2 md:col-span-1">
                <h2 className="mb-5 font-mono text-label uppercase track-label text-light-muted">
                  {footer.contact.heading}
                </h2>
                <ul className="font-display font-medium lg:space-y-3">
                  <li>
                    <a
                      href={`mailto:${footer.contact.email}`}
                      className="inline-block py-1.5 transition hover:text-accent lg:py-0"
                    >
                      {footer.contact.email}
                    </a>
                  </li>
                  <li className="py-1.5 lg:py-0">{footer.contact.city}</li>
                  <li>
                    <a
                      href={`tel:${footer.contact.phone.replace(/\s/g, "")}`}
                      className="inline-block py-1.5 transition hover:text-accent lg:py-0"
                    >
                      {footer.contact.phone}
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Ask AI about Zenith — fourth column on the right */}
            <AskAi />
          </div>
        </div>

        {/* Partners + audit box */}
        <div className="frame relative flex flex-col justify-between gap-10 pb-14 pt-6 lg:flex-row lg:items-center">
          <div>
            <p className="text-body-lg font-medium">{footer.partnersLabel}</p>
            {/* Phones: a 3-up grid. Free wrapping left MOD alone on a third
                row (2-2-1). */}
            <div className="mt-6 grid grid-cols-3 items-center gap-x-6 gap-y-6 sm:flex sm:flex-wrap sm:gap-x-12">
              {footer.partners.map((p) => {
                const logo = (
                  <Image
                    src={p.src}
                    // SVGs skip the optimizer, which won't process them.
                    unoptimized={servesRaw(p.src) || p.src.endsWith(".svg")}
                    alt={p.alt}
                    width={180}
                    height={40}
                    // White marks are inverted to black; a coloured mark
                    // (`mono`) is flattened to the same black instead.
                    className={`${p.className} w-auto object-contain ${p.mono ? "brightness-0" : "invert"}`}
                  />
                );
                // A listing that asks for a link back gets one, in a new tab.
                return p.href ? (
                  <a key={p.alt} href={p.href} target="_blank" rel="noopener" className="tap flex transition-opacity hover:opacity-70">
                    {logo}
                  </a>
                ) : (
                  <span key={p.alt} className="flex">
                    {logo}
                  </span>
                );
              })}
            </div>
          </div>

          {/* Audit box (in place of socials) */}
          <Link
            href={footer.audit.cta.href}
            className="group flex shrink-0 items-center justify-between gap-8 rounded-[8px] border border-light-border bg-light-bg p-6 transition hover:bg-light-surface lg:max-w-sm"
          >
            <div>
              <p className="font-display text-body-lg font-medium">
                {footer.audit.heading}
              </p>
              <p className="mt-1 text-body text-light-muted">
                {footer.audit.text}
              </p>
            </div>
            <span className="font-display text-h3 font-medium text-accent transition group-hover:translate-x-1">
              <span aria-hidden>&rarr;</span>
            </span>
          </Link>
        </div>
      </div>

      {/* Meta bar — rule confined to the frame column like the ones above.
          Set a step down from body (14px) so the copyright holds one line:
          beside the legal links once the row has room for both (xl), on a
          line of its own above them before that, and balanced when a phone
          has to break it, so it never leaves one word behind. */}
      <div>
        <div className="frame frame-divide flex flex-col gap-3 py-6 text-[0.875rem] leading-relaxed text-light-muted xl:flex-row xl:items-center xl:justify-between xl:gap-8">
          <p className="text-balance xl:whitespace-nowrap">
            <CopyrightText text={footer.copyright} builtYear={new Date().getFullYear()} />
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {footer.legal.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="tap transition hover:text-light-text"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Giant uppercase wordmark blending up from the very bottom — contained
          within the frame's inner padding */}
      <div
        aria-hidden
        className="frame pointer-events-none -mt-1 select-none [border-inline:0]"
      >
        <span
          className="block translate-y-[22%] text-center font-display font-medium uppercase leading-[0.8] tracking-tight text-transparent"
          style={{
            // 12vw, capped so the wordmark never outgrows the 1440px frame column
            fontSize: "clamp(48px, 12vw, 186px)",
            // Bottom 22% is clipped by the footer edge, so keep the ink strong
            // through the visible bottom and fade out toward the top.
            backgroundImage:
              "linear-gradient(to top, color-mix(in srgb, var(--color-accent) 50%, transparent) 0%, color-mix(in srgb, var(--color-accent) 44%, transparent) 30%, color-mix(in srgb, var(--color-accent) 12%, transparent) 68%, transparent 92%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
          }}
        >
          {footer.wordmark}
        </span>
      </div>
    </footer>
  );
}
