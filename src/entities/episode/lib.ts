import type { EpisodeBlock, EpisodeMeta } from "./model";

const WORDS = [
  "Zero",
  "One",
  "Two",
  "Three",
  "Four",
  "Five",
  "Six",
  "Seven",
  "Eight",
  "Nine",
  "Ten",
  "Eleven",
  "Twelve",
  "Thirteen",
  "Fourteen",
  "Fifteen",
  "Sixteen",
  "Seventeen",
  "Eighteen",
  "Nineteen",
  "Twenty",
];

export const numberWord = (n: number) => WORDS[n] ?? String(n);

export const episodeNo = (n: number) => String(n).padStart(2, "0");

/** The manuscript's own title, else "Episode One". */
export const episodeTitle = (e: Pick<EpisodeMeta, "title" | "number">) =>
  e.title ?? `Episode ${numberWord(e.number)}`;

export const episodeHref = (e: Pick<EpisodeMeta, "seasonSlug" | "slug">) =>
  `/stories/${e.seasonSlug}/${e.slug}`;

/** Indonesian prose reads at roughly 200 words a minute. */
export const readingMinutes = (words: number) =>
  Math.max(1, Math.round(words / 200));

/** Every distinct [[term]] used in an episode's text. */
export function termsIn(blocks: EpisodeBlock[]): string[] {
  const seen = new Set<string>();
  for (const b of blocks) {
    if (b.type !== "paragraph") continue;
    for (const i of b.inlines) if (i.type === "term") seen.add(i.term);
  }
  return [...seen];
}
