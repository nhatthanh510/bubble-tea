import { defineEnableDraftMode } from "next-sanity/draft-mode";
import { client } from "@/sanity/lib/client";
import { requireToken } from "@/sanity/lib/token";

/* Entry point for the Presentation tool.
 *
 * defineEnableDraftMode validates a @sanity/preview-url-secret rather than a
 * shared secret of our own, then enables draft mode. Once the
 * __prerender_bypass cookie is set, the route is served dynamically with
 * no-store and drafts become visible. */

export const { GET } = defineEnableDraftMode({
  client: client.withConfig({ token: requireToken() }),
});
