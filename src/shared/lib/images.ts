import "server-only";
import { readContentJson } from "./content";

/** Size and blur preview written by `npm run images` into content/images.json. */
export type ImageMeta = { width: number; height: number; blurDataURL: string };

let manifest: Record<string, ImageMeta> | null = null;

export function getImageMeta(src: string | null | undefined): ImageMeta | null {
  if (!src) return null;
  manifest ??= readContentJson<Record<string, ImageMeta>>("images.json");
  return manifest[src] ?? null;
}
