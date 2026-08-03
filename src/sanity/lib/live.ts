// v13 moved defineLive out of the package root onto the ./live subpath.
import { defineLive } from "next-sanity/live";
import { client } from "./client";
import { token } from "./token";

/* sanityFetch is the read path for pages.
 *
 * With cacheComponents off (this app's setting), next-sanity issues two
 * Content Lake requests per query — one to discover the query's syncTags, one
 * for the result under those tags. On a prerendered route that cost is paid at
 * build time and the route output is still cached, which is why every page
 * here stays static.
 *
 * <SanityLive /> is deliberately NOT rendered site-wide — see (site)/layout.tsx.
 */

export const { sanityFetch, SanityLive } = defineLive({
  client,
  serverToken: token,
  browserToken: token,
});
