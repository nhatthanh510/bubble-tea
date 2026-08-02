/* ---------------------------------------------------------------------------
   Headings and structure transcribed from the Stitch "How to Order" screen.
   The step bodies are written copy, not sourced from Uber Eats — review them.
   Store hours and the phone number come from src/content/site.ts, which is
   verified against the live storefront.
--------------------------------------------------------------------------- */

export const ordersHero = {
  /* Stitch renders the second phrase in the accent colour. */
  headline: "How to get your",
  headlineAccent: "Boba Fix",
  body: "Boba House doesn't take direct online accounts. Order through Uber Eats for delivery, or call the shop and we'll have it waiting on the counter.",
} as const;

export const uberEatsSteps = {
  heading: "Order via Uber Eats",
  eyebrow: "Delivery & pickup",
  steps: [
    {
      title: "Open Boba House on Uber Eats",
      body: "Search for Boba House Launceston, or use the button below to jump straight to our storefront.",
    },
    {
      title: "Build your cup",
      body: "Choose from brewed teas, fruit teas, milk teas, smoothies, slushies and popping sodas, then set any options the item offers.",
    },
    {
      title: "Choose delivery or pickup",
      body: "Both run through the same storefront. Uber Eats shows the current wait before you confirm.",
    },
  ],
  ctaLabel: "Order on Uber Eats",
} as const;

export const callAhead = {
  heading: "Rather call?",
  body: "Ring the shop during trading hours and we'll take the order over the phone.",
  ctaLabel: "Call the shop",
} as const;

export const freshnessPromise = {
  heading: "The Freshness Promise",
  subheading: "Three rules we don't bend, whatever the queue looks like.",
  items: [
    {
      icon: "timer",
      title: "Made to Order",
      body: "Nothing is pre-poured. Your cup is shaken after you order it, never before.",
    },
    {
      icon: "sprout",
      title: "Peak Freshness",
      body: "Tea is brewed in small batches through the day and anything past four hours is tipped.",
    },
    {
      icon: "badge-check",
      title: "Checked Quality",
      body: "Every drink is tasted against the recipe card before the lid goes on.",
    },
  ],
} as const;
