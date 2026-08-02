import { MapPin, MessageCircle, ShoppingBag } from "lucide-react";
import { externalLinks } from "@/content/site";

/**
 * Google / Facebook / Uber Eats, shown in the footer and again in the Visit
 * card so the links are reachable without scrolling to the bottom.
 *
 * Labelled pills rather than icon-only buttons: lucide ships no brand marks,
 * and a bare globe or camera glyph gives no clue where it goes.
 */

const icons = {
  google: MapPin,
  facebook: MessageCircle,
  ubereats: ShoppingBag,
} as const;

export function ExternalLinks({
  className,
  tone = "light",
}: {
  className?: string;
  /** "light" sits on Canvas/Band, "card" sits on a white card. */
  tone?: "light" | "card";
}) {
  return (
    <ul className={["flex flex-wrap gap-3", className].filter(Boolean).join(" ")}>
      {externalLinks.map((link) => {
        const Icon = icons[link.key];
        return (
          <li key={link.key}>
            <a
              href={link.href}
              target="_blank"
              rel="noreferrer"
              title={link.description}
              className={[
                "inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-[0.9375rem] font-medium transition-colors duration-200",
                tone === "card"
                  ? "border-hairline bg-canvas text-ink hover:bg-caramel-tint"
                  : "border-hairline bg-card text-ink hover:bg-caramel-tint",
              ].join(" ")}
            >
              <Icon aria-hidden="true" className="size-4" strokeWidth={1.75} />
              {link.label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
