import {
  Armchair,
  BadgeCheck,
  Globe,
  Heart,
  Leaf,
  Sparkles,
  Sprout,
  Timer,
  Users,
  Utensils,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "@/lib/icon-names";

/* An explicit map rather than dynamic lookup, so only the icons actually used
   are bundled.

   Typed as Record<IconName, …> against the shared list in
   src/lib/icon-names.ts, which is the same list the Sanity schema builds its
   dropdown from — so removing a glyph here is still a compile error. The name
   itself now arrives from the CMS at runtime, hence the fallback: a value
   published before an icon was retired should render something rather than
   crash the page. */

export const iconMap: Record<IconName, LucideIcon> = {
  armchair: Armchair,
  "badge-check": BadgeCheck,
  globe: Globe,
  heart: Heart,
  leaf: Leaf,
  sprout: Sprout,
  timer: Timer,
  users: Users,
  utensils: Utensils,
};

/** DESIGN.md §4 — 56px Caramel Tint circle, 24px Mocha outline glyph. */
export function IconMedallion({ name }: { name: string | null | undefined }) {
  const Icon = iconMap[name as IconName] ?? Sparkles;
  return (
    <span className="inline-flex size-14 items-center justify-center rounded-full bg-caramel-tint text-mocha">
      <Icon aria-hidden="true" className="size-6" strokeWidth={1.75} />
    </span>
  );
}
