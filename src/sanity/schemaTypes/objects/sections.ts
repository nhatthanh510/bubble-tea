import { defineField, defineType } from "sanity";

/* Composed page sections. */

/** One panel of the landing page zig-zag. The old content module carried a
    `scene` key that was only an index into a photo map in the page component;
    the photo now lives on the panel itself, so that indirection is gone.
    `imageSide` survives — which side the image sits on is a real authoring
    choice, not an implementation detail. */
export const storyPanel = defineType({
  name: "storyPanel",
  title: "Panel",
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
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "image",
      type: "figure",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "imageSide",
      title: "Image side",
      type: "string",
      description: "Which side the photo sits on at desktop widths.",
      options: {
        list: [
          { title: "Right", value: "right" },
          { title: "Left", value: "left" },
        ],
        layout: "radio",
      },
      initialValue: "right",
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "body", media: "image" },
  },
});

export const galleryBlock = defineType({
  name: "galleryBlock",
  title: "Gallery",
  type: "object",
  fields: [
    defineField({
      name: "heading",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "subheading", type: "string" }),
    defineField({
      name: "feature",
      title: "Feature image",
      type: "figure",
      description: "The large image on the left.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "featureCaption",
      title: "Feature caption",
      type: "string",
      description: "The small chip over the feature image.",
    }),
    defineField({
      name: "supporting",
      title: "Supporting images",
      type: "array",
      of: [{ type: "figure" }],
      description: "The two stacked images on the right.",
      validation: (rule) =>
        rule.length(2).warning("The layout is built for exactly two."),
    }),
  ],
  preview: {
    select: { title: "heading", subtitle: "subheading", media: "feature" },
  },
});

/** A curated pointer at an existing menu item, not a copy of one.

    The old content module duplicated four items' name/price/description in a
    `featured` array and had to invent a "taro-milk-tea-featured" id to avoid
    colliding with the real menu — three of the four ids collided exactly. As a
    reference, the popular cards cannot drift from the menu listing, and the
    only thing worth storing here is the larger crop. */
export const featuredMenuItem = defineType({
  name: "featuredMenuItem",
  title: "Featured item",
  type: "object",
  fields: [
    defineField({
      name: "item",
      title: "Menu item",
      type: "reference",
      to: [{ type: "menuItem" }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "image",
      title: "Feature image",
      type: "figure",
      description:
        "Optional wider crop for the popular card. Falls back to the item's own thumbnail.",
    }),
  ],
  preview: {
    select: { title: "item.name", media: "image", fallback: "item.image" },
    prepare: ({ title, media, fallback }) => ({
      title: title ?? "No item selected",
      media: media ?? fallback,
    }),
  },
});

export const emptyState = defineType({
  name: "emptyState",
  title: "No-results message",
  type: "object",
  options: { collapsible: true, collapsed: true },
  fields: [
    defineField({
      name: "heading",
      type: "string",
      description:
        "Use {query} where the search term should appear, including any quote marks you want around it.",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "body", type: "text", rows: 2 }),
    defineField({
      name: "clearLabel",
      title: "Clear-search button",
      type: "string",
      validation: (rule) => rule.required(),
    }),
  ],
});
