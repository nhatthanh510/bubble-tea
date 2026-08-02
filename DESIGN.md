# Design System: Boba House Launceston

Source of truth for every screen in this project. Derived from the Stitch project
*Boba House Launceston Website* (`stitch.withgoogle.com/projects/11981836224616999380`) and
calibrated against the `stitch-design-taste` directives. When Stitch and this document disagree,
**this document wins** — §8 records every deliberate divergence.

---

## 1. Visual Theme & Atmosphere

A warm, hand-made corner shop rendered with gallery discipline. The surface is blush-tinted cream
rather than white — the whole page reads as if lit through a north-facing window onto pale timber.
Type is confident and geometric, never shouty; hierarchy comes from weight and colour, not scale
inflation. Photography does the emotional work, so the chrome around it stays quiet: generous
negative space, hairline structure, no boxes drawn where air will do.

The feeling is *artisanal, not rustic* — a Tasmanian tea house that takes its craft seriously and
declines to decorate.

- **Density: 4** — Daily App Balanced. Breathing room between sections, tight rhythm within them.
- **Variance: 6** — Offset Asymmetric. Split heroes, zig-zag content, staggered rows. Nothing centred
  that could be left-aligned.
- **Motion: 5** — Fluid CSS. Springs and cascade reveals; no cinematic choreography, no parallax.

---

## 2. Colour Palette & Roles

Values are taken verbatim from the exported Stitch system, *Earth & Boba*
(`stitch_boba_house_launceston_website/boba_house_design_system/DESIGN.md`). Stitch's own token
name is given in brackets so the two can be diffed.

- **Canvas** (`#FFF8F6`) — Primary page background. Warm cream, chosen over pure white to feel organic. [surface]
- **Band** (`#F4ECEA`) — Alternating section background; vertical rhythm without borders. [surface-container]
- **Band Soft** (`#F9F2F0`) — The lighter of the two tonal bands, for nested panels. [surface-container-low]
- **Card** (`#FFFFFF`) — Elevated surfaces only: the Visit card, menu cards, the sticky order bar. [surface-container-lowest]
- **Ink** (`#1E1B1A`) — Primary text, headlines, and the primary button fill. [on-surface]
- **Cocoa** (`#4F4441`) — Body copy, descriptions, metadata. Never below 16px. [on-surface-variant]
- **Mocha** (`#6E5B44`) — Tertiary actions (`Get Directions`), the hero's editorial italic line, chips. [secondary]
- **Caramel Tint** (`#F8DFC0`) — Icon medallions, badge fills, hover washes. A tint, not an accent. [secondary-container]
- **Caramel** (`#C08B4E`) — **The single accent.** Links, focus rings, active nav underline, price
  emphasis, the accented phrase in "How to get your *Boba Fix*". Saturation 47%, under the 80% ceiling.
- **Hairline** (`#D3C3BE`) — 1px structural rules, card borders, divider tops. [outline-variant]

**Constraints**
- One accent. Caramel is it. Stitch's sage tertiary (`#D9EAA3`) is deliberately unused — see §8 #4.
- Pure black (`#000000`) is banned. Ink is the floor. (Stitch's `primary` is `#110402`; Ink is used
  in its place so text and fills share one value.)
- The palette is uniformly warm. No cool greys, no slate, no blue-tinged shadow.
- Shadows follow Stitch's "Boba Shadow": low-opacity, diffused, tinted with the primary brown —
  `0 12px 32px -18px rgba(114, 89, 80, 0.32)`. Never neutral grey, never a glow.

---

## 3. Typography Rules

- **Display — `Quicksand`** (500/600/700). The rounded geometric face Stitch specifies; its soft
  terminals echo the shape language of a boba pearl. Tracking `-0.02em` at display sizes, `-0.01em`
  at section headings. Hierarchy through weight, not size.
- **Body — `Plus Jakarta Sans`** (400/500/600). Leading `1.65`, measure capped at `65ch`, colour Cocoa.
- **Mono — `Geist Mono`** (400/500). Prices, opening hours, phone numbers, addresses. Tabular alignment
  in menu rows so the price column reads as a column.
