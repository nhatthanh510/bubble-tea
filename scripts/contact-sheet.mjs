/**
 * Dev utility: builds a labelled contact sheet from the downloaded Stitch
 * assets so each one can be identified before it is assigned to a slot.
 * Not part of the build. Usage: node scripts/contact-sheet.mjs <rawDir> <out>
 */
import sharp from "sharp";

const RAW = process.argv[2];
const OUT = process.argv[3];

const cols = 5;
const cell = 250;
const pad = 6;
const labelH = 22;

const names = Array.from({ length: 25 }, (_, i) => String(i + 1).padStart(2, "0"));
const rows = Math.ceil(names.length / cols);
const W = cols * (cell + pad) + pad;
const H = rows * (cell + labelH + pad) + pad;

const layers = [];
for (let i = 0; i < names.length; i++) {
  const r = Math.floor(i / cols);
  const c = i % cols;
  const left = pad + c * (cell + pad);
  const top = pad + r * (cell + labelH + pad);

  layers.push({
    input: await sharp(`${RAW}/img${names[i]}.jpg`)
      .resize(cell, cell, { fit: "cover" })
      .toBuffer(),
    left,
    top,
  });

  layers.push({
    input: Buffer.from(
      `<svg width="${cell}" height="${labelH}"><rect width="100%" height="100%" fill="#111"/><text x="6" y="16" font-size="15" font-family="monospace" fill="#fff">img${names[i]}</text></svg>`,
    ),
    left,
    top: top + cell,
  });
}

await sharp({ create: { width: W, height: H, channels: 3, background: "#222" } })
  .composite(layers)
  .jpeg({ quality: 76 })
  .toFile(OUT);

console.log("wrote", OUT, W, "x", H);
