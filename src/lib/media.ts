/**
 * Every raster asset the site renders, in one place.
 *
 * Files are produced by `npm run images` from the Stitch-generated photography
 * in assets/stitch/ — see scripts/lib/manifest.mjs for the slot → source map.
 * WebP is what gets served; a JPEG of the same name sits beside each one as a
 * fallback for anything that cannot take WebP.
 *
 * Changing a slot's dimensions here means changing it in the manifest too.
 */

import manifest from "@/lib/image-manifest.json";

export type Media = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

const paths: Record<string, string> = manifest;

/**
 * Paths are fingerprinted (`/images/hero-cups.114de24a.webp`) so replacing a
 * slot's artwork yields a new URL and no stale bytes survive in the image
 * optimiser or the browser cache. Run `npm run images` after changing any
 * source photo; a missing key here means the pipeline has not been run.
 */
function resolve(key: string) {
  const file = paths[key];
  if (!file) {
    throw new Error(
      `media: no image for "${key}". Run \`npm run images\` to rebuild src/lib/image-manifest.json.`,
    );
  }
  return file;
}

function photo(slot: string, width: number, height: number, alt: string): Media {
  return { src: resolve(slot), width, height, alt };
}

export const media = {
  heroCups: photo(
    "hero-cups",
    1440,
    810,
    "Five Boba House cups on a timber counter — strawberry matcha latte, brown sugar milk tea, mango passion fruit tea, taro milk tea and classic Thai milk tea",
  ),
  whyIngredients: photo(
    "why-ingredients",
    1200,
    750,
    "Loose tea leaves and a jar of organic honey beside a freshly poured cup",
  ),
  whySnacks: photo(
    "why-snacks",
    1200,
    750,
    "Spicy salt-and-pepper popcorn chicken in a Boba House takeaway bag",
  ),
  whyCommunity: photo(
    "why-community",
    1200,
    750,
    "A customer smiling with a milk tea at the window bench inside Boba House",
  ),
  galleryFeature: photo(
    "gallery-feature",
    1200,
    900,
    "A brown sugar boba alongside a bowl of Taiwanese popcorn chicken",
  ),
  gallerySnacks: photo(
    "gallery-snacks",
    960,
    600,
    "Taiwanese fried chicken wings with sesame and spring onion",
  ),
  galleryInterior: photo(
    "gallery-interior",
    960,
    600,
    "A Boba House team member sealing a freshly made fruit tea at the counter",
  ),
  mapLaunceston: photo(
    "map-launceston",
    1200,
    900,
    "Street map of Launceston city centre with Boba House marked at 155 Charles Street",
  ),
  ordersCounter: photo(
    "orders-counter",
    1200,
    900,
    "A Boba House barista pouring freshly brewed tea at the counter",
  ),

  /* Menu — Most Popular cards */
  featBrownSugarMilk: photo(
    "feat-brown-sugar-milk",
    900,
    675,
    "Brown Sugar Milk with dark syrup streaked down the glass over tapioca pearls",
  ),
  featChickenBites: photo(
    "feat-chicken-bites",
    900,
    675,
    "Taiwanese style chicken bites in a Boba House takeaway bag",
  ),
  featTaroMilkTea: photo(
    "feat-taro-milk-tea",
    900,
    675,
    "Taro Milk Tea, pale purple with tapioca pearls settled at the base",
  ),
  featFriedChicken: photo(
    "feat-fried-chicken",
    900,
    675,
    'Taiwanese "Original" Large Fried Chicken served in a wooden bowl',
  ),
} satisfies Record<string, Media>;

/**
 * Square thumbnail for a menu row. Every item id in src/content/menu.ts has a
 * file — a photograph where one exists, otherwise a flavour-accurate render.
 */
export function menuThumb(id: string, name: string): Media {
  return { src: resolve(`menu/${id}`), width: 320, height: 320, alt: name };
}
