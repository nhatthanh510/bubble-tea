import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { parseBody } from "next-sanity/webhook";

/* Sanity webhook -> revalidate.
 *
 * Path-based rather than tag-based, deliberately. With cacheComponents off,
 * next-sanity tags each cached query with Sanity syncTags it discovers at
 * fetch time (s1:abc…), which a GROQ webhook has no way to reproduce — a
 * webhook sending `_type` tags would match nothing and silently do nothing.
 * Reproducing them properly means deploying a Sanity Invalidate Sync Tags
 * Function. For a three-page site, revalidating the three paths is both
 * simpler and strictly more reliable.
 *
 * SITE_TAG covers the one surface that does use an explicit tag: the web
 * manifest, which reads through fetchStatic.
 *
 * Configure in Sanity: Manage -> API -> Webhooks
 *   URL:     https://<site>/api/revalidate
 *   Dataset: production
 *   Trigger: create, update, delete
 *   Filter:  _type in ["siteSettings","homePage","menuPage","ordersPage","menuCategory","menuItem"]
 *   Secret:  same value as SANITY_REVALIDATE_SECRET
 */

const PATHS = ["/", "/menu", "/orders"];
const SITE_TAG = "siteSettings";

export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) {
    return new Response("SANITY_REVALIDATE_SECRET is not configured", {
      status: 500,
    });
  }

  try {
    const { isValidSignature, body } = await parseBody<{ _type?: string }>(
      request,
      secret,
      // Wait for the Sanity CDN to catch up: the webhook fires before the
      // published document is readable, so revalidating immediately would
      // re-cache the old value.
      true,
    );

    if (!isValidSignature) {
      return new Response("Invalid signature", { status: 401 });
    }

    for (const path of PATHS) revalidatePath(path);
    // Next 16 deprecated the single-argument form and errors on it in
    // TypeScript. `{ expire: 0 }` is the documented shape for webhooks —
    // 'max' would give stale-while-revalidate, so an editor would publish and
    // still be served the old page on the next load.
    revalidateTag(SITE_TAG, { expire: 0 });

    return NextResponse.json({
      revalidated: true,
      paths: PATHS,
      type: body?._type ?? null,
    });
  } catch (error) {
    return new Response(error instanceof Error ? error.message : "Unknown error", {
      status: 500,
    });
  }
}
