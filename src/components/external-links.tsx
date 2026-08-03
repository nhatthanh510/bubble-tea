import type { ComponentType, SVGProps } from "react";
import { Scooter, Star } from "lucide-react";
import { externalLinks } from "@/content/site";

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
 */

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

const pillStyles = {
  google: "border-hairline bg-card text-ink hover:bg-caramel-tint",
  facebook: "border-hairline bg-card text-ink hover:bg-caramel-tint",
  ubereats: "border-ink bg-ink text-canvas hover:bg-cocoa hover:border-cocoa",
} as const;

export function ExternalLinks({
  className,
  variant = "stacked",
  exclude,
}: {
  className?: string;
  /** "stacked" is the labelled pill column; "icon" is the footer row. */
  variant?: "stacked" | "icon";
  /** Destinations to leave out, for places that already link to them. */
  exclude?: readonly string[];
}) {
  const isIcon = variant === "icon";
  const links = exclude?.length
    ? externalLinks.filter((link) => !exclude.includes(link.key))
    : externalLinks;

  return (
    <ul
      className={[
        isIcon ? "flex flex-wrap gap-3" : "flex flex-col items-start gap-3",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {links.map((link) => {
        const Icon = icons[link.key];
        return (
          <li key={link.key}>
            <a
              href={link.href}
              target="_blank"
              rel="noreferrer"
              title={link.description}
              aria-label={isIcon ? link.label : undefined}
              className={
                isIcon
                  ? "inline-flex size-11 items-center justify-center rounded-full bg-card text-ink transition-colors duration-200 hover:bg-caramel-tint"
                  : [
                      "inline-flex min-h-11 items-center gap-2.5 rounded-full border px-5 font-medium transition-colors duration-200",
                      pillStyles[link.key],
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
