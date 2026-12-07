import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { episodeHref } from "@/entities/episode";
import { getEpisodes } from "@/entities/episode/server";
import { getNextSeason, getSeason, getSeasons } from "@/entities/season/server";
import { DriftingSky } from "@/widgets/drifting-sky";
import {
  ChapterGrid,
  SeasonBanner,
  SeasonOutro,
} from "@/widgets/season-chapters";

export function generateStaticParams() {
  return getSeasons().map((s) => ({ season: s.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/stories/[season]">): Promise<Metadata> {
  const season = getSeason((await params).season);
  return season ? { title: season.title, description: season.blurb } : {};
}

export default async function SeasonPage({
  params,
}: PageProps<"/stories/[season]">) {
  const season = getSeason((await params).season);
  if (!season) notFound();
  const episodes = getEpisodes(season.slug);
  const next = getNextSeason(season);

  return (
    <div className="relative isolate -mt-[92px] pt-[92px]">
      <DriftingSky />
      <SeasonBanner
        season={season}
        episodeCount={episodes.length}
        firstEpisodeHref={episodes[0] ? episodeHref(episodes[0]) : null}
      />
      <ChapterGrid season={season} seasons={getSeasons()} episodes={episodes} />
      <SeasonOutro
        next={next}
        nextEpisodeCount={next ? getEpisodes(next.slug).length : 0}
      />
    </div>
  );
}
