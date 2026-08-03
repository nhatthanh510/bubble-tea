import { draftMode } from "next/headers";
import { NextResponse } from "next/server";
import { siteUrl } from "@/lib/site-url";

/* draftMode() is async in Next 16 — synchronous access was removed outright,
   which is why every pre-15 Sanity snippet for this is wrong.

   Reached from a plain <a>, never a <Link>: Next prefetches links, and a
   prefetch of this route would silently drop the editor out of draft mode
   before they clicked anything. */

export async function GET(request: Request) {
  const draft = await draftMode();
  draft.disable();
  return NextResponse.redirect(new URL("/", request.url ?? siteUrl));
}
