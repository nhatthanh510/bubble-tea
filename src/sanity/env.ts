/* Read once, here, so a missing variable fails loudly at import rather than as
   a 401 from the Content Lake three layers down. */

function required(value: string | undefined, name: string): string {
  if (!value) {
    throw new Error(
      `Missing environment variable ${name}. Add it to .env.local — see the Sanity setup notes in README.`,
    );
  }
  return value;
}

export const projectId = required(
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  "NEXT_PUBLIC_SANITY_PROJECT_ID",
);

export const dataset = required(
  process.env.NEXT_PUBLIC_SANITY_DATASET,
  "NEXT_PUBLIC_SANITY_DATASET",
);

/* Pinned date, never `new Date()`: the API version decides query semantics, so
   it must not drift with the calendar. */
export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? "2026-02-01";

/** Where the embedded Studio lives. Used for stega click-to-edit links. */
export const studioUrl = "/studio";
