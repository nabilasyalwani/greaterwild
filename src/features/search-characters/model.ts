import type { Character } from "@/entities/character";

/** Case- and accent-insensitive match on full name or short name. */
export function filterCharacters<
  T extends Pick<Character, "name" | "shortName">,
>(list: T[], query: string): T[] {
  const fold = (s: string) =>
    s
      .normalize("NFD")
      .replace(/\p{Diacritic}/gu, "")
      .toLowerCase();
  const q = fold(query.trim());
  if (!q) return list;
  return list.filter((c) =>
    [c.name, c.shortName ?? ""].some((n) => fold(n).includes(q)),
  );
}
