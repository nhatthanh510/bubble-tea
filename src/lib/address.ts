/* One structured address, three renderings.

   Previously the street lived in content while the suburb, state, postcode and
   country were hardcoded literals inside structured-data.tsx — so the visible
   address and the marked-up address had separate sources of truth. */

export type Address = {
  streetAddress: string | null;
  addressLocality: string | null;
  addressRegion: string | null;
  postalCode: string | null;
  addressCountry: string | null;
  directionsUrl?: string | null;
};

/** ["155 Charles Street,", "Launceston TAS 7250"] — the two display lines.
    The trailing comma is punctuation the layout owns, not stored data. */
export function formatAddressLines(address: Address): [string, string] {
  const cityLine = [address.addressLocality, address.addressRegion, address.postalCode]
    .filter(Boolean)
    .join(" ");
  return [`${address.streetAddress ?? ""},`, cityLine];
}

/** Single line, for map queries and aria labels. */
export function formatAddressInline(address: Address): string {
  const [street, city] = formatAddressLines(address);
  return `${street.replace(/,$/, "")}, ${city}`;
}

export function toPostalAddress(address: Address) {
  return {
    "@type": "PostalAddress",
    streetAddress: address.streetAddress ?? "",
    addressLocality: address.addressLocality ?? "",
    addressRegion: address.addressRegion ?? "",
    postalCode: address.postalCode ?? "",
    addressCountry: address.addressCountry ?? "",
  };
}
