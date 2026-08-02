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
    "Artisanal bubble tea and handcrafted Taiwanese-style bites in the heart of Launceston, Tasmania.",
  provenance: "Tasmanian Owned & Operated",
  colophon: "Designed with love in Tasmania",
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

export const footerLinks = [
  { href: "/orders", label: "Privacy Policy" },
  { href: "/orders", label: "Store Locator" },
  { href: "/orders", label: "Contact Us" },
  { href: "/orders", label: "Terms of Service" },
] as const;

export const socialLinks = [
  { href: "https://www.bobahouse.com.au", label: "Boba House website" },
  { href: "https://www.instagram.com", label: "Boba House on Instagram" },
  { href: "https://www.tiktok.com", label: "Boba House on TikTok" },
] as const;
