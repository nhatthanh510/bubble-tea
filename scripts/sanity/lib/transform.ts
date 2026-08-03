/* One-shot parsers for the legacy content shapes.

   expandDays/to24h are lifted from src/lib/structured-data.tsx, where they
   existed to reverse-engineer machine-readable hours out of display strings.
   Once the structured form is in Sanity that inversion is over, so these live
   here — used exactly once, by the import — and get deleted from the app. */

const DAY_CODES: Record<string, string> = {
  mon: "monday",
  tue: "tuesday",
  wed: "wednesday",
  thu: "thursday",
  fri: "friday",
  sat: "saturday",
  sun: "sunday",
};

const ORDER = Object.values(DAY_CODES);

/** "Mon – Sat" -> ["monday", ... "saturday"]. Note the en-dash. */
export function expandDays(label: string): string[] {
  const parts = label
    .toLowerCase()
    .split("–")
    .map((s) => s.trim());
  const first = DAY_CODES[parts[0]?.slice(0, 3)];
  if (parts.length === 1) return first ? [first] : [];
  const last = DAY_CODES[parts[1]?.slice(0, 3)];
  if (!first || !last) return [];
  return ORDER.slice(ORDER.indexOf(first), ORDER.indexOf(last) + 1);
}

/** "10:00 AM" -> "10:00", "5:00 PM" -> "17:00". */
export function to24h(label: string): string {
  const m = label.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!m) throw new Error(`Could not parse time: "${label}"`);
  let h = Number(m[1]) % 12;
  if (m[3].toUpperCase() === "PM") h += 12;
  return `${String(h).padStart(2, "0")}:${m[2]}`;
}

/** { days: "Mon – Sat", hours: "10:00 AM – 5:00 PM" } -> schema shape. */
export function toOpeningHoursRow(entry: { days: string; hours: string }) {
  const [opensRaw, closesRaw] = entry.hours.split("–");
  const days = expandDays(entry.days);
  if (days.length === 0) {
    throw new Error(`Could not parse days: "${entry.days}"`);
  }
  return {
    _type: "openingHoursRow",
    _key: days[0],
    days,
    opens: to24h(opensRaw),
    closes: to24h(closesRaw),
  };
}
