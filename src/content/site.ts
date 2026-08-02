/**
 * Brand-level content shared across all three routes.
 *
 * Store details verified against the live Uber Eats storefront
 * (ubereats.com/au/store/boba-house/6tSjJcq1Qmid-oyikU08FA) on 2 Aug 2026.
 * Several values differ from the Stitch mockup — the real ones win here.
 */

export const site = {
  name: "Boba House",
  tagline: "Artisanal Brews & Handcrafted Bites.",
  description:
    "Artisanal bubble tea, fruit teas and handcrafted Taiwanese-style bites, made to order in the heart of Launceston, Tasmania.",
  provenance: "Tasmanian Owned & Operated",
  colophon: "Designed with love in Tasmania",
  /**
   * Canonical origin. Drives metadataBase, OG URLs, the sitemap and JSON-LD —
   * set NEXT_PUBLIC_SITE_URL in the deploy environment to the real domain.
   */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.bobahouse.com.au",
  /** Uber Eats reports 4.6 from 140+ reviews. */
  rating: { value: 4.6, count: 140 },
  priceRange: "$",
  cuisine: ["Bubble Tea", "Taiwanese", "Drinks"],
} as const;

export const contact = {
  phoneDisplay: "0481 816 454",
  phoneHref: "tel:+61481816454",
  email: "hello@bobahouse.com.au",
  emailHref: "mailto:hello@bobahouse.com.au",
  uberEatsHref:
    "https://www.ubereats.com/au/store/boba-house/6tSjJcq1Qmid-oyikU08FA",
} as const;

export const location = {
  street: "155 Charles Street,",
  cityLine: "Launceston TAS 7250",
  directionsHref:
    "https://www.google.com/maps/search/?api=1&query=155+Charles+Street+Launceston+TAS+7250",
} as const;

export const openingHours = [
  { days: "Mon – Sat", hours: "10:00 AM – 5:00 PM" },
  { days: "Sun", hours: "11:00 AM – 4:30 PM" },
] as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/orders", label: "Orders" },
] as const;

/**
 * The only off-site places worth sending people. The previous footer carried
 * Privacy Policy / Store Locator / Contact Us / Terms of Service, all pointing
 * at /orders — four links that went nowhere real.
 */
export const externalLinks = [
  {
    key: "google",
    label: "Review us on Google",
    description: "Reviews and directions on Google Maps",
    href: "https://www.google.com/maps/search/?api=1&query=Boba+House+155+Charles+Street+Launceston+TAS+7250",
  },
  {
    key: "facebook",
    label: "Follow us on Facebook",
    description: "Boba House on Facebook",
    href: "https://www.facebook.com/p/BOBA-HOUSE-100064009690727/",
  },
  {
    key: "ubereats",
    label: "Order on Uber Eats",
    description: "Order for delivery or pickup on Uber Eats",
    href: "https://www.ubereats.com/au/store/boba-house/6tSjJcq1Qmid-oyikU08FA",
  },
] as const;
