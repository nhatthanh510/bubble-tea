/* Imports the hardcoded content into Sanity.
 *
 *   npm run seed              non-destructive: creates what's missing, leaves
 *                             existing documents alone
 *   npm run seed -- --overwrite   replaces the four singletons outright
 *   npm run seed -- --dry-run     report the plan, mutate nothing
 *   npm run seed -- --skip-assets reuse already-uploaded images
 *
 * It imports the real content modules rather than re-typing or parsing them,
 * so the seed reads exactly the objects the site renders and a transcription
 * bug is impossible. (The old image pipeline regex-parsed menu.ts as text;
 * that is precisely the class of fragility being retired here.)
 *
 * Document ids: Sanity generates them. The legacy string ids become `slug`
 * fields, and references are resolved from the _ids the create calls return.
 * The only explicit _ids are the four singletons, which is what explicit _ids
 * are for.
 */

import { createClient } from "@sanity/client";

import { contact, externalLinks, location, navLinks, openingHours, site } from "../../src/content/site";
import { gallery, hero, values, visit, whyBobaHouse } from "../../src/content/landing";
import { callAhead, freshnessPromise, ordersHero, uberEatsSteps } from "../../src/content/ordering";
import { categories } from "../../src/content/menu";
import { media, menuThumb } from "../../src/lib/media";

import { figure, uploadAll, type AssetMap } from "./lib/assets";
import { toOpeningHoursRow } from "./lib/transform";

const argv = new Set(process.argv.slice(2));
const DRY_RUN = argv.has("--dry-run");
const OVERWRITE = argv.has("--overwrite");
const SKIP_ASSETS = argv.has("--skip-assets");

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!projectId || !dataset || !token) {
  console.error(
    "Missing env. Need NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET and SANITY_API_WRITE_TOKEN in .env.local.",
  );
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  token,
  apiVersion: "2026-02-01",
  useCdn: false,
  perspective: "raw",
});

/** The one place the featured/category id collision is resolved. The old
    `featured` array reused three category ids verbatim and invented
    "taro-milk-tea-featured" to dodge the fourth clash; each entry here points
    at the real menu item plus the wider crop that was its only unique data. */
const FEATURED = [
  { slug: "brown-sugar-milk", image: "featBrownSugarMilk" },
  { slug: "taiwanese-chicken-bites", image: "featChickenBites" },
  { slug: "taro-milk-tea", image: "featTaroMilkTea" },
  { slug: "original-large-fried-chicken", image: "featFriedChicken" },
] as const;

const allItems = categories.flatMap((category) => category.items);

function log(step: string) {
  console.log(`\n${step}`);
}

// ── 1. Assets ───────────────────────────────────────────────────────────────

async function seedAssets(): Promise<AssetMap> {
  const entries = [
    ...Object.entries(media).map(([key, value]) => ({ key, src: value.src })),
    ...allItems.map((item) => ({
      key: `menu/${item.id}`,
      src: menuThumb(item.id, item.name).src,
    })),
    { key: "ogCard", src: "/og.jpg" },
  ];

  log(`Uploading ${entries.length} images`);
  if (DRY_RUN) {
    console.log("  (dry run)");
    return new Map(entries.map((entry) => [entry.key, "dry-run-asset"]));
  }
  return uploadAll(client, entries);
}

/** Reads back an existing upload set so --skip-assets can still build documents. */
async function loadExistingAssets(): Promise<AssetMap> {
  log("Reusing already-uploaded images");
  const rows = await client.fetch<{ _id: string; originalFilename: string }[]>(
    '*[_type == "sanity.imageAsset"]{_id, originalFilename}',
  );
  const byFilename = new Map(rows.map((row) => [row.originalFilename, row._id]));
  const map: AssetMap = new Map();
  const missing: string[] = [];

  const want: { key: string; filename: string }[] = [
    ...Object.entries(media).map(([key, value]) => ({
      key,
      filename: basename(value.src),
    })),
    ...allItems.map((item) => ({
      key: `menu/${item.id}`,
      filename: basename(menuThumb(item.id, item.name).src),
    })),
    { key: "ogCard", filename: "og.jpg" },
  ];

  for (const entry of want) {
    const id = byFilename.get(entry.filename);
    if (id) map.set(entry.key, id);
    else missing.push(entry.filename);
  }
  if (missing.length) {
    throw new Error(
      `--skip-assets, but ${missing.length} images are not in Sanity yet (e.g. ${missing[0]}). Run without the flag.`,
    );
  }
  console.log(`  matched ${map.size} existing assets`);
  return map;
}

function basename(src: string) {
  return src.split("/").pop()!.replace(/\.[0-9a-f]{8}(\.[a-z0-9]+)$/i, "$1");
}

