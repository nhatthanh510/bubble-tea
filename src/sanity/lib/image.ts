import { createImageUrlBuilder, type SanityImageSource } from "@sanity/image-url";
import { dataset, projectId } from "../env";

/* Two v2 changes worth knowing, since every older tutorial gets both wrong:
   the default export is gone (createImageUrlBuilder is a named export), and
   SanityImageSource now comes from the package root — the old
   "@sanity/image-url/lib/types/types" deep path is no longer in the exports
   map and will not resolve. */

const builder = createImageUrlBuilder({ projectId, dataset });

export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}

/** The shape every image projection returns. Mirrors the GROQ in queries.ts. */
export type SanityFigure = {
  alt: string | null;
  hotspot?: { x: number; y: number } | null;
  crop?: { top: number; bottom: number; left: number; right: number } | null;
  asset: {
    _id: string;
    // Optional because not every projection asks for it: the 64 menu
    // thumbnails deliberately skip lqip, which would add ~550 bytes each for
    // 64px squares that need no blur-up.
    metadata?: {
      lqip: string | null;
      dimensions: { width: number; height: number } | null;
    } | null;
  } | null;
};

/** Resolve a figure to the props next/image needs.
    Called on the server: the builder must not cross into a client component,
    or @sanity/image-url and the client config end up in the browser bundle. */
export function resolveFigure(
  figure: SanityFigure | null | undefined,
  { width, height }: { width: number; height: number },
) {
  if (!figure?.asset) return null;
  return {
    src: urlFor(figure as SanityImageSource)
      .width(width)
      .height(height)
      .fit("crop")
      .auto("format")
      .url(),
    width,
    height,
    alt: figure.alt ?? "",
    lqip: figure.asset.metadata?.lqip ?? null,
  };
}

export type ResolvedFigure = NonNullable<ReturnType<typeof resolveFigure>>;
