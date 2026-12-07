import type { Character } from "./model";

const DEFAULT_ACCENT = "#89B1C3";

export const accentOf = (c: Pick<Character, "accent">) =>
  c.accent ?? DEFAULT_ACCENT;

export const shortNameOf = (c: Pick<Character, "shortName" | "name">) =>
  c.shortName ?? c.name.split(" ")[0];

export const initialOf = (c: Pick<Character, "name">) => c.name.charAt(0);

export const numberLabel = (c: Pick<Character, "number">) =>
  c.number ? `No. ${String(c.number).padStart(2, "0")}` : null;

export const numberPadded = (c: Pick<Character, "number">) =>
  c.number ? String(c.number).padStart(2, "0") : "—";

/** "Kai Rynjuu" → ["Kai", "Rynjuu"]; one-word names keep an empty last part. */
export function splitName(name: string): [string, string] {
  const [first, ...rest] = name.split(" ");
  return [first, rest.join(" ")];
}

/** What to show when the archive has no value for a field. */
export const FIELD_FALLBACK = {
  role: "Not yet revealed",
  gender: "Recorded in the lost archive",
  hair: "Not recorded",
  partner: "None yet",
  born: "Recorded in the lost archive",
  ability: "Not yet revealed",
} as const;

export type ProfileField = keyof typeof FIELD_FALLBACK;
