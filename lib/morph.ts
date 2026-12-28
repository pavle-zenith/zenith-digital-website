/** The clock every tab change runs on (components/ui/Morph.tsx). */
export const MORPH = "duration-500 ease-morph";

/**
 * What the open tab wears over a TabMarker, which sits before it in the row.
 * The marker is the fill. The tab has one of its own only until the marker is
 * there (no JavaScript, first paint): with both, the old tab's fill stays
 * behind, and the new tab's hover colour covers the marker as it slides in.
 */
export const TAB_ON = "bg-accent text-accent-ink transition-[color] duration-200 peer-data-marker/tabs:bg-transparent";

/** Closed tabs. A border comes back only once the marker has slid off it. */
export const TAB_OFF = "[transition:color_150ms,background-color_150ms,border-color_150ms_300ms]";
