"use client";

import { useEffect, useState } from "react";

import { softRim } from "@/components/sections/free-audit/ShowcaseCard";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { booking } from "@/content/book-a-call";
import { timeOf, zoneCity, zoneOffset } from "@/lib/booking";
import { cn } from "@/lib/utils";

type Group = { region: string; zones: { zone: string; label: string }[] };

/** Every time zone the browser knows, by region then city, the detected one first. */
function allZones(own: string): Group[] {
  const known = typeof Intl.supportedValuesOf === "function" ? Intl.supportedValuesOf("timeZone") : [];
  const now = Date.now();
  const regions = new Map<string, Group["zones"]>();
  for (const zone of known) {
    const region = zone.includes("/") ? zone.split("/")[0].replace("America", "Americas") : "Other";
    const row = { zone, label: `${zoneCity(zone)} (${zoneOffset(zone, now)})` };
    const rows = regions.get(region);
    if (rows) rows.push(row);
    else regions.set(region, [row]);
  }
  const groups = [...regions]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([region, zones]) => ({ region, zones: zones.sort((a, b) => a.label.localeCompare(b.label)) }));
  return [
    { region: booking.pick.zone, zones: [{ zone: own, label: `${zoneCity(own)} (${zoneOffset(own, now)})` }] },
    ...groups.map((g) => ({ ...g, zones: g.zones.filter((z) => z.zone !== own) })),
  ];
}

/**
 * The visitor's time zone with its clock, as a plain system menu: typing finds
 * a city on a computer, and a phone shows its own picker. The menu itself is
 * see-through over the text, which can then carry the running clock. On phones
 * it is a line of text with a globe, not another box in the card.
 */
export function ZoneSelect({
  zone,
  detected,
  hour12,
  now,
  onChange,
}: {
  zone: string;
  detected: string;
  hour12: boolean;
  now: number;
  onChange: (zone: string) => void;
}) {
  const [groups, setGroups] = useState<Group[]>([]);

  // Four hundred of them: after the calendar is up.
  useEffect(() => {
    const timer = setTimeout(() => setGroups(allZones(detected)), 300);
    return () => clearTimeout(timer);
  }, [detected]);

  return (
    <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-4">
      <label htmlFor="booking-zone" className="shrink-0 text-light-muted max-sm:sr-only">
        {booking.pick.zone}
      </label>
      <div
        className={cn(
          "relative flex min-h-11 min-w-0 flex-1 items-center gap-2 rounded-btn bg-light-bg font-medium max-sm:border-0! sm:min-h-12 sm:pl-3.5 sm:pr-3 transition hover:border-light-text/25",
          "has-[select:focus-visible]:outline-2 has-[select:focus-visible]:outline-offset-2 has-[select:focus-visible]:outline-(--focus-ring)",
          softRim,
        )}
      >
        <FeatureIcon name="globe" className="h-[18px] w-[18px] shrink-0 text-light-muted sm:hidden" />
        <span aria-hidden className="min-w-0 truncate tabular-nums sm:flex-1">
          {booking.pick.zoneNow.replace("{city}", zoneCity(zone)).replace("{time}", timeOf(now, zone, hour12))}
        </span>
        <FeatureIcon name="chevron-down" className="h-4 w-4 shrink-0 text-light-muted" />
        <select
          id="booking-zone"
          value={zone}
          onChange={(e) => onChange(e.target.value)}
          className="absolute inset-0 h-full w-full cursor-pointer text-body opacity-0"
        >
          {groups.length === 0 ? <option value={zone}>{zoneCity(zone)}</option> : null}
          {groups.map((g) => (
            <optgroup key={g.region} label={g.region}>
              {g.zones.map((z) => (
                <option key={z.zone} value={z.zone}>
                  {z.label}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </div>
    </div>
  );
}
