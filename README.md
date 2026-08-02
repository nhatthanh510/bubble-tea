# Boba House Launceston

Marketing site for Boba House — Landing, Menu, and How to Order — built from the Stitch project
*Boba House Launceston Website*.

`DESIGN.md` is the source of truth for the visual system. §8 lists every place this build
deliberately diverges from the Stitch mockup, and why.

## Running it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run lint
```

Next.js 16 (App Router) · React 19 · Tailwind v4 · TypeScript.

## Routes

| Route | Screen |
|---|---|
| `/` | Landing — hero, Why Boba House, Shop Gallery, values, Visit Our House |
| `/menu` | Menu — category rail, search, Most Popular, category listings |
| `/orders` | How to Order — Uber Eats steps, Store Hours, Freshness Promise |

## Where things live

```
src/app/globals.css      all design tokens (@theme). Tailwind v4 is CSS-first —
                         there is no tailwind.config.ts for theme values.
src/content/             all copy: site.ts, landing.ts, menu.ts, ordering.ts
src/lib/media.ts         every image slot, in one place
src/components/          shared chrome and UI primitives
```

Server Components by default. Only `mobile-nav`, `nav-link`, `reveal` and `menu-browser` are
`"use client"`, so the page bodies stay server-rendered.

## Imagery

Every visual is a raster file — WebP, with a JPEG of the same name beside it. Nothing is inline SVG.

```bash
npm run images     # rebuild everything below from assets/stitch/
```

`scripts/build-images.mjs` produces:

| Output | What |
|---|---|
| `public/images/<slot>.<hash>.webp` + `.jpg` | 12 photographs — hero, Why panels, gallery, Orders hero, 4 Most Popular cards |
| `public/images/menu/<id>.<hash>.webp` | one 320px photograph per menu item, all 64 |
| `public/og.jpg` | 1200×630 social card |
| `favicon.ico`, `favicon.png`, `apple-icon.png`, `icon-192/512.png` | icon set |

Sources are the Stitch-generated photographs staged in `assets/stitch/`. `scripts/lib/manifest.mjs`
maps every slot and every menu id to a source, a crop and a framing. There are 20 usable source
photos for 64 items, so a source is reused across a flavour family — each reuse slides a different
square window over the source, so no two thumbnails are identical. To improve coverage, add photos
to `assets/stitch/`, point the relevant ids at them, and re-run.

Two rules the mapping enforces, both learned the hard way:

- The five cups in the lineup shot have their **flavour names printed on them**, so those crops are
  locked to the flavour they actually show. Reusing them elsewhere mislabels the drink.
- `img05` is a **phone-app mockup**, not a photograph — status bar, back arrow and a `$100` price
  panel. Only the middle band is usable.

**Filenames are content-hashed.** Replacing a slot's artwork produces a new URL, so neither Next's
image optimiser nor the browser can serve stale bytes. `npm run images` rewrites
`src/lib/image-manifest.json`; `src/lib/media.ts` resolves slots through it and throws if the
pipeline has not been run. `public/images` is wiped each run, so old fingerprints never pile up.

The Visit card embeds a **live Google Map** (`src/components/store-map.tsx`) using the keyless
`output=embed` endpoint, with the generated still image underneath as a fallback for blocked
iframes. Set `NEXT_PUBLIC_GOOGLE_MAPS_KEY` to switch to the supported Maps Embed API.

## SEO

- Per-route `title`/`description`, canonical URLs, OpenGraph and Twitter `summary_large_image`
- `Restaurant` JSON-LD built from the same content modules the pages render — address, phone,
  opening hours, 4.6★/140 rating, and the full 7-section / 64-item menu; plus `BreadcrumbList`
  on every route and an `ItemList` of the best sellers on `/menu`
- `sitemap.xml`, `robots.txt` and `site.webmanifest` generated from `src/content/site.ts`

Set `NEXT_PUBLIC_SITE_URL` in the deploy environment — it drives `metadataBase`, OG URLs, the
sitemap and JSON-LD. It defaults to `https://www.bobahouse.com.au`.

## Menu data

`src/content/menu.ts` is the live Uber Eats menu — 64 items across 7 categories, transcribed from
the storefront's schema.org data on 2 Aug 2026. Item names are **verbatim**, including the
spellings the storefront carries ("Peach Olong Milk Tea", "Wintermelon Soda", lowercase
"lychee smoothie"). Prices are AUD in cents.

Store details in `src/content/site.ts` are verified against the same source: 155 Charles Street,
0481 816 454, Mon–Sat 10:00–17:00 and Sun 11:00–16:30.

Still a placeholder: `hello@bobahouse.com.au`, since the storefront publishes no email address.
The step copy in `src/content/ordering.ts` is written, not sourced — worth a read-through.
