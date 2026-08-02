/**
 * What the image pipeline builds, and from what.
 *
 * Photo sources are the Stitch-generated assets in assets/stitch/. Menu items
 * are read straight out of src/content/menu.ts so the two never drift — add an
 * item there and it gets a thumbnail on the next `npm run images`.
 */
import { readFileSync } from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "../..");

export const BRAND = {
  name: "Boba House",
  ogPhoto: "img10",
  ogTitle: "Boba & Bites",
  ogSubtitle: "Artisanal bubble tea in Launceston, Tasmania",
};

/**
 * slot -> { src, width, height }. Output ratios match the component that
 * renders them, so nothing is cropped twice.
 */
export const PHOTOS = {
  "hero-cups": { src: "img10", width: 1440, height: 810 },
  "why-ingredients": { src: "img14", width: 1200, height: 750 },
  "why-snacks": { src: "img25", width: 1200, height: 750 },
  "why-community": { src: "img23", width: 1200, height: 750 },
  "gallery-feature": { src: "img16", width: 1200, height: 900 },
  "gallery-snacks": { src: "img19", width: 960, height: 600 },
  "gallery-interior": { src: "img12", width: 960, height: 600 },
  "orders-counter": { src: "img01", width: 1200, height: 900, position: "top" },
  "feat-brown-sugar-milk": { src: "img02", width: 900, height: 675 },
  "feat-chicken-bites": { src: "img25", width: 900, height: 675 },
  "feat-taro-milk-tea": { src: "img11", width: 900, height: 675 },
  "feat-fried-chicken": { src: "img08", width: 900, height: 675 },
};

/**
 * The five cups in the lineup shot each carry their flavour name printed on
 * the cup, so a crop is only ever used for the flavour it actually shows —
 * pointing "Taro Milk Tea" at a grape soda would mislabel the drink.
 */
const CUP = (left) => ({ src: "img10", crop: { left, top: 236, width: 200, height: 404 } });
const CUP_STRAWBERRY_MATCHA = CUP(215); // reads "Strawberry Matcha Latte"
const CUP_BROWN_SUGAR = CUP(420); // reads "Brown Sugar Milk Tea"
const CUP_MANGO_PASSION = CUP(620); // reads "Mango Passion Fruit Tea"
const CUP_TARO = CUP(820); // reads "Taro Milk Tea"
const CUP_THAI = CUP(1015); // reads "Classic Thai Milk Tea"

/** Two distinct subjects inside the tea-leaves-and-honey still life. */
const LEAVES = { src: "img14", crop: { left: 250, top: 170, width: 430, height: 430 } };
const BREWED_CUP = { src: "img14", crop: { left: 840, top: 250, width: 430, height: 430 } };

/** Source dimensions, for computing crop windows. */
const DIMS = {
  img01: [768, 1376],
  img03: [1408, 768],
  img04: [1408, 768],
  img07: [1408, 768],
  img11: [1408, 768],
  img12: [704, 1520],
  img21: [1408, 768],
  img24: [1408, 768],
};

/**
 * A square window slid along the source's long axis.
 *
 * `position` alone is not enough: cropping a landscape source to a square only
 * has horizontal slack, so "top" and "bottom" resolve to the same pixels and
 * the outputs come out byte-identical. Sliding an explicit window guarantees a
 * distinct crop for every reuse. `t` runs 0 (start) → 1 (end).
 */
function window_(src, t) {
  const [w, h] = DIMS[src];
  const size = Math.min(w, h);
  const slack = Math.max(w, h) - size;
  const offset = Math.round(slack * Math.min(Math.max(t, 0), 1));
  return w >= h
    ? { src, crop: { left: offset, top: 0, width: size, height: size } }
    : { src, crop: { left: 0, top: offset, width: size, height: size } };
}

/**
 * img05 is a phone-app mock, not a plain photograph — status bar, back arrow
 * and a "$100" price panel. The product shot occupies y 252–1152; slide a
 * square window inside that band only.
 */
const strawberry = (t) => ({
  src: "img05",
  crop: { left: 0, top: 252 + Math.round(132 * t), width: 768, height: 768 },
});

/* Unlabelled drinks, safe to reuse across a flavour family. */
const mango = (t) => window_("img07", t);
const creamy = (t) => window_("img03", t);
const caramel = (t) => window_("img04", t);
const matcha = (t) => window_("img24", t);
const taroGlass = (t) => window_("img11", t);
const taroCan = (t) => window_("img21", t);
const barista = (t) => window_("img12", t);
const brewPour = (t) => window_("img01", t);

/**
 * Every menu item maps to a real photograph — there are 22 source images for
 * 64 items, so a source is reused across a flavour family. `position` varies
 * the framing between reuses so repeats do not render pixel-identical.
 * Keyed by item id in src/content/menu.ts.
 */
