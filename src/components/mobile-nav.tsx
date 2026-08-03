"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { navLinks, contact, site } from "@/content/site";
import { NavLink } from "@/components/nav-link";
import { AnchorButton } from "@/components/ui/button";
import { ExternalLinks } from "@/components/external-links";

/**
 * Slide-in drawer for small screens.
 *
 * Built on a native <dialog> in modal mode, so focus trapping,
 * Escape-to-close, inert background and focus restoration to the trigger all
 * come from the platform rather than hand-rolled listeners. The panel geometry
 * and slide animation live in globals.css under `.nav-drawer`.
 */

export function MobileNav() {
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
              {site.name}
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
              {navLinks.map((link) => (
                <li key={link.href} className="border-b border-hairline">
                  <NavLink
                    href={link.href}
                    variant="rail"
                    onNavigate={close}
                    className="w-full py-4 text-xl"
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-8 flex flex-col gap-3">
            <AnchorButton
              href={contact.uberEatsHref}
              target="_blank"
              rel="noreferrer"
              className="w-full"
            >
              Order on Uber Eats
            </AnchorButton>
            <AnchorButton
              href={contact.phoneHref}
              variant="outline"
              className="w-full"
            >
              <Phone aria-hidden="true" className="size-4" strokeWidth={1.75} />
              {contact.phoneDisplay}
            </AnchorButton>
          </div>

          {/* Uber Eats is excluded: the primary button above is the same
              destination, and the drawer was showing it twice. */}
          <div className="mt-auto pt-10">
            <p className="text-meta font-medium text-cocoa uppercase">Find us</p>
            <ExternalLinks className="mt-3" exclude={["ubereats"]} />
          </div>
        </div>
      </dialog>
    </div>
  );
}
