"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Compass,
  House,
  Menu,
  Phone,
  ReceiptText,
  UtensilsCrossed,
  X,
  type LucideIcon,
} from "lucide-react";
import { NavLink } from "@/components/nav-link";
import { AnchorButton } from "@/components/ui/button";
import {
  ExternalLinks,
  type ExternalLinkItem,
} from "@/components/external-links";

/**
 * Slide-in drawer for small screens.
 *
 * Built on a native <dialog> in modal mode, so focus trapping,
 * Escape-to-close, inert background and focus restoration to the trigger all
 * come from the platform rather than hand-rolled listeners. The panel geometry
 * and slide animation live in globals.css under `.nav-drawer`.
 *
 * A client component, so everything it renders is passed down from SiteHeader
 * rather than fetched here.
 */

/* Keyed by route because the schema constrains navLinks to exactly these three
   — same pattern as the external-link icons. Falls back to a generic glyph so
   a fourth route added in the Studio renders instead of crashing. */
const routeIcons: Record<string, LucideIcon> = {
  "/": House,
  "/menu": UtensilsCrossed,
  "/orders": ReceiptText,
};

export function MobileNav({
  siteName,
  navLinks,
  orderCtaLabel,
  phoneDisplay,
  phoneE164,
  uberEatsUrl,
  externalLinks,
}: {
  siteName: string;
  navLinks: readonly { label: string | null; route: string | null }[];
  orderCtaLabel: string;
  phoneDisplay: string;
  phoneE164: string;
  uberEatsUrl: string;
  externalLinks: readonly ExternalLinkItem[];
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  const close = useCallback(() => dialogRef.current?.close(), []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => setOpen(false);
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, []);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => {
          dialogRef.current?.showModal();
          setOpen(true);
        }}
        aria-haspopup="dialog"
        aria-expanded={open}
        className="inline-flex size-11 items-center justify-center rounded-full border border-hairline text-ink transition-colors duration-200 hover:bg-caramel-tint"
      >
        <Menu aria-hidden="true" className="size-5" strokeWidth={1.75} />
        <span className="sr-only">Open menu</span>
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Site menu"
        className="nav-drawer"
        /* The backdrop is part of the dialog's own box, so a click that lands
           on the element itself (not the panel inside it) is a scrim click. */
        onClick={(event) => {
          if (event.target === dialogRef.current) close();
        }}
      >
        <div className="flex h-full flex-col overflow-y-auto overscroll-contain bg-canvas p-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
          <div className="flex items-center justify-between">
            <span className="font-display text-xl font-bold text-ink">
              {siteName}
            </span>
            <button
              type="button"
              onClick={close}
              className="inline-flex size-11 items-center justify-center rounded-full border border-hairline text-ink transition-colors duration-200 hover:bg-caramel-tint"
            >
              <X aria-hidden="true" className="size-5" strokeWidth={1.75} />
              <span className="sr-only">Close menu</span>
            </button>
          </div>

          <nav aria-label="Primary" className="mt-8">
            <ul className="flex flex-col">
              {navLinks.map((link) => {
                const Icon = routeIcons[link.route ?? ""] ?? Compass;
                return (
                  <li key={link.route}>
                    <NavLink
                      href={link.route ?? "/"}
                      variant="rail"
                      onNavigate={close}
                      icon={
                        <Icon className="size-6" strokeWidth={1.75} />
                      }
                      className="w-full py-4 text-xl"
                    >
                      {link.label}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mt-8 flex flex-col gap-3">
            <AnchorButton
              href={uberEatsUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full"
            >
              {orderCtaLabel}
            </AnchorButton>
            <AnchorButton
              href={`tel:${phoneE164}`}
              variant="outline"
              className="w-full"
            >
              <Phone aria-hidden="true" className="size-4" strokeWidth={1.75} />
              {phoneDisplay}
            </AnchorButton>
          </div>

          {/* Uber Eats is excluded: the primary button above is the same
              destination, and the drawer was showing it twice. */}
          <div className="mt-auto pt-10">
            <p className="text-meta font-medium text-cocoa uppercase">Find us</p>
            <ExternalLinks
              links={externalLinks}
              className="mt-3"
              exclude={["ubereats"]}
            />
          </div>
        </div>
      </dialog>
    </div>
  );
}
