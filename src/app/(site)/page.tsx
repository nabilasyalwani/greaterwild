import { accentOf, numberLabel } from "@/entities/character";
import { getThirteen } from "@/entities/character/server";
import { getEntries } from "@/entities/encyclopedia-entry/server";
import { episodeHref } from "@/entities/episode";
import { getEpisodes } from "@/entities/episode/server";
import { getAuthor } from "@/entities/author/server";
import { getSeasons } from "@/entities/season/server";
import { HomeHero } from "@/widgets/home-hero";
import {
  HomeStats,
  MemoriamTeaser,
  UnsealedMysteries,
} from "@/widgets/home-sections";
import { SeasonSplit } from "@/widgets/season-split";
import { ThirteenCarousel, ThirteenIntro } from "@/widgets/thirteen-carousel";

export default function HomePage() {
  const thirteen = getThirteen();
  const seasons = getSeasons().map((s) => ({
    season: s,
    episodeCount: getEpisodes(s.slug).length,
  }));
  const episodes = seasons.reduce((n, s) => n + s.episodeCount, 0);
  const first = getEpisodes(seasons[0].season.slug)[0];
  const stars = thirteen.map((c) => ({
    slug: c.slug,
    name: c.name,
    role: c.role ?? "Not yet revealed",
    accent: accentOf(c),
    numberLabel: numberLabel(c) ?? "",
  }));

  return (
    <>
      <HomeHero stars={stars} firstEpisodeHref={episodeHref(first)} />
      <ThirteenIntro
        runes={thirteen.map((c) => c.runes ?? "").filter(Boolean)}
      />
      <ThirteenCarousel members={thirteen} />
      <SeasonSplit panels={[seasons[0], seasons[1]]} />
      <HomeStats
        stats={[
          {
            value: String(thirteen.length),
            label: "Core members",
            color: "#54F9FB",
          },
          { value: String(episodes), label: "Episodes", color: "#FA756A" },
          { value: String(seasons.length), label: "Seasons", color: "#FEC999" },
          { value: "2021", label: "First written", color: "#F7CCD6" },
        ]}
      />
      <UnsealedMysteries
        mysteries={getEntries("mysteries")}
        art={seasons[1].season.art}
      />
      <MemoriamTeaser authorName={getAuthor().name} />
    </>
  );
}