// ── 2. Menu items ───────────────────────────────────────────────────────────

async function seedMenuItems(assets: AssetMap): Promise<Map<string, string>> {
  log(`Menu items (${allItems.length})`);

  const existing = await client.fetch<{ _id: string; slug: string | null }[]>(
    '*[_type == "menuItem"]{_id, "slug": slug.current}',
  );
  const idBySlug = new Map(
    existing.flatMap((doc) => (doc.slug ? [[doc.slug, doc._id] as const] : [])),
  );

  const toCreate = allItems.filter((item) => !idBySlug.has(item.id));
  const toPatch = allItems.filter((item) => idBySlug.has(item.id));
  console.log(`  ${toCreate.length} new, ${toPatch.length} existing`);
  if (DRY_RUN) return new Map(allItems.map((item) => [item.id, `dry-${item.id}`]));

  const fields = (item: (typeof allItems)[number]) => ({
    name: item.name,
    slug: { _type: "slug", current: item.id },
    description: item.description,
    priceCents: item.priceCents,
    image: figure(assets, `menu/${item.id}`, item.name),
  });

  if (toCreate.length) {
    const tx = client.transaction();
    for (const item of toCreate) {
      tx.create({ _type: "menuItem", ...fields(item) });
    }
    const created = await tx.commit({ returnDocuments: true });
    // Map back from the ids Sanity assigned, never from a guessed id.
    for (const doc of created) {
      const slug = (doc as { slug?: { current?: string } }).slug?.current;
      if (slug) idBySlug.set(slug, doc._id);
    }
  }

  if (toPatch.length) {
    const tx = client.transaction();
    for (const item of toPatch) {
      tx.patch(idBySlug.get(item.id)!, { set: fields(item) });
    }
    await tx.commit({ visibility: "async" });
  }

  return idBySlug;
}

// ── 3. Categories ───────────────────────────────────────────────────────────

async function seedCategories(itemIds: Map<string, string>): Promise<Map<string, string>> {
  log(`Categories (${categories.length})`);

  const existing = await client.fetch<{ _id: string; slug: string | null }[]>(
    '*[_type == "menuCategory"]{_id, "slug": slug.current}',
  );
  const idBySlug = new Map(
    existing.flatMap((doc) => (doc.slug ? [[doc.slug, doc._id] as const] : [])),
  );
  if (DRY_RUN) return new Map(categories.map((c) => [c.id, `dry-${c.id}`]));

  for (const category of categories) {
    // Legacy ids as array _keys: deterministic _keys are safe (unlike
    // deterministic _ids) and make a re-run a no-op patch rather than a full
    // array replacement, which would churn every reference.
    const items = category.items.map((item) => {
      const ref = itemIds.get(item.id);
      if (!ref) throw new Error(`Menu item "${item.id}" was never created.`);
      return { _type: "reference", _key: item.id, _ref: ref };
    });

    const fields = {
      title: category.label,
      slug: { _type: "slug", current: category.id },
      items,
    };

    const id = idBySlug.get(category.id);
    if (id) {
      await client.patch(id).set(fields).commit();
    } else {
      const created = await client.create({ _type: "menuCategory", ...fields });
      idBySlug.set(category.id, created._id);
    }
  }
  console.log(`  ${idBySlug.size} categories`);
  return idBySlug;
}

// ── 4. Singletons ───────────────────────────────────────────────────────────

/** Non-destructive by default: create if absent, then only fill blanks, so a
    second run never overwrites something an editor changed. */
async function upsertSingleton(id: string, type: string, fields: Record<string, unknown>) {
  if (DRY_RUN) {
    console.log(`  ${id} (dry run)`);
    return;
  }
  if (OVERWRITE) {
    await client.createOrReplace({ _id: id, _type: type, ...fields });
    console.log(`  ${id} replaced`);
    return;
  }
  await client.createIfNotExists({ _id: id, _type: type });
  await client.patch(id).setIfMissing(fields).commit();
  console.log(`  ${id} upserted`);
}

