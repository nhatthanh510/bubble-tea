import Link from "next/link";
import { Camera, Film, Globe } from "lucide-react";
import { footerLinks, site, socialLinks } from "@/content/site";

/* Matches the three glyphs in the mockup. lucide ships no brand marks. */
const socialIcons = [Globe, Camera, Film];

export function SiteFooter() {
  return (
    <footer className="border-t border-hairline bg-band">
      {/* Bottom padding clears the sticky order bar so it never covers a link. */}
      <div className="container-page py-14 pb-32 sm:pb-36">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="font-display text-2xl font-semibold text-ink">
              {site.name}
            </p>
            <p className="mt-2 text-cocoa">{site.tagline}</p>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-8 gap-y-3">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-11 items-center text-[0.9375rem] text-cocoa transition-colors duration-200 hover:text-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="flex gap-3">
            {socialLinks.map((social, index) => {
              const Icon = socialIcons[index] ?? Globe;
              return (
                <li key={social.href}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex size-11 items-center justify-center rounded-full border border-hairline bg-card text-mocha transition-colors duration-200 hover:bg-caramel-tint"
                  >
                    <Icon aria-hidden="true" className="size-5" strokeWidth={1.75} />
                    <span className="sr-only">{social.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-hairline pt-6 text-meta text-cocoa sm:flex-row sm:items-center sm:justify-between">
          {/* DESIGN.md §8 #6 — Stitch hardcoded 2024. */}
          <p>
            © {new Date().getFullYear()} {site.name} Artisanal Brews
          </p>
          <p>{site.colophon}</p>
        </div>
      </div>
    </footer>
  );
}
