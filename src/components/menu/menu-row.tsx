import Image from "next/image";
import { formatPrice, type MenuItem } from "@/content/menu";
import { menuThumb } from "@/lib/media";

/* DESIGN.md §4 — menu rows are border-top divided rows on the canvas, not
   cards. Rows are read-only; ordering lives in the section CTA and the sticky
   order bar rather than a per-item control. */

export function MenuRow({ item }: { item: MenuItem }) {
  const thumb = menuThumb(item.id, item.name);

  return (
    <li className="border-t border-hairline">
      <div className="flex items-center gap-4 py-5">
        <Image
          src={thumb.src}
          alt=""
          width={thumb.width}
          height={thumb.height}
          sizes="64px"
          className="size-16 shrink-0 rounded-field bg-band object-cover"
        />

        <div className="min-w-0 flex-1">
          <h3 className="text-[1.0625rem] font-medium text-ink">{item.name}</h3>
          <p className="mt-1 max-w-[60ch] text-[0.9375rem] leading-relaxed text-cocoa">
            {item.description}
          </p>
        </div>

        <p className="shrink-0 font-mono text-[0.9375rem] font-medium tabular-nums text-ink">
          {formatPrice(item.priceCents)}
        </p>
      </div>
    </li>
  );
}
