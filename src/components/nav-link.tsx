"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/* Active state is a Caramel underline plus aria-current, matching the Stitch
   header. Client-only because it reads the pathname. */

type NavLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  onNavigate?: () => void;
};

export function NavLink({
  href,
  children,
  className,
  onNavigate,
}: NavLinkProps) {
  const pathname = usePathname();
  const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      onClick={onNavigate}
      className={[
        "inline-flex min-h-11 items-center border-b-2 text-[0.9375rem] font-medium transition-colors duration-200",
        isActive
          ? "border-caramel text-ink"
          : "border-transparent text-cocoa hover:text-ink",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </Link>
  );
}
