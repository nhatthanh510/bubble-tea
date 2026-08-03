/* Moved out of src/content/menu.ts, which is on its way out. Prices stay
   integer cents end to end — the UI, the schema.org offers and the Studio
   preview all format from the same function, so they cannot disagree. */

export function formatPrice(cents: number) {
  return `$${(cents / 100).toFixed(2)}`;
}
