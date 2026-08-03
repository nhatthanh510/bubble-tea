import type { Metadata } from "next";
import { stegaClean } from "@sanity/client/stega";
import { MenuBrowser } from "@/components/menu/menu-browser";
import type {
  FeaturedItemView,
  MenuCategoryView,
} from "@/components/menu/types";
import { Reveal } from "@/components/reveal";
import { formatPrice } from "@/lib/price";
import {
  JsonLd,
  breadcrumbJsonLd,
  featuredItemsJsonLd,
} from "@/lib/structured-data";
import { resolveFigure } from "@/sanity/lib/image";
import { sanityFetch } from "@/sanity/lib/live";
import { MENU_PAGE_QUERY } from "@/sanity/lib/queries";
import { getSiteSettings } from "@/sanity/lib/settings";

/* The only thing that propagates published edits: there is no revalidation
   webhook, so a change goes live within the hour rather than on publish. */
export const revalidate = 3600;

async function getPage() {
  const { data } = await sanityFetch({ query: MENU_PAGE_QUERY });
  if (!data) throw new Error("No menuPage document found. Run `npm run seed`.");
  return data;
}

export async function generateMetadata(): Promise<Metadata> {
  const { data } = await sanityFetch({ query: MENU_PAGE_QUERY, stega: false });
  const title = data?.seo?.title ?? "Menu";
  const description = data?.seo?.description ?? "";

  return {
    title,
    description,
    alternates: { canonical: "/menu" },
    openGraph: { title, description, url: "/menu" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function MenuPage() {
  const [page, settings] = await Promise.all([getPage(), getSiteSettings()]);

  /* Identifiers are cleaned here, once, before they cross into the client
     component. They become DOM ids, href="#…" fragments and === comparisons,
     none of which survive the invisible characters Visual Editing injects into
     strings. Display text is deliberately left encoded so click-to-edit keeps
     working on the words a visitor reads. */
  const categories: MenuCategoryView[] = (page.categories ?? []).map(
    (category) => ({
      id: stegaClean(category.slug) ?? category._id,
      label: category.title ?? "",
      items: (category.items ?? []).map((item) => ({
        id: stegaClean(item.slug) ?? item._id,
        name: item.name ?? "",
        description: item.description ?? "",
        price: formatPrice(item.priceCents ?? 0),
        search: stegaClean(item.search) ?? "",
        thumb: resolveFigure(item.image, { width: 320, height: 320 }),
      })),
    }),
  );

  const featured: FeaturedItemView[] = (page.featured ?? []).map((entry) => ({
    id: stegaClean(entry.item?.slug) ?? entry._key,
    name: entry.item?.name ?? "",
    description: entry.item?.description ?? "",
    price: formatPrice(entry.item?.priceCents ?? 0),
    search: `${entry.item?.name ?? ""} ${entry.item?.description ?? ""}`
      .toLowerCase()
      .trim(),
    // The wider crop if the editor set one, otherwise the item's own thumbnail.
    image:
      resolveFigure(entry.image, { width: 900, height: 675 }) ??
      resolveFigure(entry.item?.image, { width: 900, height: 675 }),
  }));

  return (
    <section className="bg-canvas py-(--spacing-section)">
      <JsonLd
        data={featuredItemsJsonLd(
          settings.name ?? "",
          featured.map((entry) => ({
            name: entry.name,
            description: entry.description,
            // featuredItemsJsonLd formats from cents; these are already
            // display strings, so hand back the cents it expects.
            priceCents: Math.round(Number(entry.price.replace("$", "")) * 100),
          })),
        )}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: page.breadcrumbLabel ?? "Menu", path: "/menu" },
        ])}
      />
      <div className="container-page">
        <Reveal>
          <h1 className="text-section font-semibold text-ink">{page.heading}</h1>
          <div
            aria-hidden="true"
            className="mt-4 h-0.5 w-14 rounded-full bg-caramel"
          />
          <p className="mt-4 max-w-[58ch] text-cocoa">{page.intro}</p>
        </Reveal>

        <div className="mt-12">
          <MenuBrowser
            categories={categories}
            featured={featured}
            copy={{
              searchLabel: page.searchLabel ?? "Search the menu",
              searchPlaceholder: page.searchPlaceholder ?? "",
              featuredSectionLabel: page.featuredSectionLabel ?? "Most Popular",
              orderCtaLabel: settings.orderCtaLabel ?? "Order on Uber Eats",
              uberEatsUrl: settings.contact?.uberEatsUrl ?? "",
              emptyState: {
                heading: page.emptyState?.heading ?? "Nothing matches “{query}”",
                body: page.emptyState?.body ?? "",
                clearLabel: page.emptyState?.clearLabel ?? "Clear search",
              },
            }}
          />
        </div>
      </div>
    </section>
  );
}
