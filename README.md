# Boba House Launceston

Marketing site for Boba House — Landing, Menu, and How to Order — built from the Stitch project
*Boba House Launceston Website*.

`DESIGN.md` is the source of truth for the visual system. §8 lists every place this build
deliberately diverges from the Stitch mockup, and why.

## Running it

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build
pnpm lint
```

Next.js 16 (App Router) · React 19 · Tailwind v4 · TypeScript · Sanity.

**pnpm, not npm** — `packageManager` pins it. Node **22.12+** is required (`sanity@6` declares it);
Node 20 fails at install, not at build, which is easy to misdiagnose. pnpm's isolated
`node_modules` is deliberate: it does not hoist transitive dependencies, so a package must be
declared to be importable. `pnpm.onlyBuiltDependencies` allowlists the three packages permitted to
run install scripts, since pnpm 10 blocks them by default.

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
src/sanity/              schema, queries, client, Studio structure
sanity.config.ts         embedded Studio config (basePath /studio)
src/components/          shared chrome and UI primitives
```

Server Components by default. Only `mobile-nav`, `nav-link`, `reveal` and `menu-browser` are
`"use client"`, so the page bodies stay server-rendered.

The app is split into two route groups because Sanity Studio needs its own `<html>`/`<body>` and
cannot render inside the site chrome: `src/app/(site)/` holds the three pages and the layout with
header/footer/sticky bar, `src/app/(studio)/` holds a bare root layout and the Studio. Navigating
between them is a full page load, so never link to `/studio` with `<Link>` — use a plain `<a>`.

## Content

All copy, the menu and every photograph live in Sanity. The Studio is embedded at **`/studio`**.

```bash
pnpm typegen    # after ANY query change — embedded Studios get no watch mode
```

Environment (`.env.local`, gitignored):

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` / `_DATASET` / `_API_VERSION` | connection |
| `SANITY_API_READ_TOKEN` | Viewer. Draft mode and Presentation only |

Document types: `siteSettings`, `homePage`, `menuPage`, `ordersPage` (singletons, fixed `_id`s)
plus `menuCategory` and `menuItem`.

**Rendering is static prerender with time-based ISR**, not the Live Content API. `<SanityLive>`,
`<VisualEditing>` and the exit-draft badge render *only* in draft mode — Sanity's own Next 16
advisory documents `SanityLive` causing ~4× (worst case 7–10×) request amplification when rendered
site-wide. Editors lose nothing: Presentation turns draft mode on.

There is **no revalidation webhook**. Each page carries `revalidate = 3600`, so a published edit
goes live within the hour rather than on publish. Editors who need to see a change immediately can
view it in Presentation, or you can redeploy. If instant propagation is ever wanted, the missing
piece is a route handler calling `revalidatePath` behind a signed Sanity webhook.

**Stega gotcha.** Visual Editing injects invisible characters into strings. Anything used as an
identifier must be `stegaClean`'d — menu section ids become DOM ids, `href="#…"` fragments and
`===` comparisons. `siteSettings` is fetched with stega off entirely, since it is almost all keys
and URLs. Display text keeps its payload so click-to-edit works.

## Imagery

Every photograph is a Sanity asset, served from `cdn.sanity.io`. Upload and crop them in the
Studio; there is no build step for content imagery.

Images render through `src/components/sanity-image.tsx`, which wraps `next-sanity/image`. Its
loader emits Sanity CDN URLs directly and **bypasses `/_next/image`** — Sanity has already resized
and re-encoded the bytes, so running them through Next's optimiser as well would pay for the same
work twice. The loader rescales a full-size `src` per srcset entry
(`w=1440&h=810&fit=crop` → `w=640&h=360&fit=crop`), so the **hotspot** an editor drags in the
Studio is honoured at every breakpoint. That replaced a pipeline of hand-coded pixel crop windows.

Blur-up placeholders come from Sanity's LQIP, and are applied only to the large images. Each LQIP
is ~550 bytes; adding them to all 64 menu thumbnails would cost ~35KB for 64px squares that paint
instantly.

The only images still built locally are app-shell chrome, which belongs to the brand mark rather
than to content:

```bash
pnpm icons      # scripts/build-icons.mjs
```

| Output | What |
|---|---|
| `favicon.ico`, `favicon.png`, `apple-icon.png`, `icon-192/512.png` | icon set, drawn from an inline SVG |

`src/app/favicon.ico` has to live at the top level of `app/` for the file convention to find it.
`public/og.jpg` is still served as the fallback social card when no image is set in Sanity, but it
is now a committed static file rather than something generated.

`assets/stitch/` keeps the original full-resolution photography. Nothing in the build reads it —
it is an archive, and the place to go if you want to re-upload an original to Sanity for a better
hotspot than the pre-cropped derivative that was imported.

The Visit card embeds a **live Google Map** (`src/components/store-map.tsx`) using the keyless
`output=embed` endpoint, with a still image from Sanity underneath as a fallback for blocked
iframes. Set `NEXT_PUBLIC_GOOGLE_MAPS_KEY` to switch to the supported Maps Embed API.

## SEO

- Per-route `title`/`description`, canonical URLs, OpenGraph and Twitter `summary_large_image`
- `Restaurant` JSON-LD built from the same fetched data the pages render — address, phone,
  opening hours, 4.6★/140 rating, and the full 7-section / 64-item menu; plus `BreadcrumbList`
  on every route and an `ItemList` of the best sellers on `/menu`. Every JSON-LD and metadata
  fetch passes `stega: false` — invisible click-to-edit characters in `<head>` are read as data
- `site.webmanifest` reads from Sanity; `sitemap.xml` and `robots.txt` deliberately do not

Set `NEXT_PUBLIC_SITE_URL` in the deploy environment — it drives `metadataBase`, OG URLs, the
sitemap and JSON-LD. It defaults to `https://www.bobahouse.com.au`.

## Menu data

The menu lives in Sanity: 64 `menuItem` documents across 7 `menuCategory` documents, originally
transcribed from the Uber Eats storefront's schema.org data on 2 Aug 2026. Item names are
**verbatim**, including the spellings the storefront carries ("Peach Olong Milk Tea",
"Wintermelon Soda", lowercase "lychee smoothie"). Do not "fix" them — the two menus should read
identically. Prices are AUD **in cents** (810 = $8.10), end to end: the UI, the schema.org offers
and the Studio preview all format from `src/lib/price.ts`.

Ordering lives on the parent's array — `menuCategory.items` and `menuPage.categories` — so an item
not referenced by any category never renders. The Studio has an **Unassigned items** list for
exactly that.

Store details on `siteSettings` are verified against the same source: 155 Charles Street,
0481 816 454, Mon–Sat 10:00–17:00 and Sun 11:00–16:30. Opening hours are stored structured
(days/opens/closes) and formatted for display, not the other way round, so a typo in visible text
cannot corrupt the schema.org markup.

Still a placeholder: `hello@bobahouse.com.au`, since the storefront publishes no email address.
The Uber Eats step copy on `ordersPage` is written, not sourced — worth a read-through.
