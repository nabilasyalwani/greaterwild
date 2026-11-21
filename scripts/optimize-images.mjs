#!/usr/bin/env node
/**
 * Compress the original art in `assets/` into web-ready WebP files in `public/art/`.
 *
 *   npm run images            # only converts new or changed images
 *   npm run images -- --force # rebuild everything
 *
 * For every image it also records width, height and a tiny blurred preview in
 * `content/images.json`, so pages can use <Image placeholder="blur"> without
 * layout shift. Originals in `assets/` are never modified.
 */
import { mkdir, readdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC_DIR = path.join(ROOT, "assets");
const OUT_DIR = path.join(ROOT, "public", "art");
const MANIFEST = path.join(ROOT, "content", "images.json");
const INPUT_EXT = new Set([
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".avif",
  ".tif",
  ".tiff",
]);

/** Per-folder limits: the first matching prefix wins. */
const PRESETS = [
  { prefix: "characters/", maxWidth: 1200, maxHeight: 1600, quality: 80 },
  { prefix: "stories/", maxWidth: 1000, maxHeight: 1400, quality: 76 },
  { prefix: "backgrounds/", maxWidth: 2400, maxHeight: 1600, quality: 72 },
  { prefix: "", maxWidth: 1600, maxHeight: 1600, quality: 78 },
];

/**
 * Compress one image to WebP.
 * - Respects EXIF rotation, strips metadata.
 * - Only shrinks (never upscales) to fit inside maxWidth × maxHeight.
 * - Returns the output size info plus a ~16px blur placeholder data URL.
 *
 * @param {string} input   path to the source image
 * @param {string} output  path to the .webp to write
 * @param {{ maxWidth?: number, maxHeight?: number, quality?: number }} [options]
 */
export async function optimizeImage(
  input,
  output,
  { maxWidth = 1600, maxHeight = 1600, quality = 78 } = {},
) {
  const source = await readFile(input);
  const pipeline = sharp(source, { failOn: "none" })
    .rotate()
    .resize({
      width: maxWidth,
      height: maxHeight,
      fit: "inside",
      withoutEnlargement: true,
    });

  const { data, info } = await pipeline
    .clone()
    .webp({ quality, effort: 5, smartSubsample: true })
    .toBuffer({ resolveWithObject: true });

  const blur = await pipeline
    .clone()
    .resize(16, 16, { fit: "inside" })
    .webp({ quality: 40 })
    .toBuffer();

  await mkdir(path.dirname(output), { recursive: true });
  await writeFile(output, data);

  return {
    width: info.width,
    height: info.height,
    bytesIn: source.length,
    bytesOut: data.length,
    blurDataURL: `data:image/webp;base64,${blur.toString("base64")}`,
  };
}

async function* walk(dir) {
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else if (INPUT_EXT.has(path.extname(entry.name).toLowerCase())) yield full;
  }
}

const kb = (n) => `${(n / 1024).toFixed(0)} KB`;

async function main() {
  const force = process.argv.includes("--force");
  let manifest = {};
  try {
    manifest = JSON.parse(await readFile(MANIFEST, "utf8"));
  } catch {}

  const next = {};
  let totalIn = 0;
  let totalOut = 0;
  let converted = 0;
  let skipped = 0;

  for await (const file of walk(SRC_DIR)) {
    const rel = path.relative(SRC_DIR, file).split(path.sep).join("/");
    const outRel = rel.replace(/\.[^.]+$/, ".webp");
    const outFile = path.join(OUT_DIR, outRel);
    const publicPath = `/art/${outRel}`;
    const preset = PRESETS.find((p) => rel.startsWith(p.prefix));

    const [srcStat, outStat] = await Promise.all([
      stat(file),
      stat(outFile).catch(() => null),
    ]);
    if (
      !force &&
      outStat &&
      outStat.mtimeMs >= srcStat.mtimeMs &&
      manifest[publicPath]
    ) {
      next[publicPath] = manifest[publicPath];
      skipped++;
      continue;
    }

    try {
      const r = await optimizeImage(file, outFile, preset);
      next[publicPath] = {
        width: r.width,
        height: r.height,
        blurDataURL: r.blurDataURL,
      };
      totalIn += r.bytesIn;
      totalOut += r.bytesOut;
      converted++;
      const saved = Math.round((1 - r.bytesOut / r.bytesIn) * 100);
      console.log(
        `✓ ${rel} → ${publicPath}  ${kb(r.bytesIn)} → ${kb(r.bytesOut)} (${saved}% smaller, ${r.width}×${r.height})`,
      );
    } catch (err) {
      console.error(`✗ ${rel}: ${err.message}`);
      process.exitCode = 1;
    }
  }

  const sorted = Object.fromEntries(
    Object.entries(next).sort(([a], [b]) => a.localeCompare(b)),
  );
  await mkdir(path.dirname(MANIFEST), { recursive: true });
  await writeFile(MANIFEST, JSON.stringify(sorted, null, 2) + "\n");

  console.log(
    `\n${converted} converted, ${skipped} unchanged` +
      (converted
        ? ` · ${kb(totalIn)} → ${kb(totalOut)} (${Math.round((1 - totalOut / totalIn) * 100)}% smaller)`
        : ""),
  );
}

if (
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  await main();
}