- **Editorial — `Instrument Serif`, italic only.** Exactly one role: the hero's second headline line
  ("*The Perfect Pair*") and the equivalent line on the Orders page. Never for body, never upright.

**Scale** — fluid, `clamp()` throughout:

| Role | Size |
|---|---|
| Display | `clamp(2.5rem, 1.6rem + 4.2vw, 4.5rem)` |
| Section heading | `clamp(1.75rem, 1.3rem + 2vw, 2.75rem)` |
| Card title | `clamp(1.125rem, 1rem + 0.5vw, 1.375rem)` |
| Body | `1rem` – `1.0625rem` |
| Meta / eyebrow | `0.875rem` (14px floor), uppercase, `0.08em` tracking |

**Banned**
- `Inter`, and system-stack fallbacks used as the actual design choice.
- All generic serifs — `Times New Roman`, `Georgia`, `Garamond`, `Palatino`.
- Gradient text on headlines.
- Any font size below `14px`, anywhere.

---

## 4. Component Stylings

**Buttons** — Pill (`border-radius: 9999px`), height `48px` minimum, horizontal padding `1.5rem`.
Flat fills, no outer glow, no custom cursor. `:active` translates `1px` down for tactile push.
Three variants only:
- *Primary* — Espresso Ink fill, Blush Canvas label. One per viewport region.
- *Outline* — transparent fill, Hairline border, Espresso Ink label; Caramel Tint wash on hover.
- *Mocha* — Mocha fill, Card White label. Reserved for `Get Directions`.

**Cards** — `border-radius: 1.5rem` (24px), Card White fill, Hairline border, blush-tinted shadow.
Used only where elevation communicates hierarchy: Visit Our House, Most Popular, the sticky bar.
Menu list rows are **not** cards — they are border-top divided rows on the canvas.

**Icon medallions** — `56px` circle, Caramel Tint fill, `24px` Mocha stroke icon inside. Outline icons
only (lucide), stroke width `1.75`.

**Inputs** — Label above, `48px` tall, `border-radius: 0.75rem`, Hairline border, Card White fill.
Focus: `2px` Caramel ring with `2px` offset. Helper text below in Cocoa Muted, error text below in a
darkened Caramel. No floating labels, no placeholder-as-label.

**Loading** — Skeleton blocks matching the real element's exact dimensions and radius, shimmering via
a Caramel Tint sweep. Circular spinners are banned.

**Empty states** — A composed block: icon medallion, one-line explanation, one action. Never bare "No results".

**Error states** — Inline, adjacent to the thing that failed, in text. No toasts for form errors.

**Image treatment** — `border-radius: 1.5rem`, explicit aspect ratio on every slot so nothing reflows.
Caption chips sit *inside* the image's bottom-left padding box, never overlapping subject matter,
with a Card White pill behind them.

**Imagery** — raster only, WebP with a JPEG beside it, built by `npm run images` (§9). The hero,
Why panels, gallery, Orders hero and the four Most Popular cards use the Stitch-generated
photography staged in `assets/stitch/`. Menu rows that have no photograph fall back to a
flavour-accurate thumbnail rendered from `scripts/lib/drink-svg.mjs` — drinks are coloured from
their real flavour and given the vessel their category implies, so the thumbnail is information,
not decoration. No `<img>` without an explicit `width`/`height`; every slot carries a `bg-band`
placeholder so nothing flashes white while decoding.

---

## 5. Layout Principles

