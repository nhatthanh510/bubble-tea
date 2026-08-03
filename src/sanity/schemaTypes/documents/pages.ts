/* Subpath imports, not `from "@sanity/icons"`. The package's root index.d.ts
   declares every icon, but its runtime index.js exports only `Icon` and
   `icons` — so a barrel import typechecks and then fails the Turbopack build. */
import { ClipboardIcon } from "@sanity/icons/Clipboard";
import { HomeIcon } from "@sanity/icons/Home";
import { MenuIcon } from "@sanity/icons/Menu";
import { defineField, defineType } from "sanity";

/* The three page singletons: homePage, menuPage, ordersPage.

   Each holds only what belongs to that route. Anything shared — the phone
   number, hours, address, nav, button labels — lives on siteSettings and is
   read alongside. */

export const homePage = defineType({
  name: "homePage",
  title: "Home page",
  type: "document",
  icon: HomeIcon,
  groups: [
    { name: "hero", title: "Hero", default: true },
    { name: "why", title: "Why Boba House" },
    { name: "gallery", title: "Gallery" },
    { name: "values", title: "Values" },
    { name: "visit", title: "Visit" },
    { name: "seo", title: "Search & social" },
  ],
  fields: [
    defineField({
      name: "hero",
      type: "object",
      group: "hero",
      fields: [
        defineField({
          name: "headline",
          type: "string",
          description: 'First half, set in the display face — e.g. "Boba & Bites:"',
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: "headlineEditorial",
          title: "Headline (italic half)",
          type: "string",
          description:
            'Second half, set in the editorial italic — e.g. "The Perfect Pair". The two are one sentence, split so the styling can differ.',
        }),
        defineField({
          name: "body",
          type: "text",
          rows: 3,
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: "image",
          type: "figure",
          validation: (rule) => rule.required(),
        }),
      ],
    }),
    defineField({
      name: "whySection",
      title: "Why Boba House",
      type: "object",
      group: "why",
      fields: [
        defineField({
          name: "heading",
          type: "string",
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: "panels",
          type: "array",
          of: [{ type: "storyPanel" }],
          validation: (rule) => rule.required().min(1).max(5),
        }),
      ],
    }),
    defineField({
      name: "gallery",
      type: "galleryBlock",
      group: "gallery",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "values",
      type: "array",
      of: [{ type: "iconFeature" }],
      group: "values",
      validation: (rule) => rule.required().min(1).max(4),
    }),
    defineField({
      name: "visit",
      type: "object",
      group: "visit",
      fields: [
        defineField({
          name: "heading",
          type: "string",
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: "ctaLabel",
          title: "Directions button",
          type: "string",
          validation: (rule) => rule.required(),
        }),
        defineField({ name: "locationLabel", type: "string", initialValue: "Our Location" }),
        defineField({ name: "hoursLabel", type: "string", initialValue: "Opening Hours" }),
        defineField({ name: "contactLabel", type: "string", initialValue: "Contact Us" }),
      ],
    }),
    defineField({
      name: "breadcrumbLabel",
      type: "string",
      group: "seo",
      initialValue: "Home",
    }),
    defineField({ name: "seo", type: "seo", group: "seo" }),
  ],
  preview: { prepare: () => ({ title: "Home page" }) },
});

