/**
 * The one vertical padding for every audit section below the hero: 40px on
 * phones, 80px from md. The shared Faq and Transformation take it too, so no
 * two sections on the page are spaced differently. Under a section's heading
 * it's 24px on phones. In a file of its own on purpose. Exported from a
 * "use client" module, a constant reaches server components as a reference
 * function rather than the string, and the class silently does nothing.
 */
export const AUDIT_SECTION_PY = "!py-10 md:!py-20";

/** The same, for a section whose last band runs to its bottom edge. */
export const AUDIT_SECTION_PT = "!pt-10 md:!pt-20 !pb-0";
