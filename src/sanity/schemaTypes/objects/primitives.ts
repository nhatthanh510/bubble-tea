import { defineField, defineType } from "sanity";
import { ICON_NAMES } from "@/lib/icon-names";
import { EXTERNAL_LINK_KEYS } from "@/lib/external-link-keys";

/* Small shared object and enum types.

   `iconName` and `externalLinkKey` build their option lists from the same
   constants the frontend components index their lookup maps with, so the
   dropdown in the Studio and the `Record` in the component can never drift. */

export const iconName = defineType({
  name: "iconName",
  title: "Icon",
  type: "string",
  options: {
    list: ICON_NAMES.map((value) => ({ title: value, value })),
    layout: "dropdown",
  },
  validation: (rule) => rule.required(),
});

export const externalLinkKey = defineType({
  name: "externalLinkKey",
  title: "Destination",
  type: "string",
  options: {
    list: EXTERNAL_LINK_KEYS.map((value) => ({ title: value, value })),
    layout: "radio",
  },
  validation: (rule) => rule.required(),
});

/** Icon medallion + heading + paragraph. Used by the landing "what we stand
    for" row AND the orders page freshness promise — identical shape, so one
    type rather than two that drift. */
export const iconFeature = defineType({
  name: "iconFeature",
  title: "Feature",
  type: "object",
  fields: [
    defineField({ name: "icon", type: "iconName" }),
    defineField({
      name: "title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "body",
      type: "text",
      rows: 3,
      validation: (rule) =>
        rule
          .required()
          .max(240)
          .warning("These sit three-across; much longer and the row unbalances."),
    }),
  ],
  preview: { select: { title: "title", subtitle: "body" } },
});

export const orderStep = defineType({
  name: "orderStep",
  title: "Step",
  type: "object",
  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "body",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required(),
    }),
  ],
  preview: { select: { title: "title", subtitle: "body" } },
});

export const navLink = defineType({
  name: "navLink",
  title: "Nav link",
  type: "object",
  fields: [
    defineField({
      name: "label",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "route",
      title: "Route",
      type: "string",
      description: "Which page this points at.",
      options: {
        list: [
          { title: "Home (/)", value: "/" },
          { title: "Menu (/menu)", value: "/menu" },
          { title: "Orders (/orders)", value: "/orders" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
  ],
  preview: { select: { title: "label", subtitle: "route" } },
});

export const externalLink = defineType({
  name: "externalLink",
  title: "External link",
  type: "object",
  fields: [
    defineField({ name: "key", type: "externalLinkKey" }),
    defineField({
      name: "label",
      type: "string",
      description: 'Button text, e.g. "Review us on Google".',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "description",
      type: "string",
      description: "Tooltip text. Says where the link goes.",
    }),
    defineField({
      name: "url",
      type: "url",
      validation: (rule) => rule.required().uri({ scheme: ["https"] }),
    }),
  ],
  preview: { select: { title: "label", subtitle: "url" } },
});

export const aggregateRating = defineType({
  name: "aggregateRating",
  title: "Rating",
  type: "object",
  description:
    "Published in search-engine markup. Must match the live Uber Eats storefront — an inflated or stale value is a structured-data policy problem, not just a content one.",
  fields: [
    defineField({
      name: "value",
      title: "Score out of 5",
      type: "number",
      validation: (rule) => rule.required().min(0).max(5).precision(1),
    }),
    defineField({
      name: "count",
      title: "Number of reviews",
      type: "number",
      validation: (rule) => rule.required().integer().positive(),
    }),
  ],
});

export const seo = defineType({
  name: "seo",
  title: "Search & social",
  type: "object",
  options: { collapsible: true, collapsed: true },
  fields: [
    defineField({
      name: "title",
      title: "Page title",
      type: "string",
      description: 'Appended with " — Boba House" automatically.',
      validation: (rule) => rule.max(60).warning("Google truncates past ~60 characters."),
    }),
    defineField({
      name: "description",
      title: "Meta description",
      type: "text",
      rows: 3,
      validation: (rule) =>
        rule.max(160).warning("Google truncates past ~160 characters."),
    }),
    defineField({
      name: "ogImage",
      title: "Social share image",
      type: "figure",
      description: "1200×630 works best. Falls back to the site-wide image.",
    }),
  ],
});
