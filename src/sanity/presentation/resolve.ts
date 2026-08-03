import { defineLocations, type PresentationPluginOptions } from "sanity/presentation";

/* Tells Presentation which URL each document appears on, so an editor opening
   a document gets a "used on" link and the right page loads in the preview
   pane.

   menuItem and menuCategory both resolve to /menu: they have no page of their
   own, they are rows on the menu page. */

export const resolve: PresentationPluginOptions["resolve"] = {
  locations: {
    homePage: defineLocations({
      locations: [{ title: "Home", href: "/" }],
    }),
    menuPage: defineLocations({
      locations: [{ title: "Menu", href: "/menu" }],
    }),
    ordersPage: defineLocations({
      locations: [{ title: "How to Order", href: "/orders" }],
    }),
    siteSettings: defineLocations({
      locations: [
        { title: "Home", href: "/" },
        { title: "Menu", href: "/menu" },
        { title: "How to Order", href: "/orders" },
      ],
    }),
    menuCategory: defineLocations({
      select: { title: "title" },
      resolve: (doc) => ({
        locations: [{ title: doc?.title ?? "Menu", href: "/menu" }],
      }),
    }),
    menuItem: defineLocations({
      select: { title: "name" },
      resolve: (doc) => ({
        locations: [{ title: doc?.title ?? "Menu", href: "/menu" }],
      }),
    }),
  },
};
