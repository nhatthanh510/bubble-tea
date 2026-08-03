import Link from "next/link";
import { getSiteSettings } from "@/sanity/lib/settings";
import { MobileNav } from "@/components/mobile-nav";
import { NavLink } from "@/components/nav-link";

export async function SiteHeader() {
  const settings = await getSiteSettings();
  const navLinks = settings.navLinks ?? [];

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-canvas/85 backdrop-blur-md">
      <div className="container-page flex h-20 items-center justify-between gap-6">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center font-display text-2xl font-bold tracking-[-0.03em] text-ink sm:text-[1.75rem]"
        >
          {settings.name}
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.route}>
                {/* px-2 keeps short labels like "Home" past the 44px target */}
                <NavLink href={link.route ?? "/"} className="px-2">
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* MobileNav is a client component, so its data is threaded through
            rather than fetched. */}
        <MobileNav
          siteName={settings.name ?? ""}
          navLinks={navLinks}
          orderCtaLabel={settings.orderCtaLabel ?? ""}
          phoneDisplay={settings.contact?.phoneDisplay ?? ""}
          phoneE164={settings.contact?.phoneE164 ?? ""}
          uberEatsUrl={settings.contact?.uberEatsUrl ?? ""}
          externalLinks={settings.externalLinks ?? []}
        />
      </div>
    </header>
  );
}
