import "server-only";
import fs from "node:fs";
import path from "node:path";

/**
 * Read files from the project's `content/` folder.
 *
 * Synchronous on purpose: with Cache Components, synchronous file reads are
 * "predictable values", so pages built from them stay fully static.
 */
const CONTENT_DIR = path.join(process.cwd(), "content");

export function contentPath(...parts: string[]) {
  return path.join(CONTENT_DIR, ...parts);
}

export function readContentText(...parts: string[]): string {
  return fs.readFileSync(contentPath(...parts), "utf8");
}

export function readContentJson<T>(...parts: string[]): T {
  return JSON.parse(readContentText(...parts)) as T;
}

export function listContentDir(...parts: string[]): string[] {
  const dir = contentPath(...parts);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).sort();
}
