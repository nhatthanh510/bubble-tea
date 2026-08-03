/* Which off-site destinations the design has artwork for.

   This key does more work than it looks: src/components/external-links.tsx uses
   it to index BOTH an icon record and a pill-style record. An unrecognised key
   is a crash there, not a blank — so the schema constrains the field to this
   list and the component falls back to a generic link treatment. */

export const EXTERNAL_LINK_KEYS = ["google", "facebook", "ubereats"] as const;

export type ExternalLinkKey = (typeof EXTERNAL_LINK_KEYS)[number];

export function isExternalLinkKey(value: unknown): value is ExternalLinkKey {
  return (
    typeof value === "string" &&
    (EXTERNAL_LINK_KEYS as readonly string[]).includes(value)
  );
}
