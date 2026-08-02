import {
  Armchair,
  BadgeCheck,
  Globe,
  Heart,
  Leaf,
  Sprout,
  Timer,
  Users,
  Utensils,
  type LucideIcon,
} from "lucide-react";

/* An explicit map rather than dynamic lookup, so only the icons actually used
   are bundled and a bad key is a type error rather than a runtime blank. */

export const iconMap = {
  armchair: Armchair,
  "badge-check": BadgeCheck,
  globe: Globe,
  heart: Heart,
  leaf: Leaf,
  sprout: Sprout,
  timer: Timer,
  users: Users,
  utensils: Utensils,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof iconMap;

/** DESIGN.md §4 — 56px Caramel Tint circle, 24px Mocha outline glyph. */
export function IconMedallion({ name }: { name: IconName }) {
  const Icon = iconMap[name];
  return (
    <span className="inline-flex size-14 items-center justify-center rounded-full bg-caramel-tint text-mocha">
      <Icon aria-hidden="true" className="size-6" strokeWidth={1.75} />
    </span>
  );
}
