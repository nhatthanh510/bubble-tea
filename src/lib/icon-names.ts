/* The single source of truth for which icons content may reference.
   Imported by BOTH the Sanity schema (as options.list, so editors pick from a
   dropdown) and src/components/icon.tsx (as the Record key type, so removing a
   glyph from the map is still a compile error).

   Before Sanity, a bad key could not exist — the content modules were `as const`
   and the lookup was type-checked. Now the value arrives at runtime, so the
   constrained list here is what keeps the two ends in agreement, and the
   component carries a fallback for anything that slips through (a value
   published before an icon was retired from the map). */

export const ICON_NAMES = [
  "armchair",
  "badge-check",
  "globe",
  "heart",
  "leaf",
  "sprout",
  "timer",
  "users",
  "utensils",
] as const;

export type IconName = (typeof ICON_NAMES)[number];

export function isIconName(value: unknown): value is IconName {
  return (
    typeof value === "string" && (ICON_NAMES as readonly string[]).includes(value)
  );
}
