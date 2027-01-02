---
name: Zenith Digital
description: A drafting-table system of hairline-framed columns, near-black ink, and zero lift.
colors:
  bg: "#0a1020"
  surface: "#111a2e"
  surface-2: "#1a2540"
  border: "rgba(255, 255, 255, 0.09)"
  text: "#f6f8fc"
  text-muted: "#97a3bc"
  light-bg: "#ffffff"
  light-surface: "#f4f6fa"
  light-text: "#0a1020"
  light-muted: "#59637a"
  light-border: "#e6e9f1"
  accent: "#02013a"
  accent-hover: "#14134f"
  accent-ink: "#ffffff"
  accent-subtle: "rgba(2, 1, 58, 0.06)"
  accent-line: "rgba(2, 1, 58, 0.18)"
  positive: "#35c88c"
  positive-ink: "#187e55"
  negative: "#e5484d"
  negative-ink: "#c2262b"
  warning: "#f5a623"
  warning-ink: "#9f630a"
typography:
  display:
    fontFamily: "SF Pro Display, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 6vw, 5.5rem)"
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "SF Pro Display, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 4.5vw, 3.75rem)"
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  statement:
    fontFamily: "SF Pro Display, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 3.5vw, 3rem)"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  title:
    fontFamily: "SF Pro Display, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 3vw, 2.5rem)"
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Inter Display, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "normal"
  body-lg:
    fontFamily: "Inter Display, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "normal"
  label:
    fontFamily: "Saans Mono, ui-monospace, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.04em"
rounded:
  btn: "6px"
  card: "8px"
  pill: "9999px"
spacing:
  1: "4px"
  2: "8px"
  3: "12px"
  4: "16px"
  6: "24px"
  8: "32px"
  12: "48px"
  16: "64px"
  24: "96px"
  32: "128px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-ink}"
    rounded: "{rounded.btn}"
    padding: "12px 24px"
    typography: "{typography.body}"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
    textColor: "{colors.accent-ink}"
  button-secondary-dark:
    backgroundColor: "transparent"
    textColor: "{colors.text}"
    rounded: "{rounded.btn}"
    padding: "12px 24px"
    typography: "{typography.body}"
  button-secondary-dark-hover:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.text}"
  button-secondary-light:
    backgroundColor: "transparent"
    textColor: "{colors.light-text}"
    rounded: "{rounded.btn}"
    padding: "12px 24px"
    typography: "{typography.body}"
  button-secondary-light-hover:
    backgroundColor: "{colors.light-surface}"
    textColor: "{colors.light-text}"
  pill:
    backgroundColor: "transparent"
    textColor: "{colors.light-muted}"
    rounded: "{rounded.pill}"
    padding: "4px 12px"
    typography: "{typography.label}"
  pill-accent:
    backgroundColor: "{colors.accent-subtle}"
    textColor: "{colors.accent}"
    rounded: "{rounded.pill}"
    padding: "4px 12px"
    typography: "{typography.label}"
  filter-tab:
    backgroundColor: "transparent"
    textColor: "{colors.light-text}"
    rounded: "{rounded.btn}"
    padding: "8px 16px"
    typography: "{typography.body}"
  filter-tab-active:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-ink}"
    rounded: "{rounded.btn}"
    padding: "8px 16px"
  card:
    backgroundColor: "{colors.light-bg}"
    textColor: "{colors.light-text}"
    rounded: "{rounded.card}"
  input:
    backgroundColor: "{colors.light-bg}"
    textColor: "{colors.light-text}"
    rounded: "{rounded.btn}"
    padding: "12px 16px"
    typography: "{typography.body}"
  slider-arrow:
    backgroundColor: "{colors.light-bg}"
    textColor: "{colors.light-text}"
    rounded: "{rounded.btn}"
    height: "40px"
    width: "40px"
---

# Design System: Zenith Digital

## Overview

**Creative North Star: "The Drafting Table"**

Every section on this site is a measured column pinned between two visible rails, with a hairline rule drawn across the top. Nothing floats, nothing lifts, and only a button casts a shadow. The frame is not decoration around the content; the frame is the evidence that the content was measured. A visitor scrolling the homepage is reading a drawing set, and the registration marks stay visible on purpose.

The palette is two grounds and one ink. White is the working ground and deep navy is the emphasis ground, spent deliberately rather than alternated on a beat: it marks the sections that carry proof and price. A near-black indigo does the pointing: a button fill, an active tab, the one figure in a section that matters. That ink is so dark it reads as authority rather than as color, which is exactly the register an agency selling checkable results should sit in. Where competitors reach for a bright accent to feel energetic, this system reaches for restraint and lets the numbers carry the volume.

Against all that geometry sits one material: a photographic studio texture, held at 28% and inverted on white, grounding the page heroes and the pricing band. It is the only softness in the system, and it works because everything around it is ruled and squared. Real client screenshots, real logos, real headshots do the rest. Nothing here is illustrated, stylized, or stood in for.

**Key Characteristics:**
- Hairline frame on every section: side rails plus a top rule, tone-aware so the lines read on navy and on white
- Absolute flatness at rest; depth is tonal fill and 1px borders, never elevation
- Two grounds, one ink (`#02013a`): white (`#ffffff`) is the default, navy (`#0a1020`) is reserved emphasis, not a rhythm
- SF Pro Display set tight (`-0.02em`) at Medium for headings; Saans Mono, uppercase, for labels only
- Restrained radii: 6px on controls, 8px on surfaces, full-round reserved for pills
- Numbers are typographic events, set in the display face at headline scale
- Motion is slow and mechanical: 35–70s logo marquees (130s where a row carries text to read), 0.5s gradient pans, 0.3s arrow nudges, and one 0.5s morph for everything that swaps

## Colors

Two full grounds and a single ink, plus faint tints for polish. The system carries no secondary or tertiary accent by design; where another palette would introduce a second hue, this one changes ground instead.

### Primary
- **Midnight Ink** (`#02013a`): The single accent. Button fills, active filter tabs, hover state on nav links and icon chips, and at most one key figure per section. So dark it functions as authoritative black-with-intent rather than as a color, which is why it can carry white text at full contrast and still never shout.
- **Midnight Ink Raised** (`#14134f`): The far end of the button hover pan only. Never a standalone fill.
- **Ink Wash** (`rgba(2,1,58,0.06)`) and **Ink Hairline** (`rgba(2,1,58,0.18)`): The polish layer. A near-invisible wash behind accent pills and a faint accent-tinted rule. These are the only permitted accent tints; there is no accent tonal scale.

### Neutral
- **Deep Navy** (`#0a1020`): The dark ground. Also serves as `light-text` on white sections, so the two grounds are literally the same two values inverted. That reciprocity is why the alternation feels engineered rather than decorative.
- **Navy Surface** (`#111a2e`) and **Navy Surface Raised** (`#1a2540`): Elevated and nested fills on dark. `surface-2` is the hover state for secondary buttons and slider arrows on navy.
- **Night** (`#04070f`, `--color-night`): the ground of the homepage hero only, matched to the top of its night sky so the picture has no edge. Not a third section ground.
- **Rail White** (`rgba(255,255,255,0.09)`): The hairline on dark. Every rail, rule, and grid gap on a navy section.
- **Near White** (`#f6f8fc`): Body ink on dark.
- **Cool Grey-Blue** (`#97a3bc`): Muted copy on dark. Section intros, stat captions, metadata.
- **Paper White** (`#ffffff`) and **Paper Grey** (`#f4f6fa`): The light ground and its elevated fill. `light-surface` is the hover for light secondary buttons and the fill behind nav mega-menu panels.
- **Paper Rule** (`#e6e9f1`) and **Slate Muted** (`#59637a`): The hairline and the muted copy on white.

### Feedback
- **Signal Green** (`#35c88c`) / **Signal Green Ink** (`#187e55`): Results-up marks. The base value is for fills and graphics only.
- **Signal Red** (`#e5484d`) / **Signal Red Ink** (`#c2262b`), **Signal Amber** (`#f5a623`) / **Signal Amber Ink** (`#9f630a`): Same split.

### Named Rules

**The One Ink Rule.** There is exactly one accent and it has no scale. Midnight Ink appears on the CTA, the active state, and one figure per section. If a design needs a second color to separate two things, it changes ground (navy to white) or changes weight, never hue.

**The -ink Split Rule.** Every feedback color ships as a pair: the base value clears 3:1 and is for fills and meaningful graphics; the `-ink` value is the only one permitted on text over a light fill. Using `#35c88c` for a word on white is a bug, not a style choice.

