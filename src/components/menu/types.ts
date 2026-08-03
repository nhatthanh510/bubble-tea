import type { ResolvedFigure } from "@/sanity/lib/image";

/* The shape the menu page hands to the client-side browser.
 *
 * Everything here is already resolved on the server: prices formatted, image
 * URLs built, and — importantly — every field used as an identifier
 * stega-cleaned. The browser turns these into DOM ids, `href="#…"` fragments
 * and `===` comparisons, all of which break on the invisible characters
 * Visual Editing injects. Display text keeps its stega payload so click-to-edit
 * still works on the words a visitor actually reads. */

export type MenuItemView = {
  /** Cleaned slug. Used as a React key only. */
  id: string;
  name: string;
  description: string;
  /** Pre-formatted, e.g. "$8.10". */
  price: string;
  /** Lowercased name + description, computed in GROQ so it is stega-free. */
  search: string;
  thumb: ResolvedFigure | null;
};

export type MenuCategoryView = {
  /** Cleaned slug. Becomes a section id and a rail anchor. */
  id: string;
  label: string;
  items: MenuItemView[];
};

export type FeaturedItemView = {
  id: string;
  name: string;
  description: string;
  price: string;
  search: string;
  image: ResolvedFigure | null;
};

export type MenuBrowserCopy = {
  searchLabel: string;
  searchPlaceholder: string;
  featuredSectionLabel: string;
  orderCtaLabel: string;
  uberEatsUrl: string;
  emptyState: {
    /** Contains a {query} token. */
    heading: string;
    body: string;
    clearLabel: string;
  };
};
