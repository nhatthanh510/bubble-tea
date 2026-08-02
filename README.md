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
src/lib/images.ts        every image slot, in one place
src/components/          shared chrome and UI primitives
```

Server Components by default. Only `mobile-nav`, `nav-link`, `reveal` and `menu-browser` are
`"use client"`, so the page bodies stay server-rendered.

## Imagery

There are no photographs and no `<img>` elements anywhere. The Uber Eats storefront carries no
per-item photography, so every visual is vector artwork generated in `src/lib/artwork.tsx`:

- **Drinks** are drawn from the item's own name. `paletteFor()` matches a flavour keyword to a
  liquid, base, cap and garnish colour, so Taro Milk Tea renders purple with pearls and Kiwi Soda
  renders green with bubbles. Add a flavour by adding one row to the `FLAVOURS` table.
- **Vessels** come from the category: milk teas get a lidded cup with pearls, brewed teas a clear
  glass, sodas a bubbled glass, smoothies and slushies a domed cup with ice.
- **Snacks** pick a variant from the name — bites, cutlet, nuggets, calamari, flathead.
- **Scenes** (`CupRowScene`, `IngredientsScene`, `SnackScene`, `InteriorScene`, `CounterScene`,
  `MapArt`) cover the hero, the Why panels, the gallery and the Visit card.

All of it is pure SVG in server components: no network requests, no image optimiser, no layout
shift, and it scales cleanly to any container. Swapping in real photography later means replacing
the artwork components at their call sites.

## Menu data

`src/content/menu.ts` is the live Uber Eats menu — 64 items across 7 categories, transcribed from
the storefront's schema.org data on 2 Aug 2026. Item names are **verbatim**, including the
spellings the storefront carries ("Peach Olong Milk Tea", "Wintermelon Soda", lowercase
"lychee smoothie"). Prices are AUD in cents.

Store details in `src/content/site.ts` are verified against the same source: 155 Charles Street,
0481 816 454, Mon–Sat 10:00–17:00 and Sun 11:00–16:30.

Still a placeholder: `hello@bobahouse.com.au`, since the storefront publishes no email address.
The step copy in `src/content/ordering.ts` is written, not sourced — worth a read-through.