async function seedSiteSettings(assets: AssetMap) {
  log("Site settings");
  await upsertSingleton("siteSettings", "siteSettings", {
    name: site.name,
    tagline: site.tagline,
    description: site.description,
    provenance: site.provenance,
    colophon: site.colophon,
    copyrightLine: "© {year} {name} Artisanal Brews",
    priceRange: site.priceRange,
    cuisine: [...site.cuisine],
    rating: { _type: "aggregateRating", ...site.rating },
    contact: {
      _type: "contactDetails",
      phoneDisplay: contact.phoneDisplay,
      phoneE164: contact.phoneHref.replace("tel:", ""),
      email: contact.email,
      uberEatsUrl: contact.uberEatsHref,
    },
    address: {
      _type: "postalAddress",
      // The display string carried a trailing comma; punctuation is the
      // layout's job now.
      streetAddress: location.street.replace(/,\s*$/, ""),
      // These four were hardcoded in structured-data.tsx, not in content.
      addressLocality: "Launceston",
      addressRegion: "TAS",
      postalCode: "7250",
      addressCountry: "AU",
      directionsUrl: location.directionsHref,
      mapImage: figure(assets, "mapLaunceston", media.mapLaunceston.alt),
    },
    openingHours: openingHours.map(toOpeningHoursRow),
    navLinks: navLinks.map((link) => ({
      _type: "navLink",
      _key: link.href,
      label: link.label,
      route: link.href,
    })),
    externalLinks: externalLinks.map((link) => ({
      _type: "externalLink",
      _key: link.key,
      key: link.key,
      label: link.label,
      description: link.description,
      url: link.href,
    })),
    orderCtaLabel: "Order on Uber Eats",
    quickOrderPrompt: "Ready for pickup?",
    quickOrderCtaLabel: "Order Now",
    callCtaLabel: "Call {phone}",
    titleTemplate: "%s — Boba House",
    defaultTitle: "Boba House — Bubble Tea & Taiwanese Bites in Launceston",
    keywords: [
      "bubble tea Launceston",
      "boba Launceston",
      "Taiwanese food Tasmania",
      "milk tea Launceston",
      "popcorn chicken Launceston",
    ],
    ogImage: figure(assets, "ogCard", `${site.name} — ${site.tagline}`),
  });
}

async function seedHomePage(assets: AssetMap) {
  log("Home page");
  // scene -> photo, the indirection that used to live in src/app/page.tsx.
  // Resolved once here; the panel carries its own image from now on.
  const scenePhotos = {
    ingredients: "whyIngredients",
    snacks: "whySnacks",
    interior: "whyCommunity",
  } as const;

  await upsertSingleton("homePage", "homePage", {
    hero: {
      headline: hero.headline,
      headlineEditorial: hero.headlineEditorial,
      body: hero.body,
      image: figure(assets, "heroCups", media.heroCups.alt),
    },
    whySection: {
      heading: "Why Boba House?",
      panels: whyBobaHouse.map((panel) => ({
        _type: "storyPanel",
        _key: panel.scene,
        icon: panel.icon,
        title: panel.title,
        body: panel.body,
        image: figure(
          assets,
          scenePhotos[panel.scene],
          media[scenePhotos[panel.scene]].alt,
        ),
        imageSide: panel.side,
      })),
    },
    gallery: {
      _type: "galleryBlock",
      heading: gallery.heading,
      subheading: gallery.subheading,
      feature: figure(assets, "galleryFeature", media.galleryFeature.alt),
      featureCaption: gallery.featureCaption,
      supporting: [
        { ...figure(assets, "gallerySnacks", media.gallerySnacks.alt), _key: "snacks" },
        { ...figure(assets, "galleryInterior", media.galleryInterior.alt), _key: "interior" },
      ],
    },
    values: values.map((value) => ({
      _type: "iconFeature",
      _key: value.icon,
      icon: value.icon,
      title: value.title,
      body: value.body,
    })),
    visit: {
      heading: visit.heading,
      ctaLabel: visit.ctaLabel,
      locationLabel: "Our Location",
      hoursLabel: "Opening Hours",
      contactLabel: "Contact Us",
    },
    breadcrumbLabel: "Home",
  });
}

async function seedOrdersPage(assets: AssetMap) {
  log("Orders page");
  await upsertSingleton("ordersPage", "ordersPage", {
    hero: {
      headline: ordersHero.headline,
      headlineAccent: ordersHero.headlineAccent,
      body: ordersHero.body,
      image: figure(assets, "ordersCounter", media.ordersCounter.alt),
    },
    uberEatsSection: {
      eyebrow: uberEatsSteps.eyebrow,
      heading: uberEatsSteps.heading,
      steps: uberEatsSteps.steps.map((step, index) => ({
        _type: "orderStep",
        _key: `step-${index + 1}`,
        title: step.title,
        body: step.body,
      })),
      ctaLabel: uberEatsSteps.ctaLabel,
    },
    hoursHeading: "Store Hours",
    callAhead: {
      heading: callAhead.heading,
      body: callAhead.body,
      ctaLabel: callAhead.ctaLabel,
    },
    freshness: {
      heading: freshnessPromise.heading,
      subheading: freshnessPromise.subheading,
      items: freshnessPromise.items.map((item) => ({
        _type: "iconFeature",
        _key: item.icon,
        icon: item.icon,
        title: item.title,
        body: item.body,
      })),
    },
    breadcrumbLabel: "How to Order",
    seo: {
      _type: "seo",
      title: "How to Order",
      description:
        "Order Boba House for delivery or pickup on Uber Eats, or call the shop and we'll have it waiting on the counter.",
    },
  });
}

