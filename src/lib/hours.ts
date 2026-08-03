/* Formats structured opening hours for display, and for schema.org.
 *
 * This is the inverse of what used to happen. Hours were authored as display
 * strings and structured-data.tsx reverse-parsed them into machine-readable
 * markup, so a typo in the visible text quietly corrupted the markup. Now the
 * structured form is authoritative and the display string is derived. */

const WEEK = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
] as const;

export type Day = (typeof WEEK)[number];

const SHORT: Record<Day, string> = {
  monday: "Mon",
  tuesday: "Tue",
  wednesday: "Wed",
  thursday: "Thu",
  friday: "Fri",
  saturday: "Sat",
  sunday: "Sun",
};

const SCHEMA: Record<Day, string> = {
  monday: "Monday",
  tuesday: "Tuesday",
  wednesday: "Wednesday",
  thursday: "Thursday",
  friday: "Friday",
  saturday: "Saturday",
  sunday: "Sunday",
};

export type HoursRow = {
  days: string[] | null;
  opens: string | null;
  closes: string | null;
};

function sortToWeek(days: string[]): Day[] {
  // Editors can tick the checkboxes in any order; the display should always
  // read in week order.
  return WEEK.filter((day) => days.includes(day));
}

/** ["monday"…"saturday"] -> "Mon – Sat". Contiguous runs collapse; gaps don't.
    En-dash, matching the original copy. */
export function formatDays(days: string[]): string {
  const ordered = sortToWeek(days);
  if (ordered.length === 0) return "";

  const runs: Day[][] = [];
  for (const day of ordered) {
    const last = runs.at(-1);
    const previous = last?.at(-1);
    if (last && previous && WEEK.indexOf(day) === WEEK.indexOf(previous) + 1) {
      last.push(day);
    } else {
      runs.push([day]);
    }
  }

  return runs
    .map((run) =>
      run.length === 1
        ? SHORT[run[0]]
        : `${SHORT[run[0]]} – ${SHORT[run[run.length - 1]]}`,
    )
    .join(", ");
}

/** "17:00" -> "5:00 PM". */
export function formatTime(time: string): string {
  const [hourRaw, minute] = time.split(":");
  const hour = Number(hourRaw);
  const suffix = hour >= 12 ? "PM" : "AM";
  const display = hour % 12 === 0 ? 12 : hour % 12;
  return `${display}:${minute} ${suffix}`;
}

/** One row as the page shows it: { days: "Mon – Sat", hours: "10:00 AM – 5:00 PM" }. */
export function formatHoursRow(row: HoursRow) {
  return {
    days: formatDays(row.days ?? []),
    hours:
      row.opens && row.closes
        ? `${formatTime(row.opens)} – ${formatTime(row.closes)}`
        : "",
  };
}

/** schema.org OpeningHoursSpecification entries. */
export function toOpeningHoursSpecification(rows: HoursRow[]) {
  return rows
    .filter((row) => row.opens && row.closes && row.days?.length)
    .map((row) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: sortToWeek(row.days!).map((day) => SCHEMA[day]),
      opens: row.opens!,
      closes: row.closes!,
    }));
}
