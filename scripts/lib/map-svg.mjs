/**
 * Locator map, drawn at build time and rasterised to WebP/JPEG.
 *
 * Stitch shipped a map asset too, but it has a fake site header baked into the
 * image and pins the shop at "118 Brisbane St" — the live Uber Eats storefront
 * says 155 Charles Street. This one is drawn to the correct address.
 */
export function mapSvg(width = 1200, height = 900) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 400 300">
  <rect width="400" height="300" fill="#F1E9DC"/>

  <!-- blocks -->
  <g fill="#E6DBC9">
    <rect x="14" y="14" width="104" height="86" rx="4"/>
    <rect x="150" y="14" width="96" height="86" rx="4"/>
    <rect x="278" y="14" width="108" height="86" rx="4"/>
    <rect x="14" y="132" width="104" height="68" rx="4"/>
    <rect x="278" y="132" width="108" height="68" rx="4"/>
    <rect x="14" y="232" width="104" height="60" rx="4"/>
    <rect x="150" y="232" width="96" height="60" rx="4"/>
    <rect x="278" y="232" width="108" height="60" rx="4"/>
  </g>

  <!-- City Park -->
  <rect x="150" y="132" width="96" height="68" rx="4" fill="#CBD9B4"/>
  <text x="160" y="170" font-family="ui-monospace, Menlo, monospace" font-size="11" fill="#6E8452">CITY PARK</text>

  <!-- streets -->
  <g stroke="#FFFFFF" stroke-width="18" stroke-linecap="square">
    <path d="M-20 116 H420"/>
    <path d="M-20 216 H420"/>
    <path d="M134 -20 V320"/>
    <path d="M262 -20 V320"/>
  </g>

  <text x="196" y="113" font-family="ui-monospace, Menlo, monospace" font-size="11" fill="#8A7259">CHARLES ST</text>
  <text x="192" y="213" font-family="ui-monospace, Menlo, monospace" font-size="11" fill="#8A7259">BRISBANE ST</text>
  <text x="140" y="270" font-family="ui-monospace, Menlo, monospace" font-size="11" fill="#8A7259" transform="rotate(-90 140 270)">ST JOHN ST</text>

  <!-- 155 Charles Street -->
  <g transform="translate(172 116)">
    <ellipse cx="0" cy="6" rx="14" ry="4" fill="#8A6A4E" opacity="0.25"/>
    <path d="M0 4 C-12 4 -20 -5 -20 -16 C-20 -27 -11 -36 0 -36 C11 -36 20 -27 20 -16 C20 -5 12 4 0 4 Z" fill="#C08B4E"/>
    <circle cx="0" cy="-17" r="7.5" fill="#F1E9DC"/>
  </g>
  <g>
    <rect x="196" y="72" width="150" height="26" rx="13" fill="#FFF8F6" stroke="#D3C3BE"/>
    <text x="208" y="89" font-family="ui-monospace, Menlo, monospace" font-size="11" fill="#1E1B1A">155 CHARLES ST</text>
  </g>

  <text x="330" y="288" font-family="ui-monospace, Menlo, monospace" font-size="10" fill="#A2917F">LAUNCESTON</text>
</svg>`;
}
