import { toPostalAddress, type Address } from "@/lib/address";
import { toOpeningHoursSpecification, type HoursRow } from "@/lib/hours";
import { siteUrl } from "@/lib/site-url";

/**
 * schema.org JSON-LD.
 *
 * These are pure functions taking already-fetched data, so the markup is built
 * from exactly the same objects the pages render and cannot drift from what a
 * visitor sees — which is what Google checks before trusting a rich result.
 *
 * Callers must fetch with `stega: false`. Invisible click-to-edit characters
 * inside a JSON-LD blob are invalid data that a crawler will read.
 *
 * The day/time parsers that used to live here are gone: hours are authored
 * structured now and formatted for display, rather than authored for display
 * and reverse-parsed for markup.
 */

type MenuItemLike = {
  name: string | null;
  description: string | null;
  priceCents: number | null;
};

type CategoryLike = {
  title: string | null;
  items: MenuItemLike[] | null;
};

type RestaurantInput = {
  name: string | null;
  description: string | null;
  priceRange: string | null;
  cuisine: string[] | null;
  contact: {
    phoneE164: string | null;
    email: string | null;
    uberEatsUrl: string | null;
  } | null;
  address: Address | null;
  openingHours: HoursRow[] | null;
  rating: { value: number | null; count: number | null } | null;
  ogImageUrl: string | null;
};

function offer(priceCents: number | null) {
  return {
    "@type": "Offer",
    price: ((priceCents ?? 0) / 100).toFixed(2),
    priceCurrency: "AUD",
  };
}

function menuJsonLd(name: string, categories: CategoryLike[]) {
  return {
    "@type": "Menu",
    name: `${name} Menu`,
    hasMenuSection: categories.map((category) => ({
      "@type": "MenuSection",
      name: category.title ?? "",
      hasMenuItem: (category.items ?? []).map((item) => ({
        "@type": "MenuItem",
        name: item.name ?? "",
        description: item.description ?? "",
        offers: offer(item.priceCents),
      })),
    })),
  };
}

export function restaurantJsonLd(
  settings: RestaurantInput,
  categories: CategoryLike[] = [],
) {
  const name = settings.name ?? "";

  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${siteUrl}/#restaurant`,
    name,
    description: settings.description ?? "",
    url: siteUrl,
    image: [settings.ogImageUrl ?? `${siteUrl}/og.jpg`],
    telephone: settings.contact?.phoneE164 ?? "",
    email: settings.contact?.email ?? "",
    priceRange: settings.priceRange ?? "",
    servesCuisine: settings.cuisine ?? [],
    currenciesAccepted: "AUD",
    address: settings.address ? toPostalAddress(settings.address) : undefined,
    openingHoursSpecification: toOpeningHoursSpecification(
      settings.openingHours ?? [],
    ),
    aggregateRating: settings.rating
      ? {
          "@type": "AggregateRating",
          ratingValue: settings.rating.value,
          reviewCount: settings.rating.count,
        }
      : undefined,
    hasMenu: categories.length ? menuJsonLd(name, categories) : undefined,
    potentialAction: {
      "@type": "OrderAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: settings.contact?.uberEatsUrl ?? "",
        actionPlatform: [
          "http://schema.org/DesktopWebPlatform",
          "http://schema.org/MobileWebPlatform",
        ],
      },
      deliveryMethod: [
        "http://purl.org/goodrelations/v1#DeliveryModeOwnFleet",
        "http://purl.org/goodrelations/v1#DeliveryModePickUp",
      ],
    },
  };
}

export function breadcrumbJsonLd(trail: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.name,
      item: `${siteUrl}${crumb.path}`,
    })),
  };
}

/** ItemList of the best sellers, for the Menu page. */
export function featuredItemsJsonLd(name: string, items: MenuItemLike[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${name} — most popular`,
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "MenuItem",
        name: item.name ?? "",
        description: item.description ?? "",
        offers: offer(item.priceCents),
      },
    })),
  };
}

/** Renders a JSON-LD block. Server component; no client cost. */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
