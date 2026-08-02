import Image from "next/image";
import { Plus } from "lucide-react";
import { contact } from "@/content/site";
import { formatPrice, type MenuItem } from "@/content/menu";
import { menuThumb } from "@/lib/media";

/* DESIGN.md §4 — menu rows are border-top divided rows on the canvas, not
   cards. The trailing control is a link to Uber Eats, not a fake cart button. */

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
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h3 className="text-[1.0625rem] font-medium text-ink">{item.name}</h3>
            {item.badge ? (
              <span className="rounded-full bg-caramel-tint px-2.5 py-1 text-[0.875rem] font-medium text-mocha">
                {item.badge}
              </span>
            ) : null}
          </div>
          <p className="mt-1 max-w-[60ch] text-[0.9375rem] leading-relaxed text-cocoa">
            {item.description}
          </p>
        </div>

        <p className="shrink-0 font-mono text-[0.9375rem] font-medium tabular-nums text-ink">
          {formatPrice(item.priceCents)}
        </p>

        <a
          href={contact.uberEatsHref}
          target="_blank"
          rel="noreferrer"
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-hairline text-ink transition-colors duration-200 hover:bg-caramel-tint"
        >
          <Plus aria-hidden="true" className="size-5" strokeWidth={1.75} />
          <span className="sr-only">Add {item.name} on Uber Eats</span>
        </a>
      </div>
    </li>
  );
}
