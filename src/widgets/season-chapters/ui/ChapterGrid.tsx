import Link from "next/link";
import { EpisodeCard, type EpisodeMeta } from "@/entities/episode";
import type { SeasonView } from "@/entities/season";
import { cn } from "@/shared/lib/utils";
import { Reveal } from "@/shared/ui";

export function ChapterGrid({
  season,
  seasons,
  episodes,
}: {
  season: SeasonView;
  seasons: SeasonView[];
  episodes: EpisodeMeta[];
}) {
  // Episodes without an illustration borrow one from the season, in turn.
  const covers = episodes.map((e) => e.cover).filter((c): c is string => !!c);
  const fallback = covers.length ? covers : [season.art];

  return (
    <main className="mx-auto flex max-w-[1240px] flex-col gap-8 px-[clamp(20px,4vw,40px)] pb-[90px] pt-16 xl:px-0">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="m-0 font-heading text-[44px] font-normal">Chapters</h2>
        <nav aria-label="Seasons" className="flex gap-2.5">
          {seasons.map((s) => {
            const current = s.slug === season.slug;
            return (
              <Link
                key={s.slug}
                href={`/stories/${s.slug}`}
                aria-current={current ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-11 items-center rounded-full border px-[22px] text-[15px] tracking-[0.08em] no-underline",
                  current
                    ? "text-ink-night hover:text-ink-night"
                    : "border-moon-cream/30 text-moon-cream hover:border-rune-cyan hover:text-rune-cyan",
                )}
                style={
                  current
                    ? { background: s.accent, borderColor: s.accent }
                    : undefined
                }
              >
                {s.title}
              </Link>
            );
          })}
        </nav>
      </div>
      <Reveal
        stagger={0.06}
        y={30}
        className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-5"
      >
        {episodes.map((e, i) => (
          <EpisodeCard
            key={e.slug}
            episode={e}
            accent={season.accent}
            roman={season.roman}
            art={e.cover ?? fallback[i % fallback.length]}
          />
        ))}
      </Reveal>
    </main>
  );
}
