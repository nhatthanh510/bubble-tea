import { defineQuery } from "next-sanity";

/* GROQ lives here so `sanity typegen generate` can find it. Query variable
   names must be unique across the whole codebase — duplicates silently
   overwrite each other's generated types.

   The image projections are spelled out rather than shared through a constant:
   typegen parses these as literals, and a template-interpolated fragment would
   not be understood. LQIP is only requested where a blur placeholder is
   actually used; asking for it on all 64 menu thumbnails would add ~35KB to
   the payload for images that paint instantly. */

export const SITE_SETTINGS_QUERY = defineQuery(`*[_id == "siteSettings"][0]{
  name,
  tagline,
  description,
  provenance,
  colophon,
  copyrightLine,
  priceRange,
  cuisine,
  rating,
  contact,
  address{
    streetAddress, addressLocality, addressRegion, postalCode, addressCountry,
    directionsUrl,
    mapImage{ alt, hotspot, crop, asset->{ _id, metadata{ lqip, dimensions } } }
  },
  openingHours[]{ days, opens, closes },
  navLinks[]{ label, route },
  externalLinks[]{ key, label, description, url },
  orderCtaLabel,
  quickOrderPrompt,
  quickOrderCtaLabel,
  callCtaLabel,
  titleTemplate,
  defaultTitle,
  keywords,
  ogImage{ alt, asset->{ _id } }
}`);

export const HOME_PAGE_QUERY = defineQuery(`*[_id == "homePage"][0]{
  hero{
    headline, headlineEditorial, body,
    image{ alt, hotspot, crop, asset->{ _id, metadata{ lqip, dimensions } } }
  },
  whySection{
    heading,
    panels[]{
      _key, icon, title, body, imageSide,
      image{ alt, hotspot, crop, asset->{ _id, metadata{ lqip, dimensions } } }
    }
  },
  gallery{
    heading, subheading, featureCaption,
    feature{ alt, hotspot, crop, asset->{ _id, metadata{ lqip, dimensions } } },
    supporting[]{ _key, alt, hotspot, crop, asset->{ _id, metadata{ lqip, dimensions } } }
  },
  values[]{ _key, icon, title, body },
  visit{ heading, ctaLabel, locationLabel, hoursLabel, contactLabel },
  breadcrumbLabel,
  seo{ title, description, ogImage{ alt, asset->{ _id } } }
}`);

export const ORDERS_PAGE_QUERY = defineQuery(`*[_id == "ordersPage"][0]{
  hero{
    headline, headlineAccent, body,
    image{ alt, hotspot, crop, asset->{ _id, metadata{ lqip, dimensions } } }
  },
  uberEatsSection{
    eyebrow, heading, ctaLabel,
    steps[]{ _key, title, body }
  },
  hoursHeading,
  callAhead{ heading, body, ctaLabel },
  freshness{
    heading, subheading,
    items[]{ _key, icon, title, body }
  },
  breadcrumbLabel,
  seo{ title, description, ogImage{ alt, asset->{ _id } } }
}`);

export const MENU_PAGE_QUERY = defineQuery(`*[_id == "menuPage"][0]{
  heading,
  intro,
  featuredSectionLabel,
  featured[]{
    _key,
    image{ alt, hotspot, crop, asset->{ _id, metadata{ lqip, dimensions } } },
    item->{
      _id, name, description, priceCents,
      "slug": slug.current,
      image{ alt, hotspot, crop, asset->{ _id } }
    }
  },
  categories[]->{
    _id,
    title,
    "slug": slug.current,
    items[]->{
      _id, name, description, priceCents,
      "slug": slug.current,
      image{ alt, hotspot, crop, asset->{ _id } },
      "search": lower(name + " " + description)
    }
  },
  searchLabel,
  searchPlaceholder,
  emptyState{ heading, body, clearLabel },
  breadcrumbLabel,
  seo{ title, description, ogImage{ alt, asset->{ _id } } }
}`);
