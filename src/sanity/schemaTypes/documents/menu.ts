import { PackageIcon } from "@sanity/icons/Package";
import { TagIcon } from "@sanity/icons/Tag";
import { defineField, defineType } from "sanity";
import { formatPrice } from "@/lib/price";

/* The two repeatable types. Everything else in the model is a singleton.

   Ordering lives on the parent's array (menuCategory.items, menuPage.categories)
   rather than a rank field on the document: with 7 categories and at most 15
   items each, drag-and-drop is the whole feature and there is no rank
   arithmetic to get wrong. The cost is that a newly created item is invisible
   until it is added to a category — hence the "Unassigned items" list in the
   Studio structure, which is not optional polish. */

export const menuItem = defineType({
  name: "menuItem",
  title: "Menu item",
  type: "document",
  icon: PackageIcon,
  fields: [
    defineField({
      name: "name",
      type: "string",
      description:
        "Spelled exactly as it appears on the Uber Eats storefront, quirks included — the two menus should read identically.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      type: "slug",
      description: "Used in links and anchors. Rarely needs changing.",
      options: { source: "name", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "description",
      type: "text",
      rows: 2,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "priceCents",
      title: "Price (in cents)",
      type: "number",
      description: "810 means $8.10. Whole cents, no decimal point.",
      validation: (rule) =>
        rule
          .required()
          .integer()
          .positive()
          .max(10000)
          .warning("That is over $100 — did you mean cents?"),
    }),
    defineField({ name: "image", title: "Thumbnail", type: "figure" }),
  ],
  preview: {
    select: { title: "name", priceCents: "priceCents", media: "image" },
    // Editors enter cents but should never have to read them.
    prepare: ({ title, priceCents, media }) => ({
      title,
      subtitle: typeof priceCents === "number" ? formatPrice(priceCents) : "No price",
      media,
    }),
  },
});

export const menuCategory = defineType({
  name: "menuCategory",
  title: "Menu category",
  type: "document",
  icon: TagIcon,
  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      type: "slug",
      description: "Used as the anchor the menu rail jumps to.",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "items",
      type: "array",
      of: [{ type: "reference", to: [{ type: "menuItem" }] }],
      description: "Drag to reorder. Items not listed here do not appear on the site.",
      validation: (rule) => rule.required().min(1).unique(),
    }),
  ],
  preview: {
    select: { title: "title", items: "items" },
    prepare: ({ title, items }) => ({
      title,
      subtitle: `${items?.length ?? 0} items`,
    }),
  },
});
