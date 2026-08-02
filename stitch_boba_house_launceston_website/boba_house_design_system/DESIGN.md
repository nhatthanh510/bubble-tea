---
name: Earth & Boba
colors:
  surface: '#fff8f6'
  surface-dim: '#dfd9d7'
  surface-bright: '#fff8f6'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f9f2f0'
  surface-container: '#f4ecea'
  surface-container-high: '#eee7e5'
  surface-container-highest: '#e8e1df'
  on-surface: '#1e1b1a'
  on-surface-variant: '#4f4441'
  inverse-surface: '#33302f'
  inverse-on-surface: '#f6efed'
  outline: '#817470'
  outline-variant: '#d3c3be'
  surface-tint: '#725950'
  primary: '#110402'
  on-primary: '#ffffff'
  primary-container: '#2d1b14'
  on-primary-container: '#9d8177'
  inverse-primary: '#e0c0b4'
  secondary: '#6e5b44'
  on-secondary: '#ffffff'
  secondary-container: '#f8dfc0'
  on-secondary-container: '#746149'
  tertiary: '#050900'
  on-tertiary: '#ffffff'
  tertiary-container: '#1a2300'
  on-tertiary-container: '#7e8e50'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#fddbd0'
  primary-fixed-dim: '#e0c0b4'
  on-primary-fixed: '#291710'
  on-primary-fixed-variant: '#584239'
  secondary-fixed: '#f8dfc0'
  secondary-fixed-dim: '#dbc3a6'
  on-secondary-fixed: '#261907'
  on-secondary-fixed-variant: '#54442e'
  tertiary-fixed: '#d9eaa3'
  tertiary-fixed-dim: '#bdce89'
  on-tertiary-fixed: '#161f00'
  on-tertiary-fixed-variant: '#3e4c16'
  background: '#fff8f6'
  on-background: '#1e1b1a'
  surface-variant: '#e8e1df'
  surface-cream: '#fff8f6'
  on-surface-subtle: '#4f4441'
  outline-warm: '#d3c3be'
  shadow-tint: rgba(114, 89, 80, 0.1)
typography:
  display-lg:
    fontFamily: Quicksand
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Quicksand
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-lg-mobile:
    fontFamily: Quicksand
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
  headline-md:
    fontFamily: Quicksand
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  base: 8px
  gutter: 16px
  container-padding-mobile: 20px
  container-padding-desktop: 64px
  section-gap: 48px
---

## Brand & Style
The brand personality is **warm, organic, and welcoming**, blending the artisanal nature of hand-crafted beverages with a modern, approachable aesthetic. It targets a lifestyle-conscious audience seeking comfort and refreshment. 

The design style is **Modern Tactile**, characterized by soft, pill-shaped geometries, organic color palettes (earth tones), and subtle depth through tinted shadows. It avoids the clinical feel of pure minimalism by using rounded typography and high-contrast tonal layering to create a sense of friendly professionalism.

## Colors
The palette is rooted in **deep espresso browns** (Primary) and **creamy oats** (Secondary), with a **muted matcha green** (Tertiary) used for specific accents and "must-try" callouts. 

- **Primary:** Used for high-impact text, headers, and the primary "Call to Action" floating bar.
- **Secondary:** Employed for container backgrounds, chip states, and decorative badges to maintain a soft contrast.
- **Surface:** A warm off-white "cream" is used for the background to reduce eye strain and feel more organic than pure white.
- **Feedback:** Standard error reds are muted to stay within the warm spectrum.

## Typography
The system uses a two-font approach. **Quicksand** provides a rounded, friendly geometric look for displays and headers, reinforcing the "boba" shape language. **Plus Jakarta Sans** is used for body copy and labels, offering superior legibility with a contemporary, soft edge. 

Headers use bold weights to establish a clear hierarchy against the softer body text. Letter spacing is increased slightly for uppercase labels to improve scanability in navigation and buttons.

## Layout & Spacing
The system utilizes a **Fixed Grid** with responsive side margins. 
- **Desktop:** A maximum content width of 1280px (7xl) with 64px horizontal padding.
- **Mobile:** Fluid width with 20px horizontal padding.
- **Rhythm:** An 8px base unit drives all spacing. Vertical rhythm is established through a 48px gap between major sections and 16px (gutter) for internal grid elements. 
- **Sticky Elements:** The navigation and category filters use `backdrop-blur` and `sticky` positioning to maintain context during long scrolls.

## Elevation & Depth
Depth is created through **Tonal Layering** and **Ambient Shadows**. 

1. **Surfaces:** Most content sits on `surface-container-lowest` (pure white) cards against a `surface` (cream) background.
2. **Shadows:** Use a "Boba Shadow" style — low-opacity, diffused, and tinted with the primary brown hue (`rgba(114, 89, 80, 0.1)`). Shadows should expand slightly on hover to indicate interactivity.
3. **Glassmorphism:** Navigation and filter bars use a 90% opacity surface with a `backdrop-blur-md` to maintain a sense of space while keeping controls accessible.

## Shapes
The shape language is defined by **High Roundedness (Pill-shaped)**.
- **Standard Cards:** Use 1rem (`rounded-lg` in this system) for a friendly, approachable container.
- **Interactive Elements:** Buttons, chips, and badges use the "Full" or "Pill" (3rem/9999px) setting to evoke the roundness of boba pearls.
- **Images:** Aspect ratios are strictly 1:1 (square) for menu items, with 1rem corner radii to match the container.

## Components
- **Buttons:** Primary buttons are pill-shaped, using `primary` color with `on-primary` text. Hover states should include a slight scale-up (105%).
- **Chips (Category Filters):** Use `secondary-container` backgrounds. Active states transition to `primary` background with `on-primary` text.
- **Cards (Menu Items):** A composite component with a 1:1 image, `label-sm` badge overlay, `headline-md` title, and `body-md` description. They use the "Boba Shadow" and a subtle transform on hover.
- **Floating CTA Bar:** A high-elevation, pill-shaped container fixed to the bottom of the viewport. It combines a telephone icon, two-line text (label-sm + label-lg), and a contrast-inverted button.
- **Badges:** Small pill-shaped overlays for "Best Seller" or "Must Try," using `secondary` or `tertiary` container colors respectively.