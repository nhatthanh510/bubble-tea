/* Viewer token. Only ever used to read drafts — for Presentation and draft
   mode. It reaches the browser only while draft mode is on. */

export const token = process.env.SANITY_API_READ_TOKEN;

export function requireToken(): string {
  if (!token) {
    throw new Error(
      "Missing SANITY_API_READ_TOKEN. Draft mode and the Presentation tool cannot read drafts without it.",
    );
  }
  return token;
}
