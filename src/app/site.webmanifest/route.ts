import { site } from "@/content/site";

/**
 * Served as a route rather than a static file so the brand strings stay in one
 * place — src/content/site.ts.
 */
/* Nothing here varies per request — prerender it like the other routes. */
export const dynamic = "force-static";

export function GET() {
  return Response.json(
    {
      name: `${site.name} — ${site.tagline}`,
      short_name: site.name,
      description: site.description,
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
