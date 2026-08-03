"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/* Client-only because it reads the pathname. */

type NavLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  onNavigate?: () => void;
  /** Rail only: the glyph shown before the label. */
  icon?: ReactNode;
  /**
   * "bar" is the header's Caramel underline. "rail" is for the drawer, where a
   * full-width underline would fight the row rhythm — it marks the active row
   * with a short Caramel bar at the left edge and a heavier label instead.
   */
  variant?: "bar" | "rail";
};

export function NavLink({
  href,
  children,
  className,
  onNavigate,
  icon,
  variant = "bar",
}: NavLinkProps) {
  const pathname = usePathname();
  const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);

  if (variant === "rail") {
    return (
      <Link
        href={href}
        aria-current={isActive ? "page" : undefined}
        onClick={onNavigate}
        className={[
          "relative flex min-h-11 items-center gap-5 pl-5 transition-colors duration-200",
          isActive ? "font-semibold text-ink" : "font-medium text-cocoa hover:text-ink",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {/* Half-height and rounded rather than a full-height border: the rows
            have no dividers, so a full-bleed rule would read as one. */}
        {isActive ? (
          <span
            aria-hidden="true"
            className="absolute top-1/2 left-0 h-7 w-1 -translate-y-1/2 rounded-full bg-caramel"
          />
        ) : null}
        {icon ? (
          <span className="shrink-0 text-ink" aria-hidden="true">
            {icon}
          </span>
        ) : null}
        {children}
      </Link>
    );
  }

  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      onClick={onNavigate}
      className={[
        "inline-flex min-h-11 items-center text-[0.9375rem] font-medium transition-colors duration-200",
        isActive
          ? "border-b-2 border-caramel text-ink"
          : "border-b-2 border-transparent text-cocoa hover:text-ink",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </Link>
  );
}
