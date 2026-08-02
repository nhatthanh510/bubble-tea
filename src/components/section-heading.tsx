import type { ReactNode } from "react";

/* DESIGN.md §5 / §8 #3 — left-aligned, short Caramel rule beneath.
   Stitch centred these; centring is banned at variance 6. */

type SectionHeadingProps = {
  title: ReactNode;
  subtitle?: string;
  /** Optional trailing action, e.g. the gallery's "View All Photos" link. */
  action?: ReactNode;
  id?: string;
};

export function SectionHeading({
  title,
  subtitle,
  action,
  id,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-[42ch]">
        <h2 id={id} className="text-section font-semibold text-ink">
          {title}
        </h2>
        <div
          aria-hidden="true"
          className="mt-4 h-0.5 w-14 rounded-full bg-caramel"
        />
        {subtitle ? (
          <p className="mt-4 max-w-[65ch] text-cocoa">{subtitle}</p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
