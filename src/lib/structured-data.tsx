import { categories, featured, formatPrice } from "@/content/menu";
import { contact, location, openingHours, site } from "@/content/site";

/**
 * schema.org JSON-LD.
 *
 * Everything here is derived from the same content modules the pages render,
 * so the markup can never drift from what a visitor sees — which is exactly
 * what Google checks for when it decides whether to trust a rich result.
 */

/** "Mon – Sat" / "10:00 AM – 5:00 PM" → schema's day codes and 24h times. */
const DAY_CODES: Record<string, string> = {
  mon: "Monday",
  tue: "Tuesday",
  wed: "Wednesday",
  thu: "Thursday",
  fri: "Friday",
  sat: "Saturday",
  sun: "Sunday",
};
const ORDER = Object.values(DAY_CODES);

function expandDays(label: string): string[] {
  const parts = label.toLowerCase().split("–").map((s) => s.trim());
  const first = DAY_CODES[parts[0]?.slice(0, 3)];
  if (parts.length === 1) return first ? [first] : [];
  const last = DAY_CODES[parts[1]?.slice(0, 3)];
  if (!first || !last) return [];
  return ORDER.slice(ORDER.indexOf(first), ORDER.indexOf(last) + 1);
}

function to24h(label: string): string {
  const m = label.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!m) return label;
  let h = Number(m[1]) % 12;
  if (m[3].toUpperCase() === "PM") h += 12;
  return `${String(h).padStart(2, "0")}:${m[2]}`;
}

const openingHoursSpecification = openingHours.map((entry) => {
  const [opens, closes] = entry.hours.split("–").map((s) => to24h(s));
  return {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: expandDays(entry.days),
    opens,
    closes,
  };
});

const hasMenu = {
  "@type": "Menu",
  name: `${site.name} Menu`,
  hasMenuSection: categories.map((category) => ({
    "@type": "MenuSection",
    name: category.label,
    hasMenuItem: category.items.map((item) => ({
      "@type": "MenuItem",
      name: item.name,
      description: item.description,
      offers: {
        "@type": "Offer",
        price: (item.priceCents / 100).toFixed(2),
        priceCurrency: "AUD",
      },
    })),
  })),
};

export function restaurantJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${site.url}/#restaurant`,
    name: site.name,
    description: site.description,
    url: site.url,
    image: [`${site.url}/og.jpg`],
    telephone: contact.phoneHref.replace("tel:", ""),
    email: contact.email,
    priceRange: site.priceRange,
    servesCuisine: [...site.cuisine],
    currenciesAccepted: "AUD",
    address: {
      "@type": "PostalAddress",
      streetAddress: location.street.replace(/,$/, ""),
      addressLocality: "Launceston",
      addressRegion: "TAS",
      postalCode: "7250",
      addressCountry: "AU",
    },
    openingHoursSpecification,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: site.rating.value,
      reviewCount: site.rating.count,
    },
    hasMenu,
    potentialAction: {
      "@type": "OrderAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: contact.uberEatsHref,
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
      item: `${site.url}${crumb.path}`,
    })),
  };
}

/** ItemList of the four best sellers, for the Menu page. */
export function featuredItemsJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${site.name} — most popular`,
    itemListElement: featured.map((entry, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "MenuItem",
        name: entry.name,
        description: entry.description,
        offers: {
          "@type": "Offer",
          price: formatPrice(entry.priceCents).replace("$", ""),
          priceCurrency: "AUD",
        },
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
