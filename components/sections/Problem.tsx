import Image from "next/image";

import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { whyZenith } from "@/content/home";

/**
 * "Why Zenith Digital" (owner brief, 11 Dec 2026; structure after Flowout's
 * "Why Flowout", our own type, colours and icons): the eyebrow, one heading
 * in two tones (its last clause in the muted colour, same size and weight),
 * then six reasons in a quiet grid, three across on desktop, two on tablet,
 * one on phones. No call to action (owner, 11 Dec 2026): the section ends on
 * the grid, and the old highlight image runs full width beneath it, rail to
 * rail, as the gap before the next section.
 *
 * NO CARDS. Each reason hangs off a thin dashed rule on its left instead of
 * sitting in a box. DESIGN.md keeps dashes for measurement grids; this is the
 * owner's one other use, and it's deliberate: a dashed rule reads lighter than
 * a section hairline, so the six points stay a list, not six panels.
 */
export function Problem() {
  return (
    <>
      <Section tone="light" frameClassName="!py-14 md:!py-24">
        <Eyebrow>{whyZenith.eyebrow}</Eyebrow>
        <h2 className="max-w-4xl font-display text-statement font-medium leading-[1.1] tracking-tight text-balance">
          {whyZenith.heading} <span className="text-light-muted">{whyZenith.headingMuted}</span>
        </h2>

        <ul role="list" className="mt-12 grid gap-x-10 gap-y-12 md:mt-16 md:grid-cols-2 md:gap-y-14 lg:grid-cols-3">
          {whyZenith.items.map((item) => (
            <li key={item.title} className="border-l border-dashed border-(--rule) pl-6">
              <span className="flex h-6 items-center text-light-text">
                <ReasonIcon name={item.icon} />
              </span>
              <h3 className="mt-5 font-display text-h3 font-medium leading-snug tracking-tight text-balance">
                {item.title}
              </h3>
              <p className="mt-2 max-w-md text-body leading-relaxed text-light-muted text-pretty">{item.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* The image band: edge to edge of the frame, shown whole at 16:9. Its
          section draws the top rule; the next section draws the one below. */}
      <Section tone="light" frameClassName="!py-0">
        <div className="frame-bleed relative aspect-[16/9] overflow-hidden bg-bg">
          <Image
            src={whyZenith.image.src}
            alt={whyZenith.image.alt}
            fill
            sizes="(max-width: 1440px) 100vw, 1440px"
            className="object-cover"
          />
        </div>
      </Section>
    </>
  );
}

/**
 * One line icon per reason (Lucide, the same paths as components/ui/
 * FeatureIcon). The first six predate this section; the rest were added for it.
 */
function ReasonIcon({ name }: { name: string }) {
  const paths: Record<string, React.ReactNode> = {
    // lucide:arrow-right-left
    migrate: (
      <>
        <path d="m16 3 4 4-4 4" />
        <path d="M20 7H4" />
        <path d="m8 21-4-4 4-4" />
        <path d="M4 17h16" />
      </>
    ),
    // lucide:search
    search: (
      <>
        <path d="m21 21-4.34-4.34" />
        <circle cx="11" cy="11" r="8" />
      </>
    ),
    // lucide:layout-grid
    grid: (
      <>
        <rect width="7" height="7" x="3" y="3" rx="1" />
        <rect width="7" height="7" x="14" y="3" rx="1" />
        <rect width="7" height="7" x="14" y="14" rx="1" />
        <rect width="7" height="7" x="3" y="14" rx="1" />
      </>
    ),
    // lucide:award
    award: (
      <>
        <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
        <circle cx="12" cy="8" r="6" />
      </>
    ),
    // lucide:globe
    globe: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
        <path d="M2 12h20" />
      </>
    ),
    // lucide:rocket
    rocket: (
      <>
        <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09" />
        <path d="M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z" />
        <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05" />
      </>
    ),
    // lucide:user
    user: (
      <>
        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </>
    ),
    // lucide:receipt
    receipt: (
      <>
        <path d="M4 2v20l2.5-1.5L9 22l2.5-1.5L14 22l2.5-1.5L19 22V2l-2.5 1.5L14 2l-2.5 1.5L9 2 6.5 3.5Z" />
        <path d="M8 8h8M8 12h8M8 16h5" />
      </>
    ),
    // lucide:calendar
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 11h18" />
      </>
    ),
    // lucide:chart-column
    chart: (
      <>
        <path d="M3 3v16a2 2 0 0 0 2 2h16" />
        <path d="M18 17V9M13 17V5M8 17v-3" />
      </>
    ),
    // lucide:lock
    lock: (
      <>
        <rect x="4" y="10" width="16" height="11" rx="2" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      </>
    ),
  };

  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {paths[name]}
    </svg>
  );
}
