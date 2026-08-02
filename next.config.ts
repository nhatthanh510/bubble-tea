import type { NextConfig } from "next";

/**
 * No `images` block: every visual on the site is vector artwork rendered from
 * src/lib/artwork.tsx, so there are no remote hosts to allowlist and no image
 * optimiser in the request path.
 */
const nextConfig: NextConfig = {};

export default nextConfig;
