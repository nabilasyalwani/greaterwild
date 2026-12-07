import "server-only";
import { readContentJson } from "@/shared/lib/content";
import type { Author } from "./model";

const author = readContentJson<Author>("memoriam.json");

export function getAuthor(): Author {
  return author;
}
