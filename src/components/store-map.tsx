import Image from "next/image";
import { location } from "@/content/site";
import { media } from "@/lib/media";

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

const QUERY = encodeURIComponent(`${location.street} ${location.cityLine}`);

function embedSrc() {
  const key = process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY;
  return key
    ? `https://www.google.com/maps/embed/v1/place?key=${key}&q=${QUERY}&zoom=16`
    : `https://www.google.com/maps?q=${QUERY}&z=16&output=embed`;
}

export function StoreMap({ className }: { className?: string }) {
  return (
    <div className={["relative isolate bg-band", className].filter(Boolean).join(" ")}>
      <Image
        src={media.mapLaunceston.src}
        alt={media.mapLaunceston.alt}
        width={media.mapLaunceston.width}
        height={media.mapLaunceston.height}
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="absolute inset-0 size-full object-cover"
      />
      <iframe
        src={embedSrc()}
        title={`Google Map showing ${location.street} ${location.cityLine}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="absolute inset-0 size-full border-0"
      />
    </div>
  );
}
