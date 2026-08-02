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
  /**
   * "bar" is the header's Caramel underline. "rail" is for the drawer, where
   * a full-width underline collides with the row divider — it marks the active
   * row with a left bar and Caramel text instead.
   */
  variant?: "bar" | "rail";
};

export function NavLink({
  href,
  children,
  className,
  onNavigate,
  variant = "bar",
}: NavLinkProps) {
  const pathname = usePathname();
  const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);

  const active =
    variant === "bar"
      ? isActive
        ? "border-b-2 border-caramel text-ink"
        : "border-b-2 border-transparent text-cocoa hover:text-ink"
      : isActive
        ? "border-l-2 border-caramel pl-4 font-medium text-ink"
        : "border-l-2 border-transparent pl-4 text-cocoa hover:border-hairline hover:text-ink";

  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      onClick={onNavigate}
      className={[
        "inline-flex min-h-11 items-center text-[0.9375rem] font-medium transition-colors duration-200",
        active,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </Link>
  );
}
