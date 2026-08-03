import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import type { SanityClient } from "@sanity/client";

/* Uploads the committed WebP files from public/images into Sanity.

   We upload the *derivatives*, not the assets/stitch originals. The
   derivatives are already cropped exactly as the site renders them today, so
   the migration stays pixel-identical; uploading originals would reset all 77
   crops to centre and silently restyle the whole site. Editors can re-upload a
   full-resolution original per image later and drag the hotspot — that is a
   deliberate, visible change rather than a side effect of a data migration. */

const ROOT = path.resolve(import.meta.dirname, "../../..");

export type AssetMap = Map<string, string>;

/** "/images/hero-cups.114de24a.webp" -> "hero-cups.webp".
    The content hash was how the old pipeline busted caches; Sanity asset URLs
    are content-addressed already, so keeping it would just make the Media
    browser unreadable. */
function cleanFilename(src: string): string {
  const base = path.basename(src);
  return base.replace(/\.[0-9a-f]{8}(\.[a-z0-9]+)$/i, "$1");
}

async function uploadOne(
  client: SanityClient,
  src: string,
  stats: { uploaded: number; reused: number },
): Promise<string> {
  const buffer = await readFile(path.join(ROOT, "public", src));
  const sha1 = createHash("sha1").update(buffer).digest("hex");

  // Sanity dedupes identical bytes server-side anyway, but asking first makes
  // a re-run cheap and lets the script report honestly what it did.
  const existing = await client.fetch<string | null>(
    '*[_type == "sanity.imageAsset" && sha1hash == $sha1][0]._id',
    { sha1 },
  );
  if (existing) {
    stats.reused += 1;
    return existing;
  }

  const ext = path.extname(src).toLowerCase();
  const asset = await client.assets.upload("image", buffer, {
    filename: cleanFilename(src),
    contentType: ext === ".jpg" || ext === ".jpeg" ? "image/jpeg" : "image/webp",
  });
  stats.uploaded += 1;
  return asset._id;
}

/** Uploads with a small concurrency pool. 77 files serially is ~2 minutes. */
export async function uploadAll(
  client: SanityClient,
  entries: { key: string; src: string }[],
  { concurrency = 5 }: { concurrency?: number } = {},
): Promise<AssetMap> {
  const map: AssetMap = new Map();
  const stats = { uploaded: 0, reused: 0 };
  const queue = [...entries];

  async function worker() {
    for (;;) {
      const entry = queue.shift();
      if (!entry) return;
      map.set(entry.key, await uploadOne(client, entry.src, stats));
      const done = map.size;
      if (done % 10 === 0 || done === entries.length) {
        console.log(`  ${done}/${entries.length} images`);
      }
    }
  }

  await Promise.all(
    Array.from({ length: Math.min(concurrency, queue.length) }, worker),
  );

  console.log(`  ${stats.uploaded} uploaded, ${stats.reused} already present`);
  return map;
}

/** Builds the `figure` object a document field expects. */
export function figure(assets: AssetMap, key: string, alt: string) {
  const ref = assets.get(key);
  if (!ref) throw new Error(`No uploaded asset for image slot "${key}"`);
  return {
    _type: "figure",
    asset: { _type: "reference", _ref: ref },
    alt,
  };
}