The `-ink` values clear 4.5:1 against **both** light grounds, white and `light-surface`. Measured (white / `#f4f6fa`): green 5.05 / 4.67, red 5.82 / 5.38, amber 4.93 / 4.55. That second ground is the part worth checking, because a value can pass on white and fail on the tinted surface: green (`#1e9e6a`) and amber (`#a2650a`) both did until they were darkened. Re-measure against both after any change.

**The Spent Ground Rule.** Navy is emphasis, not alternation. It is reserved for the sections that carry proof and price, and a long white run between them is the intended state rather than a defect: the emphasis only works because it is rare. A ground change is a decision about what the section is doing, never a decision about visual variety. Do not "restore alternation" by flipping sections to navy on a cadence.

**The Reciprocal Ground Rule.** `#0a1020` is the dark background and the light foreground; `#ffffff` is the light background. The two grounds are one relationship inverted, so a component written for one tone maps to the other by swapping token families (`bg`/`text`/`border` ↔ `light-bg`/`light-text`/`light-border`), never by inventing new values.

## Typography

**Display Font:** SF Pro Display (self-hosted, weights 400/500/700, fallback `ui-sans-serif, system-ui, sans-serif`)
**Body Font:** Inter Display (self-hosted, the optical-size cut of Inter, fallback `ui-sans-serif, system-ui, sans-serif`)
**Label/Mono Font:** Saans Mono (self-hosted, weights 400/500, fallback `ui-monospace, monospace`)

**Character:** SF Pro Display set at Medium with `-0.02em` tracking gives headings a blocky, tightly-packed silhouette that reads as engineered rather than expressive. Inter Display keeps body copy neutral and highly legible beneath it. Saans Mono appears only in small uppercase captions, where it acts as the drafting annotation on the drawing: it labels, it never speaks.

