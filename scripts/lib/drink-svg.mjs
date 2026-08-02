/**
 * Build-time SVG source for menu thumbnails.
 *
 * The site ships raster images only — this module exists so `build-images.mjs`
 * can rasterise a flavour-accurate thumbnail to WebP for every menu item that
 * has no photograph. Nothing here is shipped to the browser.
 *
 * Plain JS on purpose: it runs in a bare `node` script, outside the bundler.
 */

const CREAM = "#F6E7D2";
const PEARL = "#3B2317";

/** First matching keyword wins, so specific phrases precede loose ones. */
const FLAVOURS = [
  ["brown sugar", ["#C08A52", "#8B5A2B", CREAM, PEARL]],
  ["taro", ["#B9A5D6", "#8E77B5", CREAM, "#7E63A8"]],
  ["matcha", ["#A7C57E", "#7EA155", CREAM, "#5F7F3C"]],
  ["strawberry", ["#E9A0AE", "#CE7285", CREAM, "#C2566C"]],
  ["mix berry", ["#B487C4", "#8C5FA0", CREAM, "#7A4C8E"]],
  ["dragon fruit", ["#DE8AA8", "#BC6084", CREAM, "#F2E4EA"]],
  ["mango", ["#EDB25A", "#D08F33", CREAM, "#B87526"]],
  ["passionfruit", ["#E8B94E", "#C99629", CREAM, "#6B4A1E"]],
  ["grapefruit", ["#E79A78", "#C87553", CREAM, "#B05F3F"]],
  ["peach", ["#EDAE8E", "#CE8664", CREAM, "#B76F4C"]],
  ["lychee", ["#EBD3DA", "#CBAAB4", CREAM, "#B5919C"]],
  ["guava", ["#E7A0AE", "#C67888", CREAM, "#AF6070"]],
  ["watermelon", ["#E08A86", "#C05F5B", CREAM, "#2F5A38"]],
  ["honeydew", ["#BBD08A", "#95AC62", CREAM, "#7A9049"]],
  ["kiwi", ["#AFC178", "#899B52", CREAM, "#3B4A22"]],
  ["grape", ["#A98BC0", "#82659A", CREAM, "#6B4E83"]],
  ["winter melon", ["#D8C9B4", "#B7A48A", CREAM, "#8E7C63"]],
  ["wintermelon", ["#D8C9B4", "#B7A48A", CREAM, "#8E7C63"]],
  ["chocolate", ["#9A6B4F", "#6D4630", CREAM, "#4A2C1B"]],
  ["milo", ["#9C7150", "#6F4B31", CREAM, "#4A2C1B"]],
  ["coconut", ["#F0E6D4", "#D3C3AA", CREAM, "#B9A88C"]],
  ["thai", ["#E29366", "#C06E42", CREAM, "#9E5730"]],
  ["jasmine green", ["#C3D49B", "#9DB273", CREAM, "#7E9455"]],
  ["green tea", ["#C3D49B", "#9DB273", null, "#7E9455"]],
  ["oolong", ["#C9A87F", "#A5825A", null, "#7E6244"]],
  ["olong", ["#C9A87F", "#A5825A", CREAM, "#7E6244"]],
  ["assam", ["#A9764F", "#835530", null, "#5E3A1F"]],
  ["black tea", ["#A9764F", "#835530", null, "#5E3A1F"]],
  ["classic", ["#C09267", "#98693F", CREAM, PEARL]],
];

const DEFAULT_PALETTE = ["#C09267", "#98693F", CREAM, PEARL];

export function paletteFor(name) {
  const n = name.toLowerCase();
  for (const [key, p] of FLAVOURS) if (n.includes(key)) return p;
  return DEFAULT_PALETTE;
}

export function vesselFor(categoryId) {
  if (categoryId === "brewed-tea") return "tea";
  if (categoryId === "popping-soda") return "soda";
  if (categoryId === "smoothie" || categoryId === "slushie") return "slush";
  return "milk";
}

const CUP_BODY = "M31 33 H69 L62.5 88 Q62 91.5 58.5 91.5 H41.5 Q38 91.5 37.5 88 Z";
const GLASS_BODY = "M34 30 H66 L61.5 89 Q61.2 91.5 58.5 91.5 H41.5 Q38.8 91.5 38.5 89 Z";

