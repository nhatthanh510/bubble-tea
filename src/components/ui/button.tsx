import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

/* DESIGN.md §4 — pill, 48px minimum, flat fill, no glow, 1px push on :active.
   Three variants only. */

export type ButtonVariant = "primary" | "outline" | "mocha";

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[0.9375rem] font-medium " +
  "transition-[background-color,color,border-color,transform] duration-200 ease-[var(--ease-spring)] " +
  "active:translate-y-px";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-ink text-canvas hover:bg-cocoa",
  outline:
    "border border-hairline bg-transparent text-ink hover:bg-caramel-tint/60",
  mocha: "bg-mocha text-card hover:bg-cocoa",
};

function classesFor(variant: ButtonVariant, className?: string) {
  return [base, variants[variant], className].filter(Boolean).join(" ");
}

type LinkButtonProps = ComponentProps<typeof Link> & {
  variant?: ButtonVariant;
  children: ReactNode;
};

export function LinkButton({
  variant = "primary",
  className,
  children,
  ...props
}: LinkButtonProps) {
  return (
    <Link {...props} className={classesFor(variant, className)}>
      {children}
    </Link>
  );
}

type AnchorButtonProps = ComponentProps<"a"> & {
  variant?: ButtonVariant;
  children: ReactNode;
};

/** For external destinations and `tel:` / `mailto:` — not client-routed. */
export function AnchorButton({
  variant = "primary",
  className,
  children,
  ...props
}: AnchorButtonProps) {
  return (
    <a {...props} className={classesFor(variant, className)}>
      {children}
    </a>
  );
}

type ButtonProps = ComponentProps<"button"> & {
  variant?: ButtonVariant;
  children: ReactNode;
};

export function Button({
  variant = "primary",
  className,
  type = "button",
  children,
  ...props
}: ButtonProps) {
  return (
    <button {...props} type={type} className={classesFor(variant, className)}>
      {children}
    </button>
  );
}
