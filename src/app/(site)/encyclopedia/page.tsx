import type { Metadata } from "next";
import { getSupportingCast, getThirteen } from "@/entities/character/server";
import { getEncyclopedia } from "@/entities/encyclopedia-entry/server";
import { CharacterSelect } from "@/widgets/character-select";

export const metadata: Metadata = {
  title: "Encyclopedia",
  description:
    "The thirteen, their families and friends, and the places, events and mysteries of GreaterWild.",
};

export default function EncyclopediaPage() {
  return (
    <CharacterSelect
      thirteen={getThirteen()}
      supporting={getSupportingCast()}
      encyclopedia={getEncyclopedia()}
    />
  );
}