function drinkBody(palette, vessel) {
  const [liquid, deep, cap, garnish] = palette;
  const glass = vessel === "tea" || vessel === "soda";
  const body = glass ? GLASS_BODY : CUP_BODY;
  const hasCap = Boolean(cap) && (vessel === "milk" || vessel === "slush");

  const pearls =
    vessel === "milk"
      ? `<g fill="${garnish}"><circle cx="44" cy="83" r="3.1"/><circle cx="52" cy="86" r="3.1"/><circle cx="58" cy="81" r="3.1"/><circle cx="46" cy="76" r="3.1"/><circle cx="55" cy="74" r="3.1"/></g>`
      : "";

  const ice =
    vessel === "slush"
      ? `<g fill="#FFFFFF" opacity="0.42"><rect x="40" y="48" width="9" height="9" rx="2" transform="rotate(18 44 52)"/><rect x="52" y="58" width="8" height="8" rx="2" transform="rotate(-14 56 62)"/><rect x="43" y="68" width="8" height="8" rx="2" transform="rotate(26 47 72)"/></g>`
      : "";

  const bubbles =
    vessel === "soda"
      ? `<g fill="#FFFFFF" opacity="0.5"><circle cx="45" cy="52" r="2.4"/><circle cx="56" cy="60" r="1.9"/><circle cx="48" cy="68" r="2.1"/><circle cx="58" cy="46" r="1.6"/><circle cx="42" cy="78" r="1.7"/></g>`
      : "";

  const lid =
    vessel === "slush"
      ? `<path d="M32 31 Q50 12 68 31 Z" fill="${cap ?? CREAM}" stroke="#6B4F3A" stroke-width="1.4" opacity="0.92"/>`
      : vessel === "milk"
        ? `<rect x="27" y="25" width="46" height="8" rx="3" fill="#F3EAE0" stroke="#6B4F3A" stroke-width="1.4" opacity="0.92"/>`
        : "";

  return `
    <ellipse cx="50" cy="93" rx="20" ry="3" fill="#8A6A4E" opacity="0.16"/>
    <defs><clipPath id="c"><path d="${body}"/></clipPath></defs>
    <g transform="rotate(-9 55 40)"><rect x="52" y="9" width="6" height="34" rx="3" fill="${deep}" opacity="0.85"/></g>
    <g clip-path="url(#c)">
      <rect x="20" y="20" width="60" height="80" fill="${liquid}"/>
      <rect x="20" y="64" width="60" height="36" fill="${deep}" opacity="0.55"/>
      ${hasCap ? `<rect x="20" y="20" width="60" height="22" fill="${cap}"/>` : ""}
      ${pearls}${ice}${bubbles}
      <rect x="34" y="24" width="5" height="70" fill="#FFFFFF" opacity="0.22"/>
    </g>
    <path d="${body}" fill="none" stroke="#6B4F3A" stroke-width="1.6" opacity="0.5"/>
    ${lid}`;
}

function snackBody(name) {
  const n = name.toLowerCase();
  const golden = "#D8A05A";
  const goldenDeep = "#B77C35";
  const crust = "#8E5A22";

  let subject;
  if (n.includes("calamari") || n.includes("squid")) {
    subject = `<g fill="none" stroke="${golden}" stroke-width="5"><circle cx="42" cy="48" r="7"/><circle cx="57" cy="44" r="6"/><circle cx="51" cy="55" r="6.5"/></g>`;
  } else if (n.includes("flathead")) {
    subject = `<path d="M30 50 Q50 34 70 50 Q50 60 30 50 Z" fill="${golden}" stroke="${crust}" stroke-width="1.4"/><rect x="36" y="56" width="26" height="5" rx="2.5" fill="#E3B96F"/><rect x="40" y="62" width="22" height="5" rx="2.5" fill="#E3B96F"/>`;
  } else if (n.includes("large fried")) {
    subject = `<path d="M34 56 Q38 32 50 30 Q62 32 66 56 Q50 62 34 56 Z" fill="${golden}" stroke="${crust}" stroke-width="1.4"/><g fill="${goldenDeep}" opacity="0.6"><circle cx="44" cy="42" r="2.1"/><circle cx="54" cy="38" r="1.8"/><circle cx="50" cy="49" r="2.2"/></g>`;
  } else {
    subject = `<g fill="${golden}" stroke="${crust}" stroke-width="1.2"><rect x="36" y="42" width="13" height="11" rx="4.5" transform="rotate(-12 42 47)"/><rect x="51" y="38" width="13" height="11" rx="4.5" transform="rotate(9 57 43)"/><rect x="43" y="50" width="14" height="11" rx="4.5" transform="rotate(-4 50 55)"/><rect x="57" y="50" width="11" height="10" rx="4" transform="rotate(16 62 55)"/></g>`;
  }

  return `
    <ellipse cx="50" cy="93" rx="20" ry="3" fill="#8A6A4E" opacity="0.16"/>
    <path d="M24 58 H76 L69 86 Q68.4 90 64 90 H36 Q31.6 90 31 86 Z" fill="#C89A6B"/>
    <path d="M24 58 H76 L74.5 65 H25.5 Z" fill="#B2855A"/>
    <path d="M30 58 L36 46 L44 58 Z" fill="#F6EEE2"/>
    <path d="M56 58 L64 46 L70 58 Z" fill="#F6EEE2"/>
    ${subject}
    <g fill="#4E7A3A" opacity="0.75"><circle cx="38" cy="63" r="1"/><circle cx="60" cy="62" r="0.9"/><circle cx="49" cy="66" r="0.8"/></g>`;
}

/** Square thumbnail SVG for one menu item, cropped in on the subject. */
export function itemThumbSvg(name, categoryId, size = 320) {
  const isSnack = categoryId === "snack-and-desserts";
  const viewBox = isSnack ? "19 24 62 72" : "21 2 58 94";
  const inner = isSnack ? snackBody(name) : drinkBody(paletteFor(name), vesselFor(categoryId));

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="${viewBox}">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#F7E4C9"/>
        <stop offset="0.55" stop-color="#F3E1D6"/>
        <stop offset="1" stop-color="#EFD9C6"/>
      </linearGradient>
    </defs>
    <rect x="-50" y="-50" width="220" height="220" fill="url(#bg)"/>
    ${inner}
  </svg>`;
}
