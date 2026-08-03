/* The canonical origin stays in the environment, not the CMS.

   It drives metadataBase, the sitemap, robots.txt and every JSON-LD @id — all
   of which are deploy concerns, not editorial ones, and none of which should
   be breakable from the Studio. sitemap.ts and robots.ts also stay entirely
   off Sanity for the same reason: three fixed URLs and no reason to make two
   metadata routes depend on a network fetch. */

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.bobahouse.com.au";