export const menuPage = defineType({
  name: "menuPage",
  title: "Menu page",
  type: "document",
  icon: MenuIcon,
  groups: [
    { name: "content", title: "Content", default: true },
    { name: "browse", title: "Browsing" },
    { name: "seo", title: "Search & social" },
  ],
  fields: [
    defineField({
      name: "heading",
      type: "string",
      group: "content",
      initialValue: "Menu",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "intro",
      type: "text",
      rows: 3,
      group: "content",
    }),
    defineField({
      name: "featuredSectionLabel",
      title: "Popular section heading",
      type: "string",
      group: "content",
      initialValue: "Most Popular",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "featured",
      title: "Popular items",
      type: "array",
      of: [{ type: "featuredMenuItem" }],
      group: "content",
      validation: (rule) =>
        rule
          .required()
          .min(1)
          .max(6)
          // .unique() compares the wrapping objects, which differ by _key and
          // image, so it would not catch the same item listed twice.
          .custom((entries) => {
            const seen = new Set<string>();
            for (const entry of (entries ?? []) as {
              item?: { _ref?: string };
            }[]) {
              const ref = entry.item?._ref;
              if (!ref) continue;
              if (seen.has(ref)) return "The same item is featured twice.";
              seen.add(ref);
            }
            return true;
          }),
    }),
    defineField({
      name: "categories",
      title: "Categories",
      type: "array",
      of: [{ type: "reference", to: [{ type: "menuCategory" }] }],
      group: "content",
      description:
        "Drag to reorder. This is also the order of the jump-links rail. Categories not listed here do not appear.",
      validation: (rule) => rule.required().min(1).unique(),
    }),
    defineField({
      name: "searchLabel",
      type: "string",
      group: "browse",
      initialValue: "Search the menu",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "searchPlaceholder",
      type: "string",
      group: "browse",
    }),
    defineField({ name: "emptyState", type: "emptyState", group: "browse" }),
    defineField({
      name: "breadcrumbLabel",
      type: "string",
      group: "seo",
      initialValue: "Menu",
    }),
    defineField({ name: "seo", type: "seo", group: "seo" }),
  ],
  preview: { prepare: () => ({ title: "Menu page" }) },
});

export const ordersPage = defineType({
  name: "ordersPage",
  title: "Orders page",
  type: "document",
  icon: ClipboardIcon,
  groups: [
    { name: "hero", title: "Hero", default: true },
    { name: "routes", title: "How to order" },
    { name: "freshness", title: "Freshness promise" },
    { name: "seo", title: "Search & social" },
  ],
  fields: [
    defineField({
      name: "hero",
      type: "object",
      group: "hero",
      fields: [
        defineField({
          name: "headline",
          type: "string",
          description: 'First half — e.g. "How to get your"',
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: "headlineAccent",
          title: "Headline (accent half)",
          type: "string",
          description:
            'Second half, set in the accent colour — e.g. "Boba Fix". The two are one sentence.',
        }),
        defineField({
          name: "body",
          type: "text",
          rows: 3,
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: "image",
          type: "figure",
          validation: (rule) => rule.required(),
        }),
      ],
    }),
    defineField({
      name: "uberEatsSection",
      title: "Uber Eats steps",
      type: "object",
      group: "routes",
      fields: [
        defineField({ name: "eyebrow", type: "string" }),
        defineField({
          name: "heading",
          type: "string",
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: "steps",
          type: "array",
          of: [{ type: "orderStep" }],
          validation: (rule) => rule.required().min(1).max(6),
        }),
        defineField({
          name: "ctaLabel",
          type: "string",
          validation: (rule) => rule.required(),
        }),
      ],
    }),
    defineField({
      name: "hoursHeading",
      title: "Hours card heading",
      type: "string",
      group: "routes",
      initialValue: "Store Hours",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "callAhead",
      title: "Call-ahead card",
      type: "object",
      group: "routes",
      fields: [
        defineField({
          name: "heading",
          type: "string",
          validation: (rule) => rule.required(),
        }),
        defineField({ name: "body", type: "text", rows: 3 }),
        defineField({
          name: "ctaLabel",
          type: "string",
          validation: (rule) => rule.required(),
        }),
      ],
    }),
    defineField({
      name: "freshness",
      title: "Freshness promise",
      type: "object",
      group: "freshness",
      fields: [
        defineField({
          name: "heading",
          type: "string",
          validation: (rule) => rule.required(),
        }),
        defineField({ name: "subheading", type: "string" }),
        defineField({
          name: "items",
          type: "array",
          of: [{ type: "iconFeature" }],
          validation: (rule) => rule.required().min(1).max(4),
        }),
      ],
    }),
    defineField({
      name: "breadcrumbLabel",
      type: "string",
      group: "seo",
      initialValue: "How to Order",
    }),
    defineField({
      name: "seo",
      type: "seo",
      group: "seo",
      description:
        "Careful with facts here — the phone number, hours and address live in Site settings, so anything repeated in this description has to be updated by hand when they change.",
    }),
  ],
  preview: { prepare: () => ({ title: "Orders page" }) },
});
