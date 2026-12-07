"use client";

import Link from "next/link";
import { episodeHref, episodeNo, type EpisodeLink } from "@/entities/episode";

/** Every episode of the season, current one marked. Used beside the text and in the mobile sidebar. */
export function ChapterList({
  episodes,
  current,
  accent,
  onNavigate,
}: {
  episodes: EpisodeLink[];
  current: number;
  accent: string;
  onNavigate?: () => void;
}) {
  return (
    <ul className="m-0 flex list-none flex-col gap-1 p-0">
      {episodes.map((e) => {
        const isCurrent = e.number === current;
        return (
          <li key={e.slug}>
            <Link
              href={episodeHref(e)}
              onClick={onNavigate}
              aria-current={isCurrent ? "page" : undefined}
              className="flex min-h-[46px] items-center gap-3.5 rounded-lg px-3.5 text-[15px] text-inherit no-underline opacity-70 hover:bg-mist/[0.12] hover:text-inherit hover:opacity-100"
              style={
                isCurrent
                  ? {
                      opacity: 1,
                      background: `color-mix(in srgb, ${accent} 12%, transparent)`,
                      boxShadow: `inset 3px 0 0 ${accent}`,
                    }
                  : undefined
              }
            >
              <span className="w-[26px] font-heading text-lg">
                {episodeNo(e.number)}
              </span>
              {e.label === "END" ? "The End" : `Episode ${e.number}`}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
