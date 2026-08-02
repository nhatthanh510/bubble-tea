"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks, contact } from "@/content/site";
import { NavLink } from "@/components/nav-link";
import { AnchorButton } from "@/components/ui/button";

/* A native <dialog> in modal mode: focus trapping, Escape-to-close and
   focus restoration to the trigger all come from the platform. */

export function MobileNav() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  const close = useCallback(() => {
    dialogRef.current?.close();
  }, []);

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
        className="inline-flex size-11 items-center justify-center rounded-full border border-hairline text-ink transition-colors duration-200 hover:bg-caramel-tint/60"
      >
        <Menu aria-hidden="true" className="size-5" strokeWidth={1.75} />
        <span className="sr-only">Open menu</span>
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Site menu"
        className="m-0 h-full max-h-none w-full max-w-none bg-canvas p-0 text-ink backdrop:bg-ink/40"
      >
        <div className="container-page flex h-20 items-center justify-end">
          <button
            type="button"
            onClick={close}
            className="inline-flex size-11 items-center justify-center rounded-full border border-hairline text-ink transition-colors duration-200 hover:bg-caramel-tint/60"
          >
            <X aria-hidden="true" className="size-5" strokeWidth={1.75} />
            <span className="sr-only">Close menu</span>
          </button>
        </div>

        <nav aria-label="Primary" className="container-page pt-6">
          <ul className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <NavLink
                  href={link.href}
                  onNavigate={close}
                  className="w-full border-b-0 border-l-2 py-4 pl-4 text-xl"
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <AnchorButton
            href={contact.uberEatsHref}
            target="_blank"
            rel="noreferrer"
            className="mt-10 w-full"
          >
            Order on Uber Eats
          </AnchorButton>
        </nav>
      </dialog>
    </div>
  );
}
