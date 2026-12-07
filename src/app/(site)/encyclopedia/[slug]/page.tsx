import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getCharacter,
  getCharacters,
  getNeighbours,
  resolvePartner,
} from "@/entities/character/server";
import { getEpisodes } from "@/entities/episode/server";
import { getSeasons } from "@/entities/season/server";
import { CharacterDossier } from "@/widgets/character-dossier";

type Props = PageProps<"/encyclopedia/[slug]">;

export function generateStaticParams() {
  return getCharacters().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCharacter((await params).slug);
  return c ? { title: c.name, description: c.personality ?? undefined } : {};
}

export default async function CharacterPage({ params }: Props) {
  const character = getCharacter((await params).slug);
  if (!character) notFound();
  const { prev, next } = getNeighbours(character);
  const seasons = getSeasons().map((s) => ({
    ...s,
    episodeCount: getEpisodes(s.slug).length,
  }));

  return (
    <CharacterDossier
      character={character}
      partner={resolvePartner(character)}
      seasons={seasons}
      prev={prev}
      next={next}
    />
  );
}
