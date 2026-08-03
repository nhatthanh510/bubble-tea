import { ImageIcon } from "@sanity/icons/Image";
import { defineField, defineType } from "sanity";

/* Replaces the `Media` type from src/lib/media.ts.

   No width/height fields: those came from the build pipeline and are now read
   from asset->metadata.dimensions, so next/image still gets intrinsic
   dimensions and there is no layout shift.

   hotspot: true is what retired the hand-coded crop windows the old build
   pipeline carried — editors drag the focal point and urlFor().fit('crop')
   honours it at every breakpoint. */

export const figure = defineType({
  name: "figure",
  title: "Image",
  type: "image",
  icon: ImageIcon,
  options: { hotspot: true },
  fields: [
    defineField({
      name: "alt",
      title: "Alternative text",
      type: "string",
      description:
        "What the image shows, for screen readers and when the image fails to load. Leave blank only if the image is purely decorative.",
      validation: (rule) =>
        rule
          .required()
          .warning("Almost every image needs alt text — decorative ones are rare."),
    }),
  ],
  preview: {
    select: { media: "asset", title: "alt" },
  },
});