- CSS Grid for all multi-column structure. No flexbox percentage arithmetic, no `calc()` width hacks.
- Page container: `max-width: 1280px` (Stitch's 7xl), centred, gutter `clamp(1.25rem, 4vw, 4rem)` —
  20px at mobile, 64px at desktop, matching the export.
- 8px base unit drives all spacing. Section rhythm: vertical padding `clamp(3rem, 6vw, 5.5rem)`,
  alternating Canvas / Band.
- Radii: `0.5rem` fields, `1rem` cards, `1.5rem` large panels, full pill on every button and chip.
- Section headings are **left-aligned** with a short Caramel rule beneath. Not centred.
- Hero is an asymmetric split — copy column narrower than the image column on desktop; on mobile it
  becomes a single stacked column with the image first.
- **No overlapping elements.** Every element owns its own spatial zone. No absolutely-positioned text
  over photography except the mobile hero, which is a deliberate, contained treatment with a scrim.
- Full-height regions use `min-h-[100dvh]`. `h-screen` is banned — it jumps on iOS Safari.
- Three equal columns in a row is banned. Use 2-column zig-zag, an offset stagger, or a scroll rail.

**Responsive**
- Below `768px` every multi-column layout collapses to one column. No exceptions.
- Horizontal page overflow at any width is a build failure, not a polish item.
- Touch targets `44px` minimum, including the menu row `+` buttons and footer social buttons.
- Desktop horizontal nav collapses to a sheet menu with a labelled trigger.
- The sticky order bar respects `env(safe-area-inset-bottom)` and never covers a footer action.

---

## 6. Motion & Interaction

- **Spring default** — `stiffness: 100, damping: 20`. Expressed in CSS as
  `cubic-bezier(0.22, 1, 0.36, 1)` over `520ms`. No linear easing anywhere.
- **Staggered reveal** — sections and lists fade up `16px` on intersection, `70ms` cascade per index.
  Lists never mount all at once.
- **Perpetual micro-loop** — the hero image drifts `±6px` vertically on an `8s` ease-in-out loop. One
  loop on the page; more would read as noise.
- **Hover** — cards lift `-2px` and deepen their shadow; images scale `1.03` inside a clipped frame.
- **Performance** — animate `transform` and `opacity` only. Never `top`, `left`, `width`, `height`.
  Animated nodes are isolated client components so the page bodies stay server-rendered.
- **`prefers-reduced-motion: reduce`** — all reveals resolve instantly to their final state, the hero
  loop stops, hover transforms drop to colour-only changes.

---

## 7. Anti-Patterns (Banned)

- No emojis, in UI or copy.
- No `Inter`; no generic serif; no font under 14px.
- No pure black `#000000`.
- No neon, glow, or coloured outer shadows.
- No oversaturated accents; no second accent alongside Caramel.
- No gradient text on headlines.
- No custom mouse cursors.
- No overlapping elements outside the one scrimmed mobile hero.
- No three-equal-column card rows.
- No centred hero, no centred section headings.
- No filler UI text: "Scroll to explore", "Swipe down", scroll arrows, bouncing chevrons.
- No circular loading spinners.
- No generic placeholder names ("John Doe", "Acme", "Nexus").
- No fake round metrics ("99.99%", "50% faster").
- No AI copywriting clichés: "Elevate", "Seamless", "Unleash", "Next-Gen", "Discover the difference".
- No broken remote image links — every slot resolves through `src/lib/images.ts`.

---

## 8. Deliberate Divergences from the Stitch Mockup

Recorded so they are visible and reversible.

| # | Stitch | This system | Rationale |
|---|---|---|---|
| 1 | "Why Boba House?" as 3 equal columns | 2-column zig-zag, text and image alternating sides | §7 bans 3-equal-column rows |
| 2 | Values row as 3 equal columns | Asymmetric offset row on border-top dividers | Same ban; a different treatment so the page does not repeat itself |
| 3 | Centred section headings with a centred rule | Left-aligned heading, rule beneath | Variance 6 — §5 |
| 4 | Sage-green badge **and** caramel = two accents | Caramel Tint badge only | §2 allows exactly one accent |
| 5 | Plain hero headline | ~~Inline photo set at type height inside the headline~~ — **reverted**, headline is plain | Tried the signature inline-image technique; it pushed "& Bites:" onto its own line at most widths, giving three ragged lines. Two clean lines won |
| 6 | `© 2024` | Current year | Stale copyright |

Retained from Stitch because they are content decisions, not design ones: the `(03) 63XX XXXX`
phone placeholder, `hello@bobahouse.com.au`, and the Uber Eats destination URL.
