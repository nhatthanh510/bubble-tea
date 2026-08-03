import { CogIcon } from "@sanity/icons/Cog";
import { defineField, defineType } from "sanity";

/* Singleton (_id: "siteSettings").

   Everything shared across all three routes lives here: it is exactly the set
   of values the layout, header, footer, sticky order bar, mobile nav, store map
   and web manifest all read. Splitting it would make every one of those do a
   second fetch for no editorial benefit. */

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  icon: CogIcon,
  groups: [
    { name: "brand", title: "Brand", default: true },
    { name: "store", title: "Store details" },
    { name: "navigation", title: "Navigation" },
    { name: "labels", title: "Button labels" },
    { name: "seo", title: "Search & social" },
  ],
  fields: [
    defineField({
      name: "name",
      title: "Business name",
      type: "string",
      group: "brand",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "tagline",
      type: "string",
      group: "brand",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "description",
      type: "text",
      rows: 3,
      group: "brand",
      description: "One sentence. Used as the default meta description.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "provenance",
      title: "Provenance badge",
      type: "string",
      group: "brand",
      description: 'The small pill above the hero, e.g. "Tasmanian Owned & Operated".',
    }),
    defineField({
      name: "colophon",
      type: "string",
      group: "brand",
      description: "The credit line in the footer.",
    }),
    defineField({
      name: "copyrightLine",
      title: "Copyright line",
      type: "string",
      group: "brand",
      description:
        "Use {year} for the current year and {name} for the business name.",
      initialValue: "© {year} {name} Artisanal Brews",
    }),
    defineField({
      name: "priceRange",
      type: "string",
      group: "brand",
      options: {
        list: [
          { title: "$ — inexpensive", value: "$" },
          { title: "$$ — moderate", value: "$$" },
          { title: "$$$ — pricey", value: "$$$" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "cuisine",
      title: "Cuisine tags",
      type: "array",
      of: [{ type: "string" }],
      group: "brand",
      description: "Used in search-engine markup.",
      options: { layout: "tags" },
      validation: (rule) => rule.unique(),
    }),
    defineField({
      name: "rating",
      type: "aggregateRating",
      group: "brand",
    }),

    defineField({
      name: "contact",
      type: "contactDetails",
      group: "store",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "address",
      type: "postalAddress",
      group: "store",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "openingHours",
      title: "Opening hours",
      type: "array",
      of: [{ type: "openingHoursRow" }],
      group: "store",
      validation: (rule) =>
        rule
          .required()
          .min(1)
          // A day in two rows produces contradictory markup, and the displayed
          // hours become ambiguous. Cheaper to prevent than to explain.
          .custom((rows) => {
            const seen = new Set<string>();
            for (const row of (rows ?? []) as { days?: string[] }[]) {
              for (const day of row.days ?? []) {
                if (seen.has(day)) return `${day} appears in more than one row.`;
                seen.add(day);
              }
            }
            return true;
          }),
    }),

    defineField({
      name: "navLinks",
      title: "Header navigation",
      type: "array",
      of: [{ type: "navLink" }],
      group: "navigation",
      validation: (rule) => rule.required().min(1).max(6),
    }),
    defineField({
      name: "externalLinks",
      title: "Find us elsewhere",
      type: "array",
      of: [{ type: "externalLink" }],
      group: "navigation",
      validation: (rule) =>
        rule
          .required()
          .min(1)
          // The key selects both the icon and the pill styling, so two links
          // sharing one key would render as visual duplicates.
          .custom((links) => {
            const seen = new Set<string>();
            for (const link of (links ?? []) as { key?: string }[]) {
              if (!link.key) continue;
              if (seen.has(link.key)) return `Two links both use "${link.key}".`;
              seen.add(link.key);
            }
            return true;
          }),
    }),

    defineField({
      name: "orderCtaLabel",
      title: "Order button",
      type: "string",
      group: "labels",
      initialValue: "Order on Uber Eats",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "quickOrderPrompt",
      title: "Sticky bar prompt",
      type: "string",
      group: "labels",
      initialValue: "Ready for pickup?",
    }),
    defineField({
      name: "quickOrderCtaLabel",
      title: "Sticky bar button",
      type: "string",
      group: "labels",
      initialValue: "Order Now",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "callCtaLabel",
      title: "Call button",
      type: "string",
      group: "labels",
      description: "Use {phone} where the number should appear.",
      initialValue: "Call {phone}",
      validation: (rule) => rule.required(),
    }),

    defineField({
      name: "titleTemplate",
      title: "Title template",
      type: "string",
      group: "seo",
      description: "Use %s for the page title.",
      initialValue: "%s — Boba House",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "defaultTitle",
      title: "Home page title",
      type: "string",
      group: "seo",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "keywords",
      type: "array",
      of: [{ type: "string" }],
      group: "seo",
      options: { layout: "tags" },
    }),
    defineField({
      name: "ogImage",
      title: "Default social share image",
      type: "figure",
      group: "seo",
      description: "1200×630. Used on any page without its own.",
    }),
  ],
  preview: {
    prepare: () => ({ title: "Site settings" }),
  },
});
