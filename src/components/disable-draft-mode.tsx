"use client";

import { useVisualEditingEnvironment } from "next-sanity/hooks";

/* "Viewing drafts" badge with a way out.
 *
 * Hidden inside the Presentation tool's iframe, where the Studio already owns
 * the draft/published toggle and a second control would just be confusing.
 * (v13 renamed this hook from useDraftModeEnvironment.)
 *
 * A plain <a>, deliberately — Next prefetches <Link>, and prefetching the
 * disable route would clear draft mode without the editor clicking anything. */

export function DisableDraftMode() {
  // null | 'presentation-iframe' | 'presentation-window' | 'standalone'.
  // Only 'standalone' gets the badge: inside Presentation the Studio owns the
  // draft toggle, and null means still resolving, where rendering would flash.
  const environment = useVisualEditingEnvironment();

  if (environment !== "standalone") return null;

  return (
    <div className="fixed bottom-4 left-4 z-50 flex items-center gap-3 rounded-full border border-hairline bg-card px-4 py-2 text-[0.875rem] shadow-[var(--shadow-bar)]">
      <span className="text-cocoa">Viewing drafts</span>
      <a
        href="/api/draft-mode/disable"
        className="min-h-11 items-center font-medium text-ink underline-offset-4 hover:underline"
      >
        Exit
      </a>
    </div>
  );
}
