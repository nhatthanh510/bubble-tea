import type { ComponentType, SVGProps } from "react";
import { ExternalLink as ExternalLinkGlyph, Scooter, Star } from "lucide-react";

/**
 * Google / Facebook / Uber Eats, shown in the Visit card and again in the
 * footer.
 *
 * Two layouts so the two placements don't read as the same block repeated:
 * "stacked" is the labelled pill column under Get Directions, "icon" is the
 * compact circular row in the footer, where the surrounding copy already says
 * who we are.
 *
 * Colour stays on the site palette. Uber Eats takes the filled Ink pill because
 * it is the one transactional link of the three; Google and Facebook stay
 * outlined so the ordering path reads first.
 *
 * The links come in as a prop rather than being imported: this renders inside
 * the client-side MobileNav as well as in server trees, so it cannot fetch.
 */

export type ExternalLinkItem = {
  key: string | null;
  label: string | null;
  description?: string | null;
  url: string | null;
};

/** lucide ships no brand marks, so the Facebook glyph is inlined. */
function FacebookMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

const icons: Record<string, ComponentType<SVGProps<SVGSVGElement>>> = {
  google: Star,
  facebook: FacebookMark,
  ubereats: Scooter,
};

const pillStyles: Record<string, string> = {
  google: "border-hairline bg-card text-ink hover:bg-caramel-tint",
  facebook: "border-hairline bg-card text-ink hover:bg-caramel-tint",
  ubereats: "border-ink bg-ink text-canvas hover:bg-cocoa hover:border-cocoa",
};

/* The key used to be a compile-checked union. It arrives from the CMS now, so
   an unrecognised value has to degrade to a plain link rather than crash on
   `icons[key]` being undefined. The schema constrains the field to these three,
   so this only fires for a value published before a key was retired. */
const FALLBACK_PILL = "border-hairline bg-card text-ink hover:bg-caramel-tint";

export function ExternalLinks({
  links,
  className,
  variant = "stacked",
  exclude,
}: {
  links: readonly ExternalLinkItem[];
  className?: string;
  /** "stacked" is the labelled pill column; "icon" is the footer row. */
  variant?: "stacked" | "icon";
  /** Destinations to leave out, for places that already link to them. */
  exclude?: readonly string[];
}) {
  const isIcon = variant === "icon";
  const visible = exclude?.length
    ? links.filter((link) => !exclude.includes(link.key ?? ""))
    : links;

  return (
    <ul
      className={[
        isIcon ? "flex flex-wrap gap-3" : "flex flex-col items-start gap-3",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {visible.map((link) => {
        const key = link.key ?? "";
        const Icon = icons[key] ?? ExternalLinkGlyph;
        return (
          <li key={key || link.url}>
            <a
              href={link.url ?? "#"}
              target="_blank"
              rel="noreferrer"
              title={link.description ?? undefined}
              aria-label={isIcon ? (link.label ?? undefined) : undefined}
              className={
                isIcon
                  ? "inline-flex size-11 items-center justify-center rounded-full bg-card text-ink transition-colors duration-200 hover:bg-caramel-tint"
                  : [
                      "inline-flex min-h-11 items-center gap-2.5 rounded-full border px-5 font-medium transition-colors duration-200",
                      pillStyles[key] ?? FALLBACK_PILL,
                    ].join(" ")
              }
            >
              <Icon aria-hidden="true" className="size-[1.125rem] shrink-0" />
              {isIcon ? null : link.label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
