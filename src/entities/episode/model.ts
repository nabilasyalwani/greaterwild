import type { Inline } from "@/shared/lib/markdown";

/** The header of one manuscript file, e.g. content/season-1/ep-01.md. */
export type EpisodeMeta = {
  seasonSlug: string;
  season: number;
  number: number;
  /** URL segment: "ep-01". */
  slug: string;
  /** Label from the original file: "EP 1", "END". */
  label: string;
  title: string | null;
  source: string | null;
  drive: string | null;
  /** First illustration in the manuscript, if any. */
  cover: string | null;
};

export type EpisodeBlock =
  | { type: "paragraph"; inlines: Inline[] }
  | {
      type: "image";
      src: string;
      alt: string;
      width: number;
      height: number;
      blurDataURL: string | null;
    }
  | { type: "break" };

export type Episode = EpisodeMeta & {
  blocks: EpisodeBlock[];
  minutes: number;
};

export type EpisodeLink = Pick<
  EpisodeMeta,
  "seasonSlug" | "season" | "number" | "slug" | "label" | "title"
>;
