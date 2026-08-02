/**
 * Image pipeline. Run with `npm run images`.
 *
 * Produces every raster asset the site serves:
 *   public/images/<slot>.webp        photography, WebP
 *   public/images/<slot>.jpg         JPEG fallback for the same slot
 *   public/images/menu/<id>.webp     one flavour-accurate thumbnail per item
 *   public/og.jpg                    1200x630 social card
 *   public/icon-*.png, favicon.ico   icon set
 *
 * Sources are the Stitch-generated photographs staged in assets/stitch/.
 * Menu thumbnails are rasterised from scripts/lib/drink-svg.mjs.
 */
import sharp from "sharp";
import { mkdir, writeFile, rm } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";
import { itemThumbSvg } from "./lib/drink-svg.mjs";
import { mapSvg } from "./lib/map-svg.mjs";
import { MENU_THUMBS, MENU_PHOTOS, PHOTOS, BRAND } from "./lib/manifest.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC = path.join(ROOT, "assets/stitch");
const OUT = path.join(ROOT, "public/images");
const MENU_OUT = path.join(OUT, "menu");
const PUBLIC = path.join(ROOT, "public");

/* Rebuilt from scratch so stale fingerprinted files never accumulate. */
await rm(OUT, { recursive: true, force: true });
await mkdir(MENU_OUT, { recursive: true });

/**
 * key -> public path, written to src/lib/image-manifest.json.
 *
 * The content hash goes in the *filename*, not a query string: replacing a
 * slot's artwork then produces a genuinely new URL, so neither Next's image
 * optimiser nor the browser can serve the old bytes. A `?v=` query would do
 * the same but requires opening up `images.localPatterns` to arbitrary search
 * params, which lets anyone spam the optimiser with URL variants.
 */
const manifest = {};

/** Write `<dir>/<name>.<hash>.<ext>` and record it under `key`. */
async function emit(key, dir, name, ext, buf, { record = true } = {}) {
  const hash = createHash("md5").update(buf).digest("hex").slice(0, 8);
  const file = `${name}.${hash}.${ext}`;
  await writeFile(path.join(dir, file), buf);
  if (record) {
    const rel = path.relative(PUBLIC, path.join(dir, file));
    manifest[key] = `/${rel.split(path.sep).join("/")}`;
  }
}

/* ── Photography ───────────────────────────────────────────────────────── */

let photoCount = 0;
for (const [slot, spec] of Object.entries(PHOTOS)) {
  const input = path.join(SRC, `${spec.src}.jpg`);
  const base = sharp(input).rotate();

  const pipeline = spec.crop
    ? base.extract(spec.crop).resize(spec.width, spec.height, { fit: "cover" })
    : base.resize(spec.width, spec.height, { fit: "cover", position: spec.position ?? "centre" });

  const buf = await pipeline.toBuffer();

  const webp = await sharp(buf).webp({ quality: 82 }).toBuffer();
  const jpg = await sharp(buf).jpeg({ quality: 80, mozjpeg: true }).toBuffer();
  await emit(slot, OUT, slot, "webp", webp);
  await emit(slot, OUT, slot, "jpg", jpg, { record: false });
  photoCount++;
}
console.log(`photos      ${photoCount} slots -> webp + jpg`);

/* ── Menu thumbnails ───────────────────────────────────────────────────── */

let thumbCount = 0;
let thumbPhotoCount = 0;
const unmapped = [];

for (const { id, name, categoryId } of MENU_THUMBS) {
  const photo = MENU_PHOTOS[id];

  if (photo) {
    const spec = typeof photo === "string" ? { src: photo } : photo;
    let pipe = sharp(path.join(SRC, `${spec.src}.jpg`)).rotate();
    if (spec.crop) pipe = pipe.extract(spec.crop);
    const buf = await pipe
      .resize(320, 320, { fit: "cover", position: spec.position ?? "attention" })
      .webp({ quality: 82 })
      .toBuffer();
    await emit(`menu/${id}`, MENU_OUT, id, "webp", buf);
    thumbPhotoCount++;
  } else {
    // Fallback only — every id should be mapped in MENU_PHOTOS.
    unmapped.push(id);
    const buf = await sharp(Buffer.from(itemThumbSvg(name, categoryId, 320)))
      .resize(320, 320)
      .webp({ quality: 88 })
      .toBuffer();
    await emit(`menu/${id}`, MENU_OUT, id, "webp", buf);
    thumbCount++;
  }
}

console.log(`menu thumbs ${thumbPhotoCount} photo + ${thumbCount} generated -> webp`);
if (unmapped.length) {
  console.warn(`  ⚠ no photograph mapped for: ${unmapped.join(", ")}`);
}

/* ── Locator map ───────────────────────────────────────────────────────── */

/* Fallback only: the Visit card embeds a live Google Map. This still image is
   what shows if the embed is blocked or JavaScript-free. */
const mapBuf = await sharp(Buffer.from(mapSvg(1200, 900))).toBuffer();
await emit(
  "map-launceston",
  OUT,
  "map-launceston",
  "webp",
  await sharp(mapBuf).webp({ quality: 88 }).toBuffer(),
);
console.log("map         1200x900 -> webp");