export const MENU_PHOTOS = {
  /* Brewed Tea */
  "jasmine-green-tea": LEAVES,
  "oolong-tea": brewPour(0.45),
  "assam-black-tea": BREWED_CUP,

  /* Tea and Flavour */
  "strawberry-green-tea": strawberry(0.0),
  "guava-green-tea": strawberry(0.18),
  "grapefruit-green-tea": mango(1.0),
  "peach-jasmine-green-tea": mango(0.0),
  "lychee-oolong-tea": creamy(0.5),
  "passionfruit-jasmine-green-tea": mango(0.5),
  "winter-melon-assam-black-tea": creamy(0.15),
  "mango-jasmine-green-tea": CUP_MANGO_PASSION,
  "dragon-fruit-black-tea": strawberry(0.36),
  "grape-green-tea": taroGlass(0.5),
  "kiwi-green-tea": matcha(0.0),
  "watermelon-black-tea": strawberry(0.54),
  "lychee-green-tea": matcha(0.25),
  "peach-black-tea": mango(0.18),
  "passionfruit-black-tea": mango(0.32),

  /* Milk Tea */
  "brown-sugar-milk": CUP_BROWN_SUGAR,
  "taro-milk-tea": CUP_TARO,
  "jasmine-green-milk-tea": matcha(0.5),
  "matcha-milk-tea": matcha(0.75),
  "mango-milk-tea": mango(0.62),
  "coconut-milk-tea": creamy(1.0),
  "chocolate-milk-tea": caramel(0.5),
  "honeydew-milk-tea": matcha(1.0),
  "strawberry-milk-tea": strawberry(0.72),
  "classic-milk-tea": caramel(0.0),
  "oolong-milk-tea": creamy(0.0),
  "thai-milk-tea": CUP_THAI,
  "peach-olong-milk-tea": caramel(0.25),
  "watermelon-milk-tea": strawberry(0.9),
  "strawberry-matcha": CUP_STRAWBERRY_MATCHA,

  /* Snack and desserts */
  "taiwanese-chicken-bites": { src: "img25", position: "attention" },
  "original-large-fried-chicken": { src: "img08", position: "attention" },
  "chicken-nuggets-and-chips": { src: "img19", position: "attention" },
  "calamari-squid-rings-and-chips": { src: "img20", position: "attention" },
  "flathead-and-chips": { src: "img19", position: "left" },

  /* Smoothie */
  "mango-smoothie": mango(0.85),
  "mix-berry-smoothie": taroGlass(0.0),
  "strawberry-smoothie": strawberry(0.27),
  "lychee-smoothie": creamy(0.32),
  "dragon-fruit-smoothie": strawberry(0.45),
  "watermelon-smoothie": strawberry(0.63),

  /* Slushie */
  "mango-slushie": mango(0.72),
  "lychee-slushie": taroCan(0.0),
  "strawberry-slushie": strawberry(0.09),
  "taro-slushie": taroGlass(0.25),
  "mix-berry-slushie": taroCan(0.5),
  "passionfruit-slushie": mango(0.08),
  "matcha-frappe": matcha(0.62),
  "milo-slushie": caramel(1.0),
  "grape-slushie": taroGlass(1.0),
  "watermelon-slushie": strawberry(1.0),
  "chocolate-frappe": caramel(0.75),

  /* Popping Soda */
  "grapefruit-soda": mango(0.55),
  "passionfruit-and-mango-soda": mango(0.42),
  "wintermelon-soda": creamy(0.72),
  "peach-soda": mango(0.25),
  "strawberry-soda": strawberry(0.81),
  "lychee-soda": barista(0.5),
  "mango-soda": mango(0.92),
  "grape-soda": taroCan(0.85),
  "kiwi-soda": matcha(0.38),
};

/** Parse the category id + item(...) tuples out of the content module. */
export function readMenuItems() {
  const src = readFileSync(path.join(ROOT, "src/content/menu.ts"), "utf8");
  const items = [];
  let categoryId = null;

  for (const line of src.split("\n")) {
    const cat = line.match(/^\s{4}id:\s*"([a-z0-9-]+)",/);
    if (cat) {
      categoryId = cat[1];
      continue;
    }
    const it = line.match(/^\s*item\(\s*"([^"]+)",\s*("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/);
    if (it && categoryId) {
      const name = it[2].slice(1, -1).replace(/\\"/g, '"');
      items.push({ id: it[1], name, categoryId });
    }
  }

  if (items.length === 0) {
    throw new Error("manifest: parsed 0 menu items from src/content/menu.ts");
  }
  return items;
}

export const MENU_THUMBS = readMenuItems();
