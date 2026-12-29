/**
 * Zenith's logo mark, the raven on the mountain. Traced from the owner's 2026
 * artwork, in the version with the heavier raven, so it holds up at bar size.
 * It takes the text colour, so it's white at night and navy on white.
 */
export function ZenithMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 95.2" className={className} fill="currentColor" fillRule="evenodd" aria-hidden>
      <path d="M100 83.5H52.2L48.3 78.8 46 80.6 47.9 83.5H44.5L41.1 79.3 31.4 88.7 16.2 95.2 25.6 81.9 19.8 84.6 21.4 82.3 41.8 55.3 49.1 51.1 49.3 50.3 48.8 49.3 40.5 46.5 44.2 44 50 43 51.7 41.9H57.1L61.4 45.3 64.5 56.3 60.9 69 50.8 76.9 52.5 79.4H93L64 27.2 59.7 35.2 46.5 8.7 6.9 79.4H18.9L15.9 83.5H0L46.5 0 59.8 26.5 63.9 18.8ZM24.6 88.5 30.2 86.1 41.5 75 44.3 78.4 58.4 67.3 61.7 56.5 59 47 57 45.3 55.8 44.7H52.6L51.3 45.6 49 46.1 51.1 47.3 52.3 49.8 51.8 52.3 55.4 57.4 51.7 68 31.7 78.6ZM29.5 76.4 49.4 66 52.3 58.1 49.7 54.3 43.7 57.4Z" />
    </svg>
  );
}
