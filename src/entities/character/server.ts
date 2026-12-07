import "server-only";
import { readContentJson } from "@/shared/lib/content";
import { getImageMeta } from "@/shared/lib/images";
import { shortNameOf } from "./lib";
import type { Character, CharacterView, PartnerRef } from "./model";

/**
 * The only place that reads content/characters.json. Read once per process:
 * the file is part of the build, so it never changes at runtime.
 */
const all: CharacterView[] = readContentJson<Character[]>(
  "characters.json",
).map((c) => ({ ...c, artBlur: getImageMeta(c.art)?.blurDataURL ?? null }));

const bySlug = new Map(all.map((c) => [c.slug, c]));

export function getCharacters(): CharacterView[] {
  return all;
}

/** The thirteen, in number order. */
export function getThirteen(): CharacterView[] {
  return all
    .filter((c) => c.group === "thirteen")
    .sort((a, b) => (a.number ?? 99) - (b.number ?? 99));
}

export function getSupportingCast(): CharacterView[] {
  return all.filter((c) => c.group === "supporting");
}

export function getCharacter(slug: string): CharacterView | null {
  return bySlug.get(slug) ?? null;
}

export function resolvePartner(c: Character): PartnerRef | null {
  if (!c.partner) return null;
  const other = bySlug.get(c.partner);
  return other
    ? { slug: other.slug, name: shortNameOf(other) }
    : { slug: null, name: c.partner };
}

/** Previous and next character within the same group, wrapping around. */
export function getNeighbours(c: Character): {
  prev: CharacterView;
  next: CharacterView;
} {
  const group = c.group === "thirteen" ? getThirteen() : getSupportingCast();
  const i = group.findIndex((x) => x.slug === c.slug);
  return {
    prev: group[(i - 1 + group.length) % group.length],
    next: group[(i + 1) % group.length],
  };
}
