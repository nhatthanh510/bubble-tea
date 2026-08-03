import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId, studioUrl } from "../env";

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
  perspective: "published",
  // Click-to-edit links point at the embedded Studio. A relative path works
  // because the Studio shares this app's origin.
  stega: { studioUrl },
});

/* For surfaces that must stay statically generated and must never touch a
   request-time API — the web manifest, and anything else outside a page.

   @sanity/client only accepts cache options as its *third* argument; a
   route-segment `fetchCache` does not reach into it the way it does for a
   literal fetch() call. */
export function fetchStatic<T>(
  query: string,
  tags: string[],
  params: Record<string, unknown> = {},
) {
  return client.fetch<T>(query, params, {
    cache: "force-cache",
    next: { tags },
    stega: false,
  });
}
