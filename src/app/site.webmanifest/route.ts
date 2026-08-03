import { fetchStatic } from "@/sanity/lib/client";
import { SITE_SETTINGS_QUERY } from "@/sanity/lib/queries";
import type { SITE_SETTINGS_QUERY_RESULT } from "../../../sanity.types";

/**
 * Served as a route rather than a static file so the brand strings come from
 * the CMS.
 *
 * Uses fetchStatic rather than sanityFetch: sanityFetch reads draft state, and
 * anything request-time in here would flip this route from static to dynamic.
 */
export const dynamic = "force-static";

export async function GET() {
  const settings = await fetchStatic<SITE_SETTINGS_QUERY_RESULT>(
    SITE_SETTINGS_QUERY,
    ["siteSettings"],
  );

  return Response.json(
    {
      name: `${settings?.name ?? ""} — ${settings?.tagline ?? ""}`,
      short_name: settings?.name ?? "",
      description: settings?.description ?? "",
      start_url: "/",
      display: "standalone",
      background_color: "#fff8f6",
      theme_color: "#fff8f6",
      icons: [
        { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
        { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
        {
          src: "/icon-512.png",
          sizes: "512x512",
          type: "image/png",
          purpose: "maskable",
        },
      ],
    },
    { headers: { "Content-Type": "application/manifest+json" } },
  );
}
