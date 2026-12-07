import "server-only";
import { readContentJson } from "@/shared/lib/content";
import type { Encyclopedia, EntryCategory, TermRef } from "./model";

const data = readContentJson<Encyclopedia>("encyclopedia.json");

export function getEncyclopedia(): Encyclopedia {
  return data;
}

export function getEntries(category: EntryCategory) {
  return data[category] ?? [];
}

const norm = (s: string) => s.trim().toLowerCase();

/** Look up the entry a manuscript [[term]] points to, by alias or title. */
export function findTerm(term: string): TermRef | null {
  const t = norm(term);
  for (const category of Object.keys(data) as EntryCategory[]) {
    for (const e of data[category]) {
      const names = [e.title, e.slug, ...(e.aliases ?? [])].map(norm);
      if (names.includes(t)) {
        return { category, slug: e.slug, title: e.title, note: e.note };
      }
    }
  }
  return null;
}

/** Resolve a list of manuscript terms, keyed by lower-case term. */
export function resolveTerms(terms: string[]): Record<string, TermRef> {
  const out: Record<string, TermRef> = {};
  for (const t of terms) {
    const ref = findTerm(t);
    if (ref) out[t.toLowerCase()] = ref;
  }
  return out;
}
