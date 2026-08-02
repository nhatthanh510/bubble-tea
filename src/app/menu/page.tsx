import type { Metadata } from "next";
import { MenuBrowser } from "@/components/menu/menu-browser";
import { Reveal } from "@/components/reveal";
import {
  JsonLd,
  breadcrumbJsonLd,
  featuredItemsJsonLd,
} from "@/lib/structured-data";

const title = "Menu — Bubble Tea, Fruit Tea & Taiwanese Snacks";
const description =
  "The full Boba House menu: brewed teas from $5.40, milk teas, fruit teas, smoothies, slushies, popping soda and Taiwanese-style snacks, made to order in Launceston.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/menu" },
  openGraph: {
    title,
    description,
    url: "/menu",
    images: ["/og.jpg"],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
};

export default function MenuPage() {
  return (
    <section className="bg-canvas py-(--spacing-section)">
      <JsonLd data={featuredItemsJsonLd()} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Menu", path: "/menu" },
        ])}
      />
      <div className="container-page">
        <Reveal>
          <h1 className="text-section font-semibold text-ink">Menu</h1>
          <div
            aria-hidden="true"
            className="mt-4 h-0.5 w-14 rounded-full bg-caramel"
          />
          <p className="mt-4 max-w-[58ch] text-cocoa">
            Everything is made after you order it. Prices and availability follow
            our Uber Eats storefront — tap any item to order there.
          </p>
        </Reveal>

        <div className="mt-12">
          <MenuBrowser />
        </div>
      </div>
    </section>
  );
}
