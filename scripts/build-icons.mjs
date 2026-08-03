/**
 * Icon set. Run with `npm run icons`.
 *
 * Produces:
 *   public/icon-192.png, icon-512.png   web manifest icons
 *   public/apple-icon.png               iOS home screen
 *   public/favicon.png                  32px PNG favicon
 *   src/app/favicon.ico                 must live at the top of app/
 *
 * This is all that remains of the old image pipeline. Photography and menu
 * thumbnails are Sanity assets now, served from cdn.sanity.io. What is left is
 * app-shell chrome: it belongs to the brand mark rather than to content, no
 * editor should be swapping it, and favicon.ico has to physically exist at
 * src/app/favicon.ico for the file convention to pick it up.
 *
 * public/og.jpg is also still served — as the fallback social card when no
 * image is set in Sanity — but it is a committed static file now rather than
 * something generated here, since generating it needed the brand copy and
 * source photography that have both moved into the CMS.
 */
import sharp from "sharp";
import { writeFile } from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const PUBLIC = path.join(ROOT, "public");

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
