"use client";

import { useEffect, useState } from "react";

/**
 * A footer's copyright line. `{year}` in the text becomes this year (owner,
 * 2 Jan 2027). Most pages are built once and then served as they are, so the year
 * is written at build time and put right in the browser: nobody has to publish
 * the site on 1 January. `builtYear` comes from the server, so both start alike.
 */
export function CopyrightText({ text, builtYear }: { text: string; builtYear: number }) {
  const [year, setYear] = useState(builtYear);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return text.replace("{year}", String(year));
}