### Hierarchy
- **Display** (500, `clamp(2.75rem, 6vw, 5.5rem)`, 1.05): Hero headline only. One per page.
- **Headline** (500, `clamp(2.25rem, 4.5vw, 3.75rem)`, 1.08): Page-level H1 on interior pages, and the value in every `StatBlock`, which is why a metric reads with the same weight as a page title.
- **Statement** (500, `clamp(2rem, 3.5vw, 3rem)`, 1.1, `text-statement`): Page H1 on the five pages whose heading runs long or sits over a lead paragraph: `/services`, `/about`, `/case-studies`, `/blog`, `/free-website-audit`. 48px desktop, 32px phone (the audit page's drops to Title size on phones, where it needs three lines). Every other page H1 stays Headline.
- **Title** (600, `clamp(1.75rem, 3vw, 2.5rem)`, 1.12): Section headings via `SectionHeader`. Set with `text-balance`.
- **Subtitle** (500, `1.5rem`, 1.2): Card and sub-section headings; also the mobile drawer's nav items.
- **Body Large** (400, `1.125rem`, 1.6): Section intros and lead paragraphs. Rendered in the muted token, never full-strength ink.
- **Body** (400, `1rem`, 1.6): Everything else, including all button and tab labels.
- **Label** (400, `0.8125rem`, `0.04em`, uppercase, mono): Eyebrows, stat captions, pill text, nav column headers. Measure caps at `68ch` (`--measure`).

### Named Rules

**The Annotation Rule.** Saans Mono is uppercase, small, and letterspaced, and it only ever labels something else. It never sets a heading, a paragraph, a button, or a tab. A control is something you click, so it takes the body face; a caption is something you read off a drawing, so it takes mono.

**The Earned Eyebrow Rule.** `Eyebrow` returns `null` when empty, and that is the default state. A label goes above a heading only when it genuinely orients the reader. "Our Services" above a services section is the exact failure this rule exists to prevent.

**The Full Lines Rule** (owner, 28 Dec 2026). Left-aligned body text fills its column: each line runs as far as the next word allows. `text-balance` is for headings and centred text only, and body text takes neither it nor `text-pretty`, because Safari ends lines early with both and a phone shows a third of the column empty. To keep a paragraph from ending on a lone word, join the last words with a no-break space (`keepLast()` in `components/sections/free-audit/keepLast.ts`): two words at least, 13 characters at least. Not in narrow table cells, where the joined words can be wider than the cell. The shared page components all do this (30 Dec 2026); blog paragraphs get it in `PostBody.tsx`.

**The Thumb Rule** (30 Dec 2026). A small text link (inline arrow link, breadcrumb, footer legal link) carries the `tap` utility from `globals.css`: the target reaches past the text and the layout doesn't move. No text under 12px on real content; calendar labels and the tiny mock interfaces are the exceptions.

**The Numbers-Are-Headings Rule.** A metric is set in the display face at headline scale with `leading-none`, and its caption sits directly beneath in mono. Numbers are the loudest typography on the page after the hero, because the proof is the pitch.

## Layout

Content lives in a centered `.frame` column: `max-width: 1440px`, horizontal padding of `clamp(20px, 4vw, 64px)`, and a 1px border on both inline edges. Section dividers are a top rule on the same frame (`.frame-divide`), so the vertical rails and horizontal rules form one continuous drawing down the page. The rule color is set by the section's tone (`--rule`: `rgba(255,255,255,.1)` on dark, `rgba(10,16,32,.1)` on light) so lines read correctly against both grounds without being restated per component.

Vertical rhythm is `--section-py: clamp(56px, 10vw, 160px)`, overridden per-section through `frameClassName` (e.g. `!py-14 md:!py-24`) where a band should sit tighter. Mobile padding is always smaller than desktop; a section that uses one value at both ends is a bug. `/free-website-audit` sets one value for all its sections in `components/sections/free-audit/rhythm.ts`: 40px on phones, 80px from 768px, with 24px under a section heading on phones.

Two bleed utilities cancel the frame's padding so a block can reach the rails. `.frame-bleed` applies at every viewport and is for continuous strips only: horizontal rules, logo marquees, image tracks, CTA banners. `.frame-bleed-md` bleeds from 768px up and keeps the site gutter on phones, and it is the correct choice for anything card-, tab-, or grid-shaped. Content inside a bled block re-applies the gutter with `px-[clamp(20px,4vw,64px)]`.

Grids are hairline grids: `grid gap-px` over a rule-colored background with solid-filled cells, so the 1px gaps become the rules. Spacing follows a 4px base (`4, 8, 12, 16, 24, 32, 48, 64, 96, 128`). Breakpoints are Tailwind defaults; `md` (768px) is the significant one, where `frame-bleed-md` engages. The nav swaps from drawer to inline at `lg` (1024px): its row doesn't fit a tablet. Section headers cap at `max-w-3xl` with `mb-12`; heading-to-paragraph spacing stays tight at `mt-3`/`mt-4`.

### Named Rules

**The No Double Hairline Rule.** A band sitting on a section boundary draws only its top rule. The element below it owns the separator: the next section's `.frame-divide`, or a grid's `border-t`. `border-y` on a boundary band produces two 1px lines with a hair of ground between them, and it is always wrong.

**The Rails Are Always On Rule.** The side rails are not a section treatment; they are the page's spine. A full-bleed background may extend past them, but content does not, and no section opts out of the frame.

## Elevation & Depth

This system is flat. There is no shadow scale and no elevation ramp. The only `box-shadow` written by hand is the one under the two main buttons (`--shadow-btn-ink`, `--shadow-btn-white`; see the Zero Lift Rule), though Tailwind `ring-*` also compiles to `box-shadow` and the system uses it as a hairline, not as lift: `ring-1 ring-white/60` gives the featured pricing card a defined edge against the dark section behind it, and `ring-2 ring-light-bg` separates the overlapping hero avatars. A ring at rest, in a rule colour, at hairline width is a border drawn where `border` cannot reach. It is not elevation, and nothing else in the system may use it. Depth is otherwise expressed two ways and only two: a change of tonal fill (`bg` → `surface` → `surface-2` on dark, `light-bg` → `light-surface` on light) and a 1px hairline border. A card is distinguished from its ground by its rule and its fill, never by lift.

The single escape hatch is overlay: content that genuinely floats above the page (the video lightbox, the testimonial modal, the mobile drawer, the scrolled nav) may use a scrim and a backdrop blur, which is a different mechanism from elevation. Those use `bg-black/70 backdrop-blur-xl` for full-screen scrims, `bg-bg/55 backdrop-blur-md` for glass pills over media (`bg-bg/70` when the bar carries small captions, as `StatMedia` does, so they hold 4.5:1 over a light screenshot), and `bg-light-bg/70 backdrop-blur-xl` for the nav once scrolled. Nothing else in the system is permitted to blur or float.

### Named Rules

**The Zero Lift Rule.** No card, panel or section casts a shadow at rest or on hover. If a design feels like it needs elevation, it needs a hairline or a surface tint instead. The only things allowed above the page plane are true overlays, and they announce themselves with a scrim, not a shadow.

Approved exception (owner, 30 Dec 2026): **the main buttons**, `.btn-animated` and `.btn-white`, have a thin light line along the top edge (a darker one along the foot of the white one) and one soft shadow under them, so they look like something you can press. Pressing one drops the shadow. The second button of a pair, `.btn-line` or the outline on dark, stays flat, so the two never compete. Buttons only: a prototype that puts shadows on its cards loses them here.

**The Glass Is For Media Rule.** `backdrop-blur` exists to keep text legible over a photograph or over scrolling content. (One approved exception: the case studies grid, whose glass sits on contour lines; see Case Studies Page.) It is never a surface treatment on a card, a section, or a panel over flat color.

Approved exception (audit brief, 28 Dec 2026): on the free audit pages the showcase cards' panels, the audit checklist and step 2's privacy note are blurred white panels (`bg-light-bg/70` to `/85` with `backdrop-blur-xl`, the scrolled nav's values), because they sit over the mountain photo. Keep them; they are the rule applied to a photo, not a surface treatment.

Approved exception (owner, 28 Dec 2026): in the homepage hero the label above the headline and the four case-study cards are dark glass over the night mountains. One recipe for both (`glass` in `Hero.tsx`): Night at 45% under a faint Cool Grey-Blue fill, `backdrop-blur-xl`, a white hairline brighter along the top. That recipe stays in that section. On `/services/website-and-seo` the second price card and the terms are a similar dark glass over ice (`AscentPricing.tsx`), so only the main card is white.

Approved exception (owner, 28 Dec 2026): over a mountain photo, the homepage's white panels are `glassRim` (day photos) or `glassRimNight` (dark photos), both in `ShowcaseCard.tsx`: white at 85%, `backdrop-blur-xl`, and a soft 3px rim of half-clear white in place of the hairline. "Night" also lifts the dark behind it, because white over near-black turns grey. Used by the video testimonials, "Everything you'd expect in a website", the audit report, the project screen in "Why Zenith Digital" and the three results in "Seven years of cross-industry projects". Also the cards on `/services/website-and-seo`. Only over a photo. On glacier ice, darker than any of them, the panels go to 90% white and lift the dark further.

## Motion

One clock for everything that swaps: 500ms on `ease-morph` (`cubic-bezier(0.22, 1, 0.36, 1)`), kept in `lib/morph.ts` as `MORPH`. The owner asked for the audit section's change to be used site-wide (28 Dec 2026).

### Named Rules

**The Morph Rule.** When a tab, a filter or an accordion row changes, the page below doesn't jump. The marker slides from the old tab to the new one, the old content fades into the new in the same place, and the box around it keeps its size or glides to the next. Cards that hold the content stay put; only what's inside them changes. With reduced motion it switches at once.

Use these pieces, never a new version:
- **`TabMarker`** (`components/ui/Morph.tsx`): the sliding fill, or a 2px `line` under underline tabs. The row needs `relative isolate`, the open tab `data-tab-on`. The marker is the fill: open tabs wear `TAB_ON` and closed ones `TAB_OFF` (`lib/morph.ts`), never a fill of their own, or the old one lingers and the hover colour covers the new one. Check it with a real mouse, because the pointer is still on the tab.
- **`MorphStack`** (same file): every panel shares one cell as tall as the tallest, so nothing moves. The first choice.
- **`MorphIcon`** (same file): an icon square that stays while its symbol changes. Inside the stack it would blink.
- **`MorphPanels`** (same file): for panels too different in height to share a cell. The height glides.
- **`MorphList`** (`components/ui/MorphList.tsx`): one row open at a time, with an accent bar that slides to it and rows of equal height.
- **`useClimb`** (`lib/useClimb.ts`): for anything that steps forward by itself (the Zenith Sprint, the climb on `/services/website-and-seo`). It climbs once while on screen, holds under the pointer, never starts with reduced motion, and stops for good once someone uses it.

`words()` (`components/ui/words.tsx`) and `keepLast()` keep a line's last two words together, and `words()` also stops "6-month" breaking at its hyphen. Use them on short text that would otherwise leave one word alone.

A long filtered grid (case studies, blog, resources) only fades: gliding thousands of pixels is worse than a cut. Lists that turn by themselves stop for good after a click.

## Shapes

Restrained and squared. Controls take a 6px radius (`--radius-btn`): buttons, filter tabs, slider arrows, icon chips, inputs, and the inline media frames inside nav panels. Surfaces take 8px (`--radius-card`): cards, form containers, comparison tables. Full-round is reserved for pills: badges, industry tags, service tags, and the glass caption bars over media, where the shape itself signals "this is a label, not a control."

Borders are 1px and a rule token by default, and there are no double borders anywhere in the system. One deliberate departure: glass panels and the website fields wear a soft 3px rim (see Showcase Card and Inputs). A 2px border marks state; it is never a style choice. Media inside cards is squared at the top by the card's own `overflow-hidden` and separated from the caption by a full-width `border-b`, so an image never floats inside padding.

Icons are inline Lucide SVG paths kept in a local `Record<string, ReactNode>` map per component; no icon packages are installed. Icon chips are `h-11 w-11` (or `h-8 w-8` in dense nav rows) 6px-radius bordered squares on a surface fill. Inline text arrows are always the body-face `&rarr;` glyph carrying `.btn-arrow` or `.arrow-glyph`. Never a `>` chevron, and never set in the display face, which renders the arrow as a thin chevron and breaks the family.

### Named Rules

**The Squares-Not-Circles Rule.** Interactive controls are rounded rectangles at 6px. Slider arrows in particular are bordered 40px squares with a solid section-background fill, so sliding content cannot show through them. Circular buttons read as consumer-app furniture and do not belong on this drawing. One exception, and only this one: the before/after comparison handle is a `rounded-full` 44px thumb, because it is a draggable affordance on a track rather than a button, and every platform draws that control round.

## Components

### Buttons
- **The pieces** (owner, 30 Dec 2026): `components/ui/Button.tsx` where you can. Elsewhere, one class for the shape and one for the look, both in `globals.css`. Shape: `.btn` (48px high, 16px text) or `.btn .btn-lg` (58px high, 18px text; for a hero and at most one button in a section). Both have a 6px radius (`--radius-btn`), the body face at Medium and a 9px gap to the arrow.
- **Primary on light:** `.btn-animated`, a single-hue linear gradient from Midnight Ink to Midnight Ink Raised at 220% background-size, resting at `0% 50%` and panning to `100% 50%` over 0.5s on hover. White text (`accent-ink`). This pan is the one gradient-like effect the system permits. It has the button shadow (see the Zero Lift Rule).
- **Secondary:** flat. `.btn-line` on light: white, a 1px `--color-btn-line` rule, ink text, `light-surface` on hover. On dark: transparent with a 1px `white/30` rule and white text, `white/10` on hover. Always pass the section's tone.
- **Arrow behavior:** Every button carries a two-glyph arrow (`components/ui/ArrowSwap.tsx`) inside an `overflow-hidden` span. On hover the resting arrow translates out to `170%` while a second slides in from `-170%`, both over 0.3s ease-out. `active:scale-[.99]` on press.
- **Responsive:** `w-full` on phones so CTA pairs stack as a column with centered labels, `sm:w-auto` above.
- **Primary on navy or a night photo:** `.btn-white`, white with ink text, because the accent fill is nearly invisible against `#0a1020`. `Button` picks it by itself with `tone="dark"`.

### Pills
- **Style:** Fully rounded, `px-3 py-1`, mono label, uppercase, `0.04em` tracking.
- **Default:** transparent with a 1px rule and muted text, tone-aware.
- **Accent:** `accent-subtle` wash with Midnight Ink text. The only place the wash token appears.

### Filter Tabs
- **Style:** 6px radius (deliberately a control, not a pill), 1px border, `px-4 py-2`, body face at Medium, `shrink-0 whitespace-nowrap` so an overflowing row scrolls rather than compressing.
- **Active:** Midnight Ink border and fill with white text; the fill slides between tabs (the Morph Rule). **Inactive:** rule border, section text, `light-surface` on hover.
- **Accessibility:** carries `aria-pressed`. Shared by the case-study grid and the blog index so the two filter bars are one control. Both sit in a glass bar without outlines of their own.

### Cards
- **Corner:** 8px. **Background:** `light-bg`. **Border:** 1px `light-border`. **Shadow:** none, ever.
- **Media:** `aspect-[16/10]`, `overflow-hidden`, `border-b` to the body, `object-cover`. On group hover the image scales to `1.02` over 500ms, the only transform in the card.
- **Padding:** `p-6` on phones, `p-8` from `sm`.

### Inputs
- **Style:** Full width, 6px radius, 1px `light-border`, white fill, `px-4 py-3`, muted placeholder. The free audit's fields, there and on the homepage, and every field on `/book-a-call` take a soft 3px edge instead (`softRim` in `ShowcaseCard.tsx`; owner, 28 Dec 2026: 1px was too thin), and the demo window on that page a 4px glass one.
- **Focus:** border shifts to `light-muted`, or darkens on a soft edge; the global `:focus-visible` rule additionally draws a 2px Midnight Ink outline at 2px offset. **Label:** body face at Medium, `mb-1.5` above the field.
- **Error:** message in Signal Red Ink beneath the field with `role="alert"`, plus `aria-invalid` and `aria-describedby` on the input. The error names the problem and the recovery ("That doesn't look like a web address. Try yourwebsite.com"), never just "invalid".
- **Spam:** the three server-action forms (`contact`, `audit`, `partner`) carry an offscreen honeypot field and a per-IP rate limit. The inline single-field prompts that only route to a full form, like the homepage audit bar, do not: they submit nothing, so there is nothing to protect. The booking card has the same honeypot, limit and spam check, but whoever trips them gets Cal.com's own calendar, never a made-up "You're booked".

### Navigation
- **Logo:** the raven on the mountain (`components/ui/ZenithMark.tsx`, 22px high, about the height of the letters) beside "zenith digital" (owner, 29 Dec 2026). The name is the display face, `body-lg`, Medium, lowercase, tight tracking. It takes the text colour, so it turns with the bar. Use this drawing, never a picture of it.
- **Style:** Sticky, `h-16`, 1px bottom rule, light tone, except over a night hero (`#night-hero`: the homepage and `/book-a-call`), where it's dark until you scroll past. Solid `light-bg` at rest; once scrolled it becomes `light-bg/70` with `backdrop-blur-xl` over a 300ms color transition. Solid again while the mobile drawer is open, so the bar never shows page content through the blur.
- **Links:** body face at Medium in `light-text`; hover goes to Midnight Ink. Mega-menu rows pair a 6px icon chip with a title and a `0.8125rem` muted description; the chip's border and the title both go to Midnight Ink on row hover.
- **Mobile:** a three-bar button below `md` opens a full-height drawer. Items are display-face `text-h3` rows separated by rules; CTAs stack full-width at the bottom.

### Divided List
- **Style:** A vertical stack where every `<li>` takes a `border-t`, including the first, so the group reads as ruled rows with a line above the stack. Tone-aware. This is the recurring row pattern across services, pricing features, and FAQ lists, and it is preferred over card grids for anything list-shaped.

### Slider Arrows
- **Style:** 40px bordered squares at 6px radius with a solid section-background fill, `gap-2` between them.
- **Behavior:** Steps one card width plus the track gap. Arrows stay static; only the slides move. Tracks are `flex snap-x snap-mandatory overflow-x-auto` with the scrollbar hidden, slides `shrink-0 snap-start`. Sliders loop rather than dead-ending.
- **Accessibility:** `aria-label` of "Previous/Next {label}" plus `aria-controls` pointing at the track id.

### Verified Check
- **Style:** A scalloped 18px badge in `currentColor`, sitting beside every testimonial name on the site. Defaults to dark-section ink; a passed color class overrides it. This is the system's one piece of iconographic branding and it appears in exactly one context.

### Mountain
- **Style:** `/textures/zenith-texture.jpg`, full-bleed behind the frame (the rails run over it), `object-cover`, masked to fade to white at its top and bottom.
- **Where:** the backdrop of all three free audit pages (`/free-website-audit`, `/details`, `/thank-you`; approved exception, audit brief, 28 Dec 2026), and the closing call to action of every page (owner, 28 Dec 2026; see Calls to Action).
- **It moves** in the audit page's hero, behind step 2's form and in every closing call to action, where cloud drifts over it (`components/ui/PeakVideo.tsx`, which takes the file, and also serves the homepage hero and pricing below). The still is the first frame and loads first; the video loads after the page, is downloaded once however many places show it, plays only while on screen, and never with reduced motion or data saver. At the top of the thank-you page it's still.
- **The made-up website in that hero** (`components/sections/free-audit/demo`) has its own serif and blue. They belong to the example and aren't brand values. The same site is in the homepage's audit section, and nowhere else. Its score is the owner's call (28 Dec 2026): made-up numbers for a made-up site. Never show a score for a visitor's own site.
- **Mountain photos on `/free-website-audit`** (owner, 28 Dec 2026): the four showcase cards (`/free-audit/cards/`), the photo half of "What does a free website audit cover?" (`north-summit.webp`), the CTA banner (`range-dusk.webp`) and the "Audit performed by" panel (`snow-ridges.webp`). All seven were generated with Higgsfield on 28 Dec 2026: slate blue, steel grey and white by day, navy at dusk, no people, buildings or sun. They show no real place, so never caption them as one. Four are used again elsewhere: three card photos in "Why Zenith Digital", `range-dusk` in banners, `north-summit` behind the blog's audit report.
- **Homepage photos** (`public/home/`, owner, 28 Dec 2026), AI-generated too: two peaks at night (hero), rock at night (testimonials), ridge by day ("Everything you'd expect"), ice at night (pricing), peak at night (banners), layers at night (industries), a snowy ridge by day with a sheet of drawn mist (the Zenith Sprint), three climbers under a summit by day (pricing, 29 Dec 2026; the only picture with people, seen from behind). None shows a real climb, place or person, so never caption one as real. A changed picture needs a new file name: the site keeps resized copies for 31 days.
- **The thank-you page** (`AuditThanksView.tsx`, owner, 28 Dec 2026), top to bottom: a glass letter on the mountain ("Thanks. We've got {site}.", the due date, a short note, then Pavle as a small photo with name, verified tick and role: `AuditPerson`, the same as in "Audit performed by"; no big portrait, no signature), the one question on its own glass panel under it, websites we've made in a slow slider with a pause button (`components/ui/ProjectReel.tsx`, shared with `/partner-showcase` and `/izrada-sajtova`), "What happens next" as three `glassRimNight` cards with icons over the cloud sea at night (`/free-audit/cloud-sea.webp`), then the closing call to action. To see it without sending the form, run the site locally and open `/free-website-audit/thank-you?preview`; it doesn't exist on the live site.
- **Share images** (owner's artwork, 28 Dec 2026, 1200 by 630): one for every page (`app/opengraph-image.jpg` and an identical `app/twitter-image.jpg`), one for the three audit pages and one for `/book-a-call` (`public/share/`). `lib/shareImage.ts` holds the paths and alt text. When a picture changes, change `VERSION` there too, or social apps keep the old one.

- **Search Ascent pictures** (`public/search-ascent/`, owner, 30 Dec 2026), AI-generated too, used on `/services/website-and-seo` only: three climbers at a summit under an empty pale sky (`hero-peak`, and the same picture with mist drifting over it as `hero-peak.mp4`, a 12-second loop), the summit at dusk (`climb-summit`), mountain chains by day, dusk and night (`ranges-*`) and the two under the monthly work and the first six months (`ridge-ranges`, `route-ranges`). `sites/` and `site-*.webp` are real clients' real websites.
- **Booking photos** (`public/book-a-call/`, 29 Dec 2026), AI-generated too: two peaks at night (hero, video and a taller still for phones) and snow at night ("Rather write?").

### Booking Card
`/book-a-call` (owner, 29 Dec 2026), in `components/sections/booking/`. Our own calendar on Cal.com's times (`lib/calcom.ts`). One white card with the soft white rim, in the night hero.
- **Three steps in one card:** pick a time, your details, "You're booked." Picking a time is the step, so nothing confirms it. The first two steps are the same height on a laptop, so the card holds still.
- **The fold:** all four weeks are on the first screen from 1280x720. The space around the heading grows with the screen's height; never pack it tighter than that to fit more in (owner: "too squished").
- **Days:** an open day is a filled square, a closed one is only a number, the chosen one is Midnight Ink (`TabMarker`). Today and the first of a month carry a small word over the number. Never colour alone.
- **Times:** three across, 44px tall, under Early morning, Morning, Afternoon and Evening. A part with nothing in it isn't shown.
- **On phones, one thing per screen** (owner, 29 Dec 2026): Date, Time, Details, and "Book the call" ends the last one (`BookingSteps.tsx`). Tapping a day or a time goes on by itself. A row along the top of the card says where you are, its rule filling as on `/project-request`; a finished step carries a tick and leads back to it, "Change" sits beside what was picked, and the phone's own back button goes back one step. Each new step scrolls to the top of the screen. No day is marked until one is picked. From 768px the day and the time are side by side as before.
- **Also on phones** the card has 20px sides, open days are the lighter grey with more space between weeks, and the time zone is a line of text with a globe, right above the times it applies to.
- **A refresh starts again** (owner, 29 Dec 2026): the browser keeps nothing about a booking. The invite is in their inbox.
- **Details:** three fields and one button: name, email, and one box for "Your website, or what you need", which works for people without a site. The owner cut it down to this; don't add questions.
- **When something goes wrong** the card says so in a grey band and keeps what they typed. If Cal.com's API is down, its own calendar takes the card's place. Never show "You're booked" unless Cal.com said so, and never send a booking twice.
- **Never written down:** days, hours, call length and "later on Tuesdays". They come from Cal.com.
- **The rest of the page:** two half-width glass buttons under the card, five stars with "Reviews on Google" and no score, "What we cover" as six boxes that also speak to people without a website, nine clients on the mountain (`VideoTestimonials` with `slider`: three at a time, one swiped row on phones), the questions, then the contact form on night snow. The announcement bar and "Get a quote" are off here (`data-no-announcement`, `Nav.tsx`), since both lead to this page.

### Homepage Hero
- **Style:** `components/sections/Hero.tsx` (owner, 28 Dec 2026). A night sky with a mountain either side and everything centred in the gap: glass label, headline, subhead, two buttons, proof line (the Wix badges, then faces and count; swapped 29 Dec 2026), logo strip, then the 2x2 case-study cards. It replaces the studio texture on this page's hero.
- **The fold:** the first two cards must start on the first screen from 1280x720 up. The space above and below the text follows the screen's height to keep that true, and each card leads with the client and the result, because that's the part that shows.
- **Backdrop:** the owner's two-mountain video (`hero-two-peaks.mp4`) over its still. Phones get a taller still of their own and no video. AI-generated, so never caption it as a real place. It fades into Night at the top, and a scrim sinks the slopes from the proof line down so the logos and card text always read. No text over a summit. The buttons are a white fill and a white outline; Midnight Ink disappears here.
- **Logos on dark:** `LogoMarquee tone="dark"` turns the same files white. Don't add a second set of logo files. Every file is cropped to its artwork, and each logo has its own height in `content/home.ts` so the six weigh the same by eye. A replaced logo needs a new file name.

### Homepage on Phones
Owner, 28 and 29 Dec 2026: room to breathe and one spacing for everything, but not long.
- **One rhythm**, on the homepage, `/free-website-audit` and `/book-a-call`: 64px above and below a section, 16px from heading to intro, 32px from there to the content, 16px between cards, 20px inside a card. Section headings are 24px, card titles 18px, card text 14px.
- **Hero:** the glass label holds only the service name, so the headline is the widest and largest thing on the screen (two lines from 360px up). The subhead drops its middle sentence and is three lines.
- **Logo strips** (`LogoMarquee`): a tenth smaller than desktop, 36px apart. Heights are pixel numbers in `content/home.ts`, set inline; as classes they once failed to load and one logo towered over the rest.
- **Rows that swipe** (`swipe-row` in `globals.css`): the hero's case studies and the video testimonials are one row each, edge to edge of the screen, a card at 82% of the width with the next one showing. Stacked, they took a screen a card. Use it where each card stands alone; not for things people compare or read in order.
- **"What we do"** (`WhatWeDo`): the first four cards one under the other, the last three (migration, custom features, white-label) as a swiped row. In "Landing pages for ads" the ad stands over the page, and the three icons sit in the page's bottom corner.
- **Client figures** are three ruled lines, figure left and what it counts right. Three narrow columns broke every label.
- **Banner** (`CtaBanner`): at least 540px tall, heading 28px.
- **FAQ questions** (`FaqAccordion`, every page): 17px, 20px from 640px up.

### Homepage: What We Do
`components/sections/WhatWeDo.tsx`, right under the hero (owner's design, 30 Dec 2026; it replaced the services grid). Its copy is `whatWeDo` in `content/home.ts`.
- **Seven cards, each one a link**, in the two offer pages' own card (`Card` in `EverythingItTakes.tsx`, with an `href`), so a change to that card shows on all three pages. From 1280px they stand 7+5, 5+7 and 4+4+4 of twelve columns; below that one under the other, with the scene in the middle of its card. Then one slim row for people who keep their website.
- **A card that is a link:** the link is the title's, stretched over the whole card, so there is one link with a short name and nothing nested in it. A 36px arrow square in the corner fills on hover, and the photo comes a little closer. The focus ring goes round the card.
- **What moves:** each scene plays once when it's reached and rests on the finished picture. Client websites in "Website design" drift on without stopping, 12 seconds a picture (owner: slower than the other sliders' 7), hold still under the pointer and on keyboard focus, and have no pause button (owner). "Website in a week" plays again when a mouse comes back (`replay`). With reduced motion nothing moves.
- **"Website in a week" is one picture and one line:** BW Kitchens' homepage (owner, 30 Dec 2026: "not techtonnik") goes from an outline, to its words with the photos taken out, to finished, while a line fills from Monday to Sunday. It's a picture of our work: never write here how long that website took. The window keeps to 1.8:1 and the pictures end at 16:9, just under the hero, so no words are cut at its foot. The version with a phone, address, a changing sentence and seven day bars was "too cluttered" (owner).
- **The pictures in the website slider have the week card's border** (owner: "fatter borders"): 3px and card corners. On a pale mountain it's navy at 35%, which comes out the same grey as white at 50% does on a dark one.
- **The charts** in "Website and monthly SEO" are shapes, without numbers: Google in Midnight Ink, ChatGPT in Slate Muted, the first months in Ink Hairline. No second hue (the One Ink Rule).
- **Never here:** prices, guarantees, "Recommended" (the pricing section has them), "Example" labels, "live" dots, a figure beside a client, or the name of the client in the migration card.

### Homepage Sections on Rock, Ridge and Ice
All owner, 28 Dec 2026.
- **"Hear it from the business owners who hired us":** darkened rock (`opacity-70`) with white glass over each video.
- **"Real examples of how our websites helped businesses drive growth":** the panel beside each screenshot is the same rock, cut four ways so no two look alike, with Night rising from the foot behind the text.
- **"Why Zenith Digital":** three underline tabs (Before we start, While we build, After launch). Left, a mountain with one glass project screen on it; right, two cards. Three photos crossfade; the screen and cards stay and their contents change. The screen is an illustration under "Your project", not a client's.
- **"Seven years of cross-industry projects, put to work on yours":** one section for the clients and what they get. Sixteen clients (logo over one line on the work) in two rows on plain white, split by hairlines: the top row drifts left, the bottom one right, slowly enough to read, and a row holds still under the pointer. Between them, rail to rail, dark glacier ice with the heading and three results on glass: ads, AI answers, brand. The ice never runs behind the rows. With reduced motion the rows stand still and scroll by hand.
- **"Industries we work with":** after the owner's reference. The heading on white, then mountain layers at night to the section's end. In front, one industry picture in a white glass frame, in focus; the ones before and after it at nine tenths, faded, cut by the section's edges. Name, one line and three ticks at the picture's bottom left, over Night rising behind them; at the sides only the name shows. It goes round without an end, turns by itself while on screen, follows a finger, and stops for good once someone picks a card. A line shows the place, two white arrows sit beside it. The ticks repeat what that industry's own page promises.
- **"The Zenith Sprint"** (`Process.tsx`; also on `/services`, `/partner-showcase` and `/izrada-sajtova`): the process as a climb. The heading on white, then a snowy ridge from rail to rail to the section's end, with a camp for each of the five steps and mist over everything ahead. The arrows in the glass card, a camp's name or a swipe move the step: the mist goes back as far as that camp, the dotted path turns solid, and at Launch the whole mountain is clear and the flag goes up. The peak shows faintly through the mist from the start, so the goal is always in sight. It climbs once by itself while on screen, 4.5s a step, then stays at the summit; it holds under the pointer, never starts with reduced motion, and stops for good once someone uses it. From 1280px the card stands in the sky beside the ridge; below that it stands above it, and on phones the picture is wider than the screen and follows the climb. The path and camps are traced off this picture: a new one needs new numbers in the component.
- **"A free SEO, AI Search, performance and conversion audit of your website":** on a mountain, the audit page's made-up website in a glass window with a scorecard under it (`AuditScene`), centred. It goes through the four checks in the heading: the corner marks close on a part of the site, the score, count and three findings show what's wrong, then the part is fixed and they change with it. 4.6s a problem, 3.8s a fix. It plays only on screen, holds under the pointer, has a pause, and waits to be started with reduced motion. It is the only thing in the section that moves by itself: the rows on the left wait for a click. The blog's audit panel keeps the still report (`AuditReport`).
- **Pricing** (`Packages.tsx`; owner, 29 Dec 2026; the same section on the homepage, `/pricing`, the service pages and the industry pages, with that page's heading and one line under it. Names, prices and lists are only in `content/packages.ts`): on ice kept near black (`opacity-20`). Two halves on top, The Search Ascent and The Zenith, sharing their rows so names, prices, buttons and lists start level. Under them, 70/30, Website in a week and the offer for agencies, both on quiet dark glass.
  - **One lead: The Search Ascent** (it replaced The Zenith the same day). It comes first, and it alone is bright, moves, and has the "Recommended" badge and a filled button. Its top is three climbers under a summit by day (`/home/search-ascent-loop`, `PeakVideo` over its own first frame, phones too), ink text on the open sky; below it the list sits on plain white. The sky above the video is `ascent-sky`, the colours of the video's top edge.
  - **The climbers are never behind words.** The scene stands on the row's foot at the card's right edge. In a wide card they walk to the right of the price; in a narrow one (phones, and two cards side by side on tablets) the row grows and the scene comes under the button. A new video needs these positions checked again.
  - **The Zenith is second:** its night peak, still and at `opacity-50`, no badge, an outline button. If anything competes with the lead, quiet it further: three cards with three looks were turned down ("nothing stands out").
  - **A package with a page of its own** (`page` in `content/packages.ts`) shows "See how it works" first and "Book a call" under it, always stacked: side by side, the second one covers a climber.
  - On phones only the lead's list is open; the other two fold behind "What's included".
  - **Prices follow the visitor** (owner, 30 Dec 2026): pounds in the UK, dollars in the US, euros everywhere else, on every page. The pounds and dollars are set by hand in `content/currencies.ts`, round and good-looking, never worked out from a live rate. Write every price in euros in the content files, then draw it through `keepLast`, `words` or `money()` and it changes by itself. Client results (€140k), suppliers' prices, `/terms`, `/llm-info`, the Serbian page and client proposals never change. No switch on the page; the cost calculator's own one changes the whole site. `?currency=GBP` on any address shows it as a UK visitor sees it.
  - **Priced on their own:** migrations and landing pages show `PriceBlock` (`components/sections/pricing/`) instead: one price in a hairline card, in the order of a package card (price, terms, button), with what it covers beside it. Dark on the service pages, light on the migration guides, where the band above is dark. Never the packages and a price block on the same page.
  - The Serbian page keeps three cards of its own (`Pricing.tsx`), because its prices are its own.
- **"Everything you'd expect in a website":** the ridge sits only behind the tabs and cards, inside the section's borders. The heading stays on white.

The second set of textures (cloud sea, flank, frost, glacier, ridges, snow, spindrift): three or four across the whole page at most, never on two sections in a row. The homepage only uses glacier so far; the audit's thank-you page uses the cloud sea.

### Website and SEO Page
`/services/website-and-seo` (owner's design, 30 Dec 2026), the page of The Search Ascent, in `components/sections/search-ascent/`. Its copy is in `content/search-ascent.ts`; every price, count and sum comes from `content/packages.ts`.
- **The rhythm:** day at the top, night for the problem and the price, dusk at the end. Only the hero and the last section run the full width of the screen. Every other background stops at the side lines, with white or Light Surface outside them.
- **A texture behind a piece of interface, a mountain where the mountain is the picture.** Snow and ice close-ups stand behind the hero's window, the price and the message form. Never the same one on two sections in a row.
- **Hero** (`AscentHero`, `HeroTabs`, `HeroScenes`): the page's `<h1>`, "Website and SEO Package", in a small label as on the homepage (owner, 30 Dec 2026), with the big line under it as a `<p>`; the offer on white that melts into a pale sky, one peak with three climbers under it, then a window with four tabs: a new website, ads that convert more, found on Google, named by ChatGPT. One snow texture stays put behind all four while the scenes change. A line under the open tab fills over 7.5 seconds, then the next one opens. The pointer holds it, there's a pause button, and picking a tab stops it for good. In the ads scene your ad gets the click, the page behind it says the same words, and three enquiries come in: never a number, and ads themselves are extra (the terms under the price say so). The Google scene starts on a search engine's own home page with the search being typed; the ChatGPT one is built like the audit page's panels. Everyone else in a list is "Competitor 1", "2" or "3", never a made-up name. The model is the free audit page's hero (owner, 30 Dec 2026): pure white at the top, one smooth gradient, one centred mountain low in the frame, and nothing but sky behind the text. The picture hangs from the window (`.stand` and `.hang`), so the climbers always stand between the text and the window: check that again with a new picture. The usual logo strip closes the hero.
- **"Your buyers are searching right now"** (`BuyersSearching`): the same Google and ChatGPT panels as the hero's, ending with "Your website" on page 4 and not mentioned. Both places build them from `SearchPieces.tsx`, so change them there. Google shows its mark, a search button, "All, Maps, Images, News" and results with real-sounding titles. Grey bars in place of titles looked like a page still loading (owner).
- **"Most websites stop at launch. Yours keeps growing."** (`KeepsGrowing`; owner, 30 Dec 2026: three cards, not a graphic): why the problem happens, between the problem and what we do about it. The audit page's picture cards in threes, each a texture with one glass window on it and the words underneath: most sites stop at launch, buyers keep searching, yours grows every month. It counts pages we publish, never visitors or positions. Don't name other kinds of agencies there: the €390 plan works on websites we didn't build.
- **"Is this for you?"** (`Fit`; owner, 30 Dec 2026): centred, on dark snow, right before the rolling line and the price. Two glass windows of the same height. The good fit is the bright one: solid white rows with an icon each, ticked off one by one as you reach it. The other is dark glass with dashed rows, and says where to go instead, or why, on a second line. The other pages keep the shared `FitTable`.
- **Bright and dark glass:** on this page the bright window is what you get, and dark glass with dashed rows is what's missing or not for you (`Fit`, `KeepsGrowing`, the price). One bright window per section.
- **The call is part of the offer:** what people see on it stands in the ink strip at the very top (`announcement.pages` in `content/home.ts`, in place of the January spots on this page only; under the hero's button it looked bad, owner) and again above the calendar, so we check their searches before every call. The main button in the site's header leads to this page's booking section (`nav.ctaOn`), never to "Get a quote": the price is on the page.
- **"Everything it takes"**: seven cards of three sizes, each showing its part of the work once when it's reached. The websites are real. The rest is a made-up business: never a real score, result or position there.
- **The first six months** (`SixMonths`): six tabs with one progress line, one mountain from side line to side line, and one glass card with the step you're on. The card's last row counts the pages and articles published so far, with one mark for each that fills up. Nothing stands on the picture itself: a big number on the sky was turned down (owner). One card at a time: the version with every step on screen was turned down as crowded. The count never counts a result, and says "From month 2" while it is zero. Without motion it stands at the top. The camps are traced off the picture, so a new one needs new numbers.
- **Clients:** the homepage's video cards, then sixteen written testimonials in two slow rows. Those cards are solid white with a soft white border, dark text and the verified tick. Behind all of it is ice at night at 70%, a texture and not mountains (owner).
- **The price** (`AscentPricing`): on cracked ice, close to black, with clients' faces, "100+ websites launched" and Google's stars above it. One white card, The Search Ascent; €390 a month for people who keep their website, and the terms, stand on dark glass. Keep the cards short (owner: "simplify"): three points for the website, three for every month, one line at the foot. The sums and the full list were taken out, and the six-month total never stands beside a price, here or on `/pricing` (owner, 30 Dec 2026): the monthly price and "6-month minimum" say it. The total is only in the answers about cost; the list is in "Everything it takes" and on `/pricing`. The €390 plan is on this page only, never a fourth package card on the homepage or `/pricing`.
- **Everything included** (`Included`; owner, 30 Dec 2026), right under the price on white: twelve cards in the site's slider (`SnapSlider`, three cards per click), what comes at the start first, then what comes every month. As two labelled rows of tiles it ran to a full screen, so the owner asked for a slider and no labels; a card that happens every month says so in its line. A card is near-black with one soft light from above, a fine grain, a white line icon at the top and its title and one line at the foot (`included.module.css`). The light stays clear of the words. The row runs to the side line, so the next card always shows. The price cards stay short because the full list is here.
- **The guarantee** (`PageOneGuarantee`; owner, 30 Dec 2026), last before the questions: one inset card on snow at dusk, built like the audit page's "Audit performed by Zenith Digital" (owner: a texture, not mountains). Words and button left, one window right. The steps were taken out because the line and the FAQ already say them. The Search Ascent only: 10 searches agreed in the first month, and if fewer than 3 are on Google's first page after month 6, the client pays nothing until they are. Its window shows the miss, with €590 struck out and €0 beside it, because that's what the guarantee is for. What counts as a result always stands right under the heading. The short line, "No results by month 6? We work for free.", is in the hero beside "100+ websites launched" and under the main card's button, and both lead here. The numbers are `pageOneGuarantee` in `content/packages.ts`; the terms in `content/legal.ts` must say the same. It's a promise about who pays, never a promise of a position.
- **Booking** (`Summit`): the calendar of `/book-a-call` in half its width (same `useBookingFlow`, first open time already picked) beside the same contact form on snow kept close to black, in one frame above the summit. Every button on the page leads here, and "Ask about this plan" also picks that plan in the form. The calendar's weekday names and "Today" stay under 14px, as on the booking page: exception, seven columns have to fit a phone.
- **Phones:** a bar with the price and the button along the bottom, from the end of the hero to the booking section.
- **Shared pieces it brought:** `GoogleStars` (five stars and a link, never a score; also in the booking hero) and `Launched` (three faces and the count).

### Website in a Week Page
`/services/website-in-a-week` (owner, 30 Dec 2026: "same formula" as the Website and SEO page), in `components/sections/website-in-a-week/`, with its copy in `content/website-in-a-week.ts`. It uses that page's own sections with other content (`data` props on `Fit`, `Clients`, `AscentPricing`, `Included`, `Questions`, `Summit`, `Goodbye`, `PriceBar`, and `GuaranteeCard`), so a change to one of them changes both pages. Check both.
- **The argument:** small websites get stuck waiting for the client's words, so we write them from one short form, build one website at a time, and refund all of it if we're late. Everything on the page serves that. No figure about how slow other agencies are.
- **Its own pictures:** one climber beside a planted flag on a small summit (`week-summit`, still and 12-second loop: the flag waves, mist drifts), and a smooth hill at first light behind the calendar (`week-route`). `--head` in `WeekHero` keeps the flag just under the text.
- **Hero window** (`WeekScenes`): one made-up website from the form to its first enquiry. On phones the notes stand under the page, never on its words.
- **The problem** (`LookedUp`): two glass windows over the night ranges, in `BuyersSearching`'s own parts: a Google listing with no website, and an old website. Both end with a competitor getting the call.
- **The elephant in the room** (`WhyItDrags`; owner, 30 Dec 2026: "you have a business to run, marketing seems like a big deal"): why the website never gets done, from the owner's side, never a complaint about other agencies. Three little scenes, each a different thing (owner: "make them a bit more unique"). A phone rolls from January to December while each new notification pushes "Sort out the website" further down (`phone.module.css`). Questions fall and crash into a pile, and "Where do I even start?" lands on top (`pile.module.css`, worked out once by `scripts/bake-pile.mjs`, so no physics runs in the browser). Then a calm list, crossed off, ending on "Live in 7 days". Captions stand at the top of the cards, out of the pile's way.
- **What they get** (`WeekEverything`): seven picture cards in `EverythingItTakes`'s own parts. The three websites are real clients', the rest is the made-up bookkeeper. The page counts, rounds and price come from `content/packages.ts`.
- **Websites** (`WeekWebsites`; owner, 30 Dec 2026), between what they get and the day-by-day section: two rows of client websites drifting opposite ways (`ProjectReel`), with a pause button. None of them was this package, so never say they took a week. The next heading, "How we build yours in a week, day by day", follows on from it (owner: not "Monday to Monday").
- **Four sections only this page has** (owner, 30 Dec 2026: "more unique and not the same template"). Keep them off The Search Ascent's page. Copy comes in as a `data` prop, because they run in the browser.
  - **Why get a website?** (`WhyWebsite`; owner: ads, AI and the rest), after the problem. Four things people already do, two by two: a small picture and where it leads, so everything but the picture changes with the switch. The four numbers don't change, so they stand in one row under the mountain, lined up with the cards (owner, 30 Dec 2026: "too static for when the tab changes"); on phones they're a list with the number on the left. From 1024px one switch close above the cards turns it to night, where they lead nowhere, and back to daylight. It starts at night the first time it's seen and the sun comes up by itself. Below 1024px there's no switch: every card shows both ends, and phones swipe through them (owner, 30 Dec 2026: "cleaner with less clutter"). `ranges-after-dark.webp` is `ranges-day.webp` darkened, so the ridges line up: change both or neither. The four numbers are real and link to their source. Never write that ads "convert more" with a website: we have no source for it.
  - **The week** (`WeekRebuild`; owner: "an actual zenith made website reconstructed in real time", in three phases, in its own square as tall as the section). Techtonnik's real homepage, rebuilt from its own pixels: outlines, words on paper, its colours, its graphics, a phone, live. The square runs from the section's top edge to its foot and out to the side line, with the client's own wallpaper behind the window. Use a website that did take a week, and claim nothing else about it. Beside it is the site's own list (`MorphList`) with only the part being built open, one badge per part for its days, dark on the open one, and "Your part" in a grey box with its own label (owner: "section the days", then "looks easily missed"). A square per day was tried and was clutter. Nothing else goes in that column but the heading and the button. A new website needs a new `plain` picture (the page with its graphics taken out) and new boxes. A mountain route, a calendar, a try-it-yourself form and a made-up garden designer came before it and were turned down.
  - **Is 5 pages enough?** (`FivePages`): the five pages for four kinds of business, on the contour lines. Each is a white card with the page's name and one short line, two lines long on a computer, nothing drawn in it (owner, 30 Dec 2026: "simpler, less cluttered, just cards with short text"). Below 1024px they're the rows of one card, so all five are seen without swiping.
  - **The table** (`WaysToGetOne`; owner, 30 Dec 2026, tidied up the same day), right after the five pages: this package beside a website builder and a freelancer. The price is the big line, then four short rows. Ours is one flat block of navy from top to bottom, with no photo behind the words and no icons; the others are plain text on white. On phones, tabs pick which one stands beside ours, and each cell has its own small label. Stay fair to both, and no figure without a source.
- **The refund** (owner, 30 Dec 2026: "reduce the late refund appearance"): said in the hero's headline, under the price card's button, in its own section and in one question. Nowhere else: not in the strip at the top, the price's terms, the promise box or beside the calendar.
- **Order:** light and dark sections take turns. Never put `Clients`, `Fit` and the price next to each other: three dark ones in a row.
- **Results** are real projects that were quick, and the line under them says they were priced on their own. Replace them with real Website in a week projects as soon as there are some.
- **The guarantee's numbers** are `weekGuarantee` in `content/packages.ts`. `content/legal.ts` and `content/llms.txt` are typed by hand and must say the same.

### Links to the Two Packages
Owner, 30 Dec 2026. "Website in a week" and "The Search Ascent" become links by themselves wherever an answer or a short summary names them (`withOffers` in `components/ui/offers.tsx`: `Faq`, `FaqMaster`, `ShortAnswer`, `PriceBlock`, a case study's `offer` line). Write the name in plain text and don't add a link by hand.
- **Who sells what:** `/services/wix-studio-website-design` is The Zenith's page (€2,350). `/services/seo-aeo-ppc` is for people who keep their website (€390 a month). Migration keeps pages, addresses and rankings; Website in a week starts fresh. "In a week" belongs to Website in a week, so landing pages lead with their price.

### Case Studies Page
Owner, 29 Dec 2026.
- **The full grid** (`CaseStudyGrid` with `backdrop`): topographic contour lines (`/home/contour-dark-lines.svg`) on Light Border, from rail to rail, never the full screen. The drawing is one screen tall and holds still while the cards travel over it, so there is no seam however long the list is. A mountain photo was tried here first; the owner chose the lines because they're simpler.
- **Its cards** are white glass, `glassRimLines` in `ShowcaseCard.tsx`: white at 65%, a 3px blur and the soft 3px rim. The blur is that light on purpose, so the lines still show through. Text is ink or `glassMuted`. The filters sit in one bar of the same glass, two rows from 768px and a swiped row on phones, with one link beside them: "Browse by industry", or that industry's own page once a filter is on.
- **Elsewhere the grid stays plain white** (`/partner-showcase`, industry pages, the booking confirmation).
- **"How we compare to AI websites, freelancers, and agencies"** (`ComparisonTable`): one row per option with its yearly cost, time to launch and what you get. Ours is first, on clear glass over mountain layers at night (rail to rail, 60%); the others stand straight on the photo, a little faint, split by hairlines. A filled tick for ours, a circled cross for the rest. Below 1024px each option stacks. Keep faint text at 4.5:1 or better.

### Blog
Owner, 2 Jan 2027: "glassmorphed, cleaner", then the background in the hero only, "not the whole page".
- **One hero for all of it** (`BlogHero`): the title in the sky over the pale mountain (`route-ranges.webp`), and one glass bar at its foot. On `/blog` the bar holds the filters, on a post the author, date, read time and sharing. The mountain starts where the words end, so the peak is never behind text.
- **Everything after the hero is plain white.** No lines, photo or texture behind a list or an article, so no glass there either.
- **Cards** (`PostTile`, also on `/compare`): white, the soft 3px edge (`softRim`), the picture set inside, the title, then one line with category, date and read time. No tags on the picture and no cut-off excerpt; only the lead post prints its excerpt. The picture is `thumb.webp`, which has no title on it, because the card prints the title.
- **Articles:** one column, 45rem wide at 18px, its left edge under the title's. Text, lists, tables, pictures and asks all end on the same line. The excerpt opens it, a step larger.
- **Chapters:** a card with the soft edge that follows the reader from 1024px; the fill slides to the chapter being read. One closed row on smaller screens.
- **Tables:** one pale tray with white rows set into it and plain column names. They scroll inside their own box on phones.
- **Audit panel:** once per post. It lays itself out by its own width.
- **Sources:** plain links under hairlines, no boxes or icons.

### Square Case Study Pictures
The case study cards (`CaseStudies.tsx`) take a 1440px square picture with the browser window at about 77% of its width, from `public/portfolio-blocky`. A card can carry one more sentence (`detail`), never a testimonial (owner). A 4:3 `card.webp` gets its sides cut off there and the window touches the edges. Make one with `npm run square-card -- screenshot.png wallpaper.jpg public/portfolio-blocky/client.webp` (`scripts/square-card.mjs`). Never let an AI tool redraw the website itself: it changes the words. Only the wallpaper may be generated.

### Calls to Action
Three pieces, chosen by where the ask sits (owner, 28 Dec 2026). Copy lives in each page's content file, shared parts in `content/cta.ts`.
- **`ClosingCta`** ends a page: heading, one line, one or two buttons and the ticks, centred over the mountain with drifting cloud.
- **`CtaBanner`** sits between two sections: a mountain edge to edge of the frame, Wix badges at the top, the text at the foot and a white button beside it. Night `peak` by default; a page with two banners gives one of them the dusk `range`. The `camp` scene keeps its text in the left half, because the tent is on the right; on phones the picture is on top and the text under it.
- **`CtaBand variant="banner"`** is the small one inside a guide or article.
- **The ticks** (`CtaChecks`) follow the button: a call promises one set, the audit another. A page whose offer differs lists its own, as the SEO page does because ads are quoted. Never tick a promise that isn't true of that page.
- **Contrast:** the scrim is stronger on phones, and up to `xl` on the dusk picture, because the text crosses the lit ridge there.
- **Left out:** `/partnerships`, which ends in its application form, and the private client pages.

### Showcase Card
- **Style:** `components/sections/free-audit/ShowcaseCard.tsx`, after the owner's reference (28 Dec 2026). A mountain photo at 8px radius with frosted white panels centred on it, both ways; then a Subtitle heading and one muted line under the photo, straight on the page. No card around it, no border, no shadow.
- **Glass:** white at 70%, `backdrop-blur-xl`, a white hairline. Text on it is ink, or ink at 75% for the quieter side; `light-muted` is too pale. One row in a panel may be solid white: the thing to look at.
- **Audit checklist:** the same glass, larger (29rem), on the photo half of the split section after the cards. The heading sits above both halves, and the photo is exactly as tall as the list beside it. Two real checks for each of the five subjects in the list beside it, under that list's icons (`icons.tsx`), ticked off in turn once in view. It lists what we go through. Never show it as a result for the visitor's own site.
- **Photo:** cropped with the summit high, so it shows above the panel. 3:2, 6:5 on phones, square from 768 to 1023px. The card is a `type-card`, so its text is 14px and its title 18px on phones.
- **Motion:** each panel acts out its card once when it scrolls into view, then rests on the finished picture; the mouse plays it again (`panels.module.css`, `usePanelPlay.ts`). One thing moves at a time in a panel. The typed question is the one approved letter-by-letter text, because it stands for someone typing. With reduced motion or no JavaScript the finished picture is simply there.
- **Rule:** the panels never show a finding, score or answer about the visitor's own site. The AI question and answer are about "Example & Co", the made-up firm in the hero.
- **Where:** "What we'll be looking for" on `/free-website-audit`, two by two.

### Studio Texture
- **Style:** `/textures/studio-texture.jpg` at `opacity-[0.28]`, `invert` on light sections, `object-cover`, `aria-hidden`, `pointer-events-none`, confined to the frame column via `frame-bleed`.
- **Where:** page heroes (not the homepage's or the blog's), the `/pricing` band and behind some screenshots. Never in a call to action. On light sections it carries a left-to-right `color-mix` gradient scrim (92% → 55% → 20% ground) so headline copy stays legible against the busy side.
- **Rule:** content over the texture is never transparent. Cards sitting on a textured band take a solid fill.

## Do's and Don'ts

### Do:
- **Do** wrap every section in `Section` with a tone, and put content in the `.frame` column. Override rhythm through `frameClassName`, never by abandoning the frame.
- **Do** express depth with a surface tint and a 1px hairline. `bg` → `surface` → `surface-2` on dark; `light-bg` → `light-surface` on light.
- **Do** build grids as `grid gap-px` over a rule-colored background with solid-filled cells, so the gaps become the rules.
- **Do** use `.frame-bleed` for continuous strips (rules, marquees, image tracks, CTA banners) and `.frame-bleed-md` for anything card-, tab-, or grid-shaped, so phones keep the gutter.
- **Do** pass `tone` down to every component that renders on both grounds. A component with hardcoded light colors will break the moment it lands on navy.
- **Do** reference tokens through Tailwind utilities (`bg-bg`, `text-text-muted`, `border-light-border`) or `var(--token)`. In Tailwind v4 arbitrary values, use parens (`px-(--gutter)`), never brackets, which silently emit nothing.
- **Do** set metrics in the display face at headline scale with a mono caption beneath.
- **Do** use a white-filled button on navy sections, where the Midnight Ink fill is invisible.
- **Do** ship the `-ink` variant of any feedback color the moment it becomes text on a light fill.
- **Do** inline icons as Lucide SVG paths in a local map per component.

### Don't:
- **Don't** add a `box-shadow`. Not on cards, not on hover, not "subtle." The two main button classes have the only one. Overlays get a scrim and a blur; everything else stays flat.
- **Don't** use decorative gradients: no multi-stop or purple/blue "AI" gradients, no gradient text, no mesh gradients, no glowing orbs, no aurora or starfield grounds, no glassmorphism as a surface treatment (glass over a mountain photo is the approved exception). The single-hue button pan and the texture's ground scrim are the only exceptions.
- **Don't** put `border-y` on a band that sits at a section boundary. Top rule only; the element below owns the separator.
- **Don't** default to three equal cards in a row. Vary composition, use the divided-list row pattern where the content is list-shaped, and prefer editorial asymmetry over centered-everything.
- **Don't** use a "live" ticker: no blinking dot in the announcement bar, and no "● Live" tag on a website window (owner, 30 Dec 2026). A plain "Live" as a status in a list of pages is fine.
- **Don't** put an "Example" label on an illustration, anywhere on the site (owner, 30 Dec 2026: "it's clear it's an illustration"). It stays in the description for screen readers. In return, the content has to make it clear: a made-up business only ("Your Business", "Competitor 1", "Example & Co"), and never a made-up figure beside a real client's name.
- **Don't** ship stock-AI visuals: no floating 3D shapes, isometric illustrations, neon grids, generic stock hero photography, or emoji as icons. Real client screenshots, real logos, real team photos only.
- **Don't** put an eyebrow above a section by reflex. `Eyebrow` renders nothing when empty and that is the intended default.
- **Don't** set mono anywhere except small uppercase labels and captions. Buttons, tabs, headings, and paragraphs take the body or display face.
- **Don't** use a `>` chevron for an inline arrow, and don't set an arrow in the display face. Always the body-face `&rarr;` with `.btn-arrow` or `.arrow-glyph`.
- **Don't** make interactive controls circular. 6px squares, including slider arrows.
- **Don't** introduce a second accent hue or an accent tonal scale. Change ground or change weight instead.
- **Don't** let a section use the same vertical padding on phone and desktop.
