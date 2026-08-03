import { cache } from "react";
import { sanityFetch } from "./live";
import { SITE_SETTINGS_QUERY } from "./queries";
import type { SITE_SETTINGS_QUERY_RESULT } from "../../../sanity.types";

export type SiteSettings = NonNullable<SITE_SETTINGS_QUERY_RESULT>;

/* Site settings are read by the layout, header, footer, sticky order bar and
   the web manifest. React's cache() collapses those into one request per
   render pass so each component can just ask for what it needs.
 *
 * stega is off for this document deliberately. Almost everything on it is
 * either an identifier or a URL — nav routes, externalLinks[].key (which
 * indexes an icon and a style map), tel:/mailto:/https: hrefs — and invisible
 * stega characters break every one of those. The editorial copy that actually
 * benefits from click-to-edit lives on the three page singletons, which are
 * fetched with stega on.
 */
export const getSiteSettings = cache(async (): Promise<SiteSettings> => {
  const { data } = await sanityFetch({
    query: SITE_SETTINGS_QUERY,
    stega: false,
  });
  if (!data) {
    throw new Error(
      'No siteSettings document found. Run `npm run seed`, or create it in the Studio.',
    );
  }
  return data;
});

/** tel: href from the stored international number. */
export function phoneHref(settings: SiteSettings) {
  return `tel:${settings.contact?.phoneE164 ?? ""}`;
}

export function emailHref(settings: SiteSettings) {
  return `mailto:${settings.contact?.email ?? ""}`;
}

/** Fills {phone}, {year} and {name} tokens in the editable label strings. */
export function interpolate(
  template: string | null | undefined,
  values: Record<string, string | number>,
) {
  if (!template) return "";
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}
