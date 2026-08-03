import { Image } from "next-sanity/image";
import type { ResolvedFigure } from "@/sanity/lib/image";

/* One wrapper for every Sanity-hosted image on the site.
 *
 * next-sanity's <Image> is next/image with a loader that emits cdn.sanity.io
 * URLs directly, so the bytes never pass through /_next/image. Sanity has
 * already resized and re-encoded them; running them through Next's optimiser
 * as well would pay for the same work twice.
 *
 * The loader rescales a src built at full size — w=1440&h=810&fit=crop becomes
 * w=640&h=360&fit=crop for that srcset entry — so the editor's hotspot and
 * crop survive every breakpoint.
 *
 * It takes an already-resolved figure (a plain {src, width, height, alt, lqip}
 * object) rather than a raw Sanity image. resolveFigure() runs on the server;
 * passing the raw object instead would drag @sanity/image-url and the client
 * config into the browser bundle for every client component that renders one.
 *
 * The upstream API is marked @alpha. That is the reason this wrapper exists:
 * if it changes, this file is the only thing to rewrite.
 */

export function SanityImage({
  figure,
  sizes,
  className,
  alt,
  preload = false,
  blur = false,
}: {
  figure: ResolvedFigure;
  sizes: string;
  className?: string;
  /** Override the asset's alt. Pass "" for decorative images whose meaning is
      already carried by adjacent text. */
  alt?: string;
  /** Set on the one LCP image per page. Never on more than one. */
  preload?: boolean;
  /** Worth it on large images; not on 64px thumbnails — each LQIP is ~550
      bytes, so blurring the whole menu would cost ~35KB for squares that
      paint instantly. */
  blur?: boolean;
}) {
  const placeholder = blur && figure.lqip ? "blur" : undefined;

  return (
    <Image
      src={figure.src}
      alt={alt ?? figure.alt}
      width={figure.width}
      height={figure.height}
      sizes={sizes}
      className={className}
      // `priority` is deprecated in Next 16; `preload` is the replacement and
      // must not be combined with `loading` or `fetchPriority`.
      preload={preload}
      placeholder={placeholder}
      blurDataURL={placeholder ? (figure.lqip ?? undefined) : undefined}
    />
  );
}
