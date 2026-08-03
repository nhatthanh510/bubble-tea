import type { NextConfig } from "next";

/**
 * Images are served from the Sanity CDN through next-sanity's loader, which
 * emits cdn.sanity.io URLs directly and bypasses /_next/image entirely. The
 * block below is a safety net for anything that does reach the built-in
 * optimiser, not the main path.
 */
const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        // Deliberately no `search` key: every urlFor() URL carries a query
        // string, and `search: ""` would reject all of them with a 400.
        pathname: `/images/${process.env.NEXT_PUBLIC_SANITY_PROJECT_ID}/${process.env.NEXT_PUBLIC_SANITY_DATASET}/**`,
      },
    ],
    // Required from Next 16. The default narrowed to [75] only, and any other
    // `quality` value is silently coerced to the nearest allowed one.
    qualities: [75],
    // Sanity asset URLs are content-addressed, so a changed image is a changed
    // URL. There is no cache invalidation mechanism, which is fine here.
    minimumCacheTTL: 2678400, // 31 days
  },
};

export default nextConfig;
