import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { episodeTitle, termsIn } from "@/entities/episode";
import {
  getAdjacentEpisodes,
  getEpisode,
  getEpisodes,
} from "@/entities/episode/server";
import { resolveTerms } from "@/entities/encyclopedia-entry/server";
import { getNextSeason, getSeason, getSeasons } from "@/entities/season/server";
import { ReaderView } from "@/widgets/reader-view";

type Props = PageProps<"/stories/[season]/[episode]">;

export function generateStaticParams() {
  return getSeasons().flatMap((s) =>
    getEpisodes(s.slug).map((e) => ({ season: s.slug, episode: e.slug })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { season, episode } = await params;
  const s = getSeason(season);
  const e = s && getEpisode(season, episode);
  return s && e ? { title: `${episodeTitle(e)} · ${s.title}` } : {};
}

export default async function EpisodePage({ params }: Props) {
  const { season: seasonSlug, episode: slug } = await params;
  const season = getSeason(seasonSlug);
  const episode = season && getEpisode(seasonSlug, slug);
  if (!season || !episode) notFound();

  const nextSeason = getNextSeason(season);
  const { next } = getAdjacentEpisodes(
    season.slug,
    episode.number,
    nextSeason?.slug,
  );
  const nextSeasonTitle =
    next && next.seasonSlug !== season.slug ? nextSeason!.title : season.title;

  return (
    <ReaderView
      episode={episode}
      season={season}
      episodes={getEpisodes(season.slug)}
      next={next ? { ...next, seasonTitle: nextSeasonTitle } : null}
      terms={resolveTerms(termsIn(episode.blocks))}
    />
  );
}
