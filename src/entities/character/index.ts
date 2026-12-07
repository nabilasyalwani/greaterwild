// Client-safe public API. Data reading lives in "@/entities/character/server".
export type {
  Character,
  CharacterGroup,
  CharacterView,
  PartnerRef,
} from "./model";
export {
  accentOf,
  FIELD_FALLBACK,
  initialOf,
  numberLabel,
  numberPadded,
  shortNameOf,
  splitName,
  type ProfileField,
} from "./lib";
export { CharacterCard } from "./ui/CharacterCard";
export { CharacterPortrait } from "./ui/CharacterPortrait";
