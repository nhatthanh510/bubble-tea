import { PhoneCall } from "lucide-react";
import { contact } from "@/content/site";
import { AnchorButton } from "@/components/ui/button";

/* The floating pill from the Stitch mockup. No state, so it stays a server
   component — the safe-area inset is pure CSS. The footer carries matching
   bottom padding so this never covers a footer link. */

export function StickyOrderBar() {
  return (
    <aside
      aria-label="Quick order"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-30 pb-[calc(1rem+env(safe-area-inset-bottom))]"
    >
      <div className="container-page flex justify-center">
        <div className="pointer-events-auto flex items-center gap-3 rounded-full border border-hairline bg-card p-2 pl-3 shadow-[var(--shadow-bar)] sm:gap-5 sm:pl-5">
          <span className="hidden size-10 shrink-0 items-center justify-center rounded-full bg-caramel-tint text-mocha sm:inline-flex">
            <PhoneCall aria-hidden="true" className="size-5" strokeWidth={1.75} />
          </span>

          <span className="relative flex min-h-11 flex-col justify-center leading-tight">
            <span className="text-[0.875rem] text-cocoa">Ready for pickup?</span>
            {/* The ::after grows the tap target past 44px without making the
                floating bar taller than the design allows. */}
            <a
              href={contact.phoneHref}
              className="font-mono text-[0.9375rem] font-medium text-ink underline-offset-4 after:absolute after:inset-x-0 after:inset-y-0 after:content-[''] hover:underline"
            >
              Call {contact.phoneDisplay}
            </a>
          </span>

          <AnchorButton
            href={contact.uberEatsHref}
            target="_blank"
            rel="noreferrer"
            className="shrink-0"
          >
            Order Now
          </AnchorButton>
        </div>
      </div>
    </aside>
  );
}
