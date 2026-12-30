/**
 * The arrow at the end of a button: on hover (of the parent's `group`) the one
 * at rest slides out to the right while a second slides in from the left.
 */
export function ArrowSwap() {
  return (
    <span className="arrow-glyph relative overflow-hidden" aria-hidden>
      <span className="inline-block transition-transform duration-300 ease-out group-hover:translate-x-[170%]">
        &rarr;
      </span>
      <span className="absolute inset-y-0 left-0 inline-block -translate-x-[170%] transition-transform duration-300 ease-out group-hover:translate-x-0">
        &rarr;
      </span>
    </span>
  );
}
