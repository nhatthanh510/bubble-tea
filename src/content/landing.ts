/** Copy transcribed from the Stitch landing page. */

export const hero = {
  headline: "Boba & Bites:",
  headlineEditorial: "The Perfect Pair",
  body: "Experience the heart of Launceston in every sip. Artisanal bubble tea crafted with love and paired with our signature crispy bites.",
} as const;

/**
 * DESIGN.md §8 #1 — Stitch drew these as three equal columns. Rendered as a
 * two-column zig-zag; `side` decides which side the image sits on.
 */
export const whyBobaHouse = [
  {
    icon: "leaf",
    title: "Premium Ingredients",
    body: "We take pride in our roots, using only fresh Tasmanian milk and premium tea leaves for the richest flavour profile.",
    scene: "ingredients",
    side: "right",
  },
  {
    icon: "utensils",
    title: "Authentic Snacks",
    /* Verbatim from the export, with "favorite" localised to en-AU to match
       "flavour" in the panel above it. */
    body: "Our crispy, handmade Taiwanese-style bites are seasoned with secret spices to complement your favourite drink.",
    scene: "snacks",
    side: "left",
  },
  {
    icon: "armchair",
    title: "Community Space",
    body: "A warm, inviting spot in the heart of Launceston designed for you to relax, study, or catch up with friends.",
    scene: "interior",
    side: "right",
  },
] as const;

export const gallery = {
  heading: "Our Shop Gallery",
  subheading: "Handcrafted with love in the heart of Tasmania.",
  ctaLabel: "View All Photos",
  /* Stitch captioned its cup-lineup shot "Signature Brews". The feature panel
     here shows a drink beside a bowl of popcorn chicken, so the caption names
     what is actually in frame. */
  featureCaption: "Boba & Bites",
} as const;

/**
 * DESIGN.md §8 #2 — also three equal columns in Stitch. Rendered as an
 * asymmetric offset row on border-top dividers.
 */
export const values = [
  {
    icon: "heart",
    title: "Handcrafted with Love",
    body: "Every cup is brewed to order and every bite is seasoned to perfection by our passionate team.",
  },
  {
    icon: "users",
    title: "Local Atmosphere",
    body: "More than just a shop—we're a community hub where Launceston comes to refresh and reconnect.",
  },
  {
    icon: "globe",
    title: "Eco Conscious",
    body: "We strive for sustainability with biodegradable straws and locally sourced supplies.",
  },
] as const;

export const visit = {
  heading: "Visit Our House",
  ctaLabel: "Get Directions",
} as const;