async function seedMenuPage(assets: AssetMap, itemIds: Map<string, string>, categoryIds: Map<string, string>) {
  log("Menu page");
  await upsertSingleton("menuPage", "menuPage", {
    heading: "Menu",
    intro:
      "Everything is made after you order it, so the queue moves at the speed of the drinks. Prices are current on our Uber Eats storefront.",
    featuredSectionLabel: "Most Popular",
    featured: FEATURED.map((entry) => {
      const ref = itemIds.get(entry.slug);
      if (!ref) throw new Error(`Featured item "${entry.slug}" is not in the menu.`);
      return {
        _type: "featuredMenuItem",
        _key: entry.slug,
        item: { _type: "reference", _ref: ref },
        image: figure(assets, entry.image, media[entry.image].alt),
      };
    }),
    categories: categories.map((category) => {
      const ref = categoryIds.get(category.id);
      if (!ref) throw new Error(`Category "${category.id}" was never created.`);
      return { _type: "reference", _key: category.id, _ref: ref };
    }),
    searchLabel: "Search the menu",
    searchPlaceholder: "Taro, popcorn chicken, grass jelly…",
    emptyState: {
      _type: "emptyState",
      heading: "Nothing matches “{query}”",
      body: "Try a flavour, or browse the categories above.",
      clearLabel: "Clear search",
    },
    breadcrumbLabel: "Menu",
    seo: {
      _type: "seo",
      title: "Menu",
      description:
        "Brewed teas, fruit teas, milk teas, smoothies, slushies, popping sodas and Taiwanese-style bites. Made to order in Launceston.",
    },
  });
}

// ── 5. Verify ───────────────────────────────────────────────────────────────

async function verify() {
  log("Verifying");
  const result = await client.fetch<{
    items: number;
    categories: number;
    singletons: number;
    itemsWithoutImage: number;
    unassignedItems: number;
    featuredResolvable: number;
    categoriesOnPage: number;
  }>(`{
    "items": count(*[_type == "menuItem"]),
    "categories": count(*[_type == "menuCategory"]),
    "singletons": count(*[_id in ["siteSettings", "homePage", "menuPage", "ordersPage"]]),
    "itemsWithoutImage": count(*[_type == "menuItem" && !defined(image.asset)]),
    "unassignedItems": count(*[_type == "menuItem" && !(_id in *[_type == "menuCategory"].items[]._ref)]),
    "featuredResolvable": count(*[_id == "menuPage"][0].featured[defined(@.item->_id)]),
    "categoriesOnPage": count(*[_id == "menuPage"][0].categories[defined(@->_id)])
  }`);

  const checks: [string, boolean, string][] = [
    ["menu items", result.items === allItems.length, `${result.items} / ${allItems.length}`],
    ["categories", result.categories === categories.length, `${result.categories} / ${categories.length}`],
    ["singletons", result.singletons === 4, `${result.singletons} / 4`],
    ["every item has an image", result.itemsWithoutImage === 0, `${result.itemsWithoutImage} missing`],
    ["no unassigned items", result.unassignedItems === 0, `${result.unassignedItems} orphaned`],
    ["featured resolve", result.featuredResolvable === FEATURED.length, `${result.featuredResolvable} / ${FEATURED.length}`],
    ["categories linked", result.categoriesOnPage === categories.length, `${result.categoriesOnPage} / ${categories.length}`],
  ];

  let failed = 0;
  for (const [label, ok, detail] of checks) {
    console.log(`  ${ok ? "✓" : "✗"} ${label.padEnd(26)} ${detail}`);
    if (!ok) failed += 1;
  }
  if (failed) {
    console.error(`\n${failed} check(s) failed.`);
    process.exit(1);
  }
  console.log("\nAll checks passed.");
}

// ── Run ─────────────────────────────────────────────────────────────────────

async function main() {
  console.log(
    `Seeding ${projectId}/${dataset}${DRY_RUN ? " (dry run)" : ""}${OVERWRITE ? " (overwrite)" : ""}`,
  );

  const assets = SKIP_ASSETS ? await loadExistingAssets() : await seedAssets();
  const itemIds = await seedMenuItems(assets);
  const categoryIds = await seedCategories(itemIds);
  await seedSiteSettings(assets);
  await seedHomePage(assets);
  await seedOrdersPage(assets);
  await seedMenuPage(assets, itemIds, categoryIds);

  if (DRY_RUN) {
    console.log("\nDry run complete. Nothing was written.");
    return;
  }
  await verify();
}

main().catch((error) => {
  console.error("\nSeed failed:", error instanceof Error ? error.message : error);
  process.exit(1);
});
