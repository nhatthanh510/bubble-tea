import { SanityImage } from "@/components/sanity-image";
import { formatAddressInline, type Address } from "@/lib/address";
import { resolveFigure, type SanityFigure } from "@/sanity/lib/image";

/**
 * Live Google Map for the shop.
 *
 * Uses the keyless `output=embed` endpoint so there is no API key to manage.
 * To move to the supported Maps Embed API instead, set
 * NEXT_PUBLIC_GOOGLE_MAPS_KEY and the component switches to `/maps/embed/v1`.
 *
 * The generated still sits underneath as a fallback: it is what shows if the
 * iframe is blocked by a tracker blocker or a strict CSP.
 */

function embedSrc(query: string) {
  const key = process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY;
  const q = encodeURIComponent(query);
  return key
    ? `https://www.google.com/maps/embed/v1/place?key=${key}&q=${q}&zoom=16`
    : `https://www.google.com/maps?q=${q}&z=16&output=embed`;
}

export function StoreMap({
  address,
  mapImage,
  className,
}: {
  address: Address;
  mapImage: SanityFigure | null | undefined;
  className?: string;
}) {
  const query = formatAddressInline(address);
  const fallback = resolveFigure(mapImage, { width: 1200, height: 900 });

  return (
    <div className={["relative isolate bg-band", className].filter(Boolean).join(" ")}>
      {fallback ? (
        <SanityImage
          figure={fallback}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="absolute inset-0 size-full object-cover"
        />
      ) : null}
      <iframe
        src={embedSrc(query)}
        title={`Google Map showing ${query}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="absolute inset-0 size-full border-0"
      />
    </div>
  );
}
