import { Phone } from "lucide-react";
import { contact, site } from "@/content/site";
import { ExternalLinks } from "@/components/external-links";

export function SiteFooter() {
  return (
    <footer className="border-t border-hairline bg-band">
      {/* Bottom padding clears the sticky order bar so it never covers a link. */}
      <div className="container-page py-14 pb-32 sm:pb-36">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between lg:gap-10">
          <div>
            <p className="font-display text-2xl font-semibold text-ink">
              {site.name}
            </p>
            <p className="mt-2 text-cocoa">{site.tagline}</p>

            <a
              href={contact.phoneHref}
              className="mt-5 inline-flex min-h-11 items-center gap-2 font-mono text-lg font-medium text-ink underline-offset-4 hover:underline"
            >
              <Phone aria-hidden="true" className="size-5 text-mocha" strokeWidth={1.75} />
              {contact.phoneDisplay}
            </a>
          </div>

          {/* Icon-only here — the Visit card already carries the labelled
              versions, so the footer just needs the shortcuts. */}
          <nav aria-label="Boba House elsewhere">
            <ExternalLinks variant="icon" />
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-hairline pt-6 text-meta text-cocoa sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name} Artisanal Brews
          </p>
          <p>{site.colophon}</p>
        </div>
      </div>
    </footer>
  );
}
