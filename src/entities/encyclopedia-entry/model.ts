export type EntryCategory =
  "places" | "events" | "abilities" | "artifacts" | "mysteries";

export type EncyclopediaEntry = {
  slug: string;
  title: string;
  note: string;
  /** Words in the manuscripts that link here via [[term]]. */
  aliases?: string[];
  runes?: string;
};

export type Encyclopedia = Record<EntryCategory, EncyclopediaEntry[]>;

export const CATEGORY_INFO: Record<
  EntryCategory,
  { title: string; kind: string; intro: string; runes: string }
> = {
  places: {
    title: "Places",
    kind: "Place",
    intro: "Where the story happened.",
    runes: "ᛈᛚᚨᚲᛖᛊ",
  },
  events: {
    title: "Events",
    kind: "Event",
    intro: "The turning points of the archive.",
    runes: "ᛖᚹᛖᚾᛏᛊ",
  },
  abilities: {
    title: "Abilities",
    kind: "Ability",
    intro:
      "Each member’s gift. The originals never named them, so this list is still being written.",
    runes: "ᚷᛁᚠᛏᛊ",
  },
  artifacts: {
    title: "Artifacts",
    kind: "Artifact",
    intro: "Objects the family carries and keeps.",
    runes: "ᚱᛖᛚᛁᚲᛊ",
  },
  mysteries: {
    title: "Unsealed Mysteries",
    kind: "Unsealed",
    intro:
      "Questions the story leaves open on purpose, to remember and wonder about.",
    runes: "ᚢᚾᛊᛖᚨᛚᛖᛞ",
  },
};

/** A [[term]] in a manuscript, resolved to its entry. */
export type TermRef = {
  category: EntryCategory;
  slug: string;
  title: string;
  note: string;
};