/* ── Social card ───────────────────────────────────────────────────────── */

const ogBase = await sharp(path.join(SRC, `${BRAND.ogPhoto}.jpg`))
  .resize(1200, 630, { fit: "cover", position: "attention" })
  .toBuffer();

/** Brand copy goes into SVG markup — "Boba & Bites" must not break the parse. */
const xml = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[c],
  );

/* Warm scrim so the wordmark stays legible over the photograph. */
const ogOverlay = Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs>
    <linearGradient id="scrim" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1E1512" stop-opacity="0.72"/>
      <stop offset="0.45" stop-color="#1E1512" stop-opacity="0.28"/>
      <stop offset="1" stop-color="#1E1512" stop-opacity="0.80"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#scrim)"/>
  <text x="72" y="132" font-family="Quicksand, Trebuchet MS, sans-serif" font-size="52" font-weight="700" fill="#FFF8F6">${xml(BRAND.name)}</text>
  <text x="72" y="470" font-family="Quicksand, Trebuchet MS, sans-serif" font-size="76" font-weight="700" fill="#FFF8F6">${xml(BRAND.ogTitle)}</text>
  <text x="72" y="530" font-family="Plus Jakarta Sans, Helvetica, sans-serif" font-size="30" fill="#F2DCC0">${xml(BRAND.ogSubtitle)}</text>
  <rect x="72" y="562" width="86" height="5" rx="2.5" fill="#C08B4E"/>
</svg>`);

await sharp(ogBase)
  .composite([{ input: ogOverlay }])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile(path.join(PUBLIC, "og.jpg"));
console.log("og          1200x630 -> og.jpg");

/* ── Icons ─────────────────────────────────────────────────────────────── */

/** A boba cup mark on the brand cream, drawn to read at 16px. */
const iconSvg = (size) => `
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 100 100">
  <rect width="100" height="100" rx="22" fill="#1E1512"/>
  <rect x="24" y="20" width="52" height="9" rx="4.5" fill="#F2DCC0"/>
  <path d="M28 32 H72 L64 84 Q63.4 88 59 88 H41 Q36.6 88 36 84 Z" fill="#F6E7D2"/>
  <path d="M36.6 60 H63.4 L59 84 Q58.6 88 55 88 H45 Q41.4 88 41 84 Z" fill="#C08A52"/>
  <g fill="#3B2317">
    <circle cx="44" cy="76" r="4.4"/><circle cx="56" cy="79" r="4.4"/><circle cx="52" cy="68" r="4.4"/>
  </g>
  <rect x="52" y="6" width="7" height="26" rx="3.5" fill="#C08B4E" transform="rotate(-10 55 19)"/>
</svg>`;

for (const size of [192, 512]) {
  await sharp(Buffer.from(iconSvg(size)))
    .resize(size, size)
    .png()
    .toFile(path.join(PUBLIC, `icon-${size}.png`));
}
await sharp(Buffer.from(iconSvg(180)))
  .resize(180, 180)
  .png()
  .toFile(path.join(PUBLIC, "apple-icon.png"));
await sharp(Buffer.from(iconSvg(32)))
  .resize(32, 32)
  .png()
  .toFile(path.join(PUBLIC, "favicon.png"));

/* .ico so legacy crawlers and pinned tabs resolve /favicon.ico */
const ico16 = await sharp(Buffer.from(iconSvg(16))).resize(16, 16).png().toBuffer();
const ico32 = await sharp(Buffer.from(iconSvg(32))).resize(32, 32).png().toBuffer();
await writeFile(path.join(ROOT, "src/app/favicon.ico"), await buildIco([ico16, ico32]));
console.log("icons       favicon.ico, favicon.png, apple-icon, 192, 512");

/* ── Cache-busting manifest ────────────────────────────────────────────── */

await writeFile(
  path.join(ROOT, "src/lib/image-manifest.json"),
  `${JSON.stringify(manifest, null, 2)}\n`,
);
console.log(`manifest    ${Object.keys(manifest).length} fingerprinted paths`);

/**
 * Minimal ICO container around PNG frames — Windows and every modern browser
 * accept PNG-compressed ICO entries, so no BMP encoding is needed.
 */
async function buildIco(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(pngs.length, 4);

  let offset = 6 + pngs.length * 16;
  const dirs = [];
  for (const png of pngs) {
    const meta = await sharp(png).metadata();
    const d = Buffer.alloc(16);
    d.writeUInt8(meta.width >= 256 ? 0 : meta.width, 0);
    d.writeUInt8(meta.height >= 256 ? 0 : meta.height, 1);
    d.writeUInt8(0, 2);
    d.writeUInt8(0, 3);
    d.writeUInt16LE(1, 4);
    d.writeUInt16LE(32, 6);
    d.writeUInt32LE(png.length, 8);
    d.writeUInt32LE(offset, 12);
    dirs.push(d);
    offset += png.length;
  }
  return Buffer.concat([header, ...dirs, ...pngs]);
}



