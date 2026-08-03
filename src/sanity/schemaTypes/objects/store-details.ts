import { defineField, defineType } from "sanity";

/* Store facts that both the visible page and the schema.org markup read from.

   These three types exist to fix an inversion in the old content modules:
   opening hours were stored as display strings ("Mon – Sat", "10:00 AM –
   5:00 PM") and then *reverse-parsed* by expandDays()/to24h() to produce
   machine-readable markup. Storing the structured form and deriving the display
   string instead means the markup can no longer be broken by a typo in a
   human-facing string. Same story for the address, whose locality/region/
   postcode were hardcoded in structured-data.tsx while the street lived in
   content. */

const DAYS = [
  { title: "Monday", value: "monday" },
  { title: "Tuesday", value: "tuesday" },
  { title: "Wednesday", value: "wednesday" },
  { title: "Thursday", value: "thursday" },
  { title: "Friday", value: "friday" },
  { title: "Saturday", value: "saturday" },
  { title: "Sunday", value: "sunday" },
];

const TIME_24H = /^([01]\d|2[0-3]):[0-5]\d$/;

export const openingHoursRow = defineType({
  name: "openingHoursRow",
  title: "Opening hours",
  type: "object",
  fields: [
    defineField({
      name: "days",
      title: "Days",
      type: "array",
      of: [{ type: "string" }],
      options: { list: DAYS, layout: "grid" },
      validation: (rule) => rule.required().min(1).unique(),
    }),
    defineField({
      name: "opens",
      title: "Opens",
      type: "string",
      description: "24-hour, e.g. 10:00",
      validation: (rule) =>
        rule.required().regex(TIME_24H, { name: "24-hour time (HH:MM)" }),
    }),
    defineField({
      name: "closes",
      title: "Closes",
      type: "string",
      description: "24-hour, e.g. 17:00",
      validation: (rule) =>
        rule
          .required()
          .regex(TIME_24H, { name: "24-hour time (HH:MM)" })
          .custom((closes, context) => {
            const opens = (context.parent as { opens?: string } | undefined)?.opens;
            if (!opens || !closes) return true;
            return closes > opens || "Closing time must be after opening time.";
          }),
    }),
  ],
  preview: {
    select: { days: "days", opens: "opens", closes: "closes" },
    prepare: ({ days, opens, closes }) => ({
      title: Array.isArray(days) ? days.join(", ") : "No days selected",
      subtitle: `${opens ?? "?"} – ${closes ?? "?"}`,
    }),
  },
});

export const postalAddress = defineType({
  name: "postalAddress",
  title: "Address",
  type: "object",
  fields: [
    defineField({
      name: "streetAddress",
      type: "string",
      description: "No trailing comma — the layout adds punctuation.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "addressLocality",
      title: "Suburb / city",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "addressRegion",
      title: "State",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "postalCode",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "addressCountry",
      title: "Country code",
      type: "string",
      initialValue: "AU",
      validation: (rule) => rule.required().length(2),
    }),
    defineField({
      name: "directionsUrl",
      title: "Directions link",
      type: "url",
      description: 'Where "Get Directions" sends people.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "mapImage",
      title: "Map fallback image",
      type: "figure",
      description:
        "Shown in place of the interactive map when no Maps API key is configured.",
    }),
  ],
});

export const contactDetails = defineType({
  name: "contactDetails",
  title: "Contact",
  type: "object",
  fields: [
    defineField({
      name: "phoneDisplay",
      title: "Phone (as displayed)",
      type: "string",
      description: "How the number reads on the page, e.g. 0481 816 454",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "phoneE164",
      title: "Phone (international)",
      type: "string",
      description:
        "What the tap-to-call link dials, e.g. +61481816454. No spaces.",
      validation: (rule) =>
        rule
          .required()
          .regex(/^\+[1-9]\d{7,14}$/, { name: "international format (+61…)" }),
    }),
    defineField({
      name: "email",
      type: "string",
      validation: (rule) => rule.required().email(),
    }),
    defineField({
      name: "uberEatsUrl",
      title: "Uber Eats storefront",
      type: "url",
      validation: (rule) => rule.required(),
    }),
  ],
});
