import type { Metadata } from "next";
import { MenuBrowser } from "@/components/menu/menu-browser";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Milk teas, fruit teas, Taiwanese-style snacks and toppings, made to order in Launceston.",
};

export default function MenuPage() {
  return (
    <section className="bg-canvas py-(--spacing-section)">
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
