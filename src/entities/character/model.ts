export type CharacterGroup = "thirteen" | "supporting";

/** One row of content/characters.json. `null` means "not in the archive". */
export type Character = {
  slug: string;
  name: string;
  shortName: string | null;
  group: CharacterGroup;
  /** 1–13 for the thirteen; null for supporting cast. */
  number: number | null;
  firstSeason: number;
  role: string | null;
  gender: string | null;
  hair: string | null;
  personality: string | null;
  /** A character slug when they have a profile, otherwise free text. */
  partner: string | null;
  born: string | null;
  ability: string | null;
  accent: string | null;
  runes: string | null;
  tagline: string | null;
  bio: string | null;
  art: string | null;
};

/** A character as handed to pages: art size and blur preview resolved. */
export type CharacterView = Character & {
  artBlur: string | null;
};

export type PartnerRef = { name: string; slug: string | null };
