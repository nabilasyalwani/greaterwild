import "server-only";
import { listContentDir, readContentText } from "@/shared/lib/content";
import { getImageMeta } from "@/shared/lib/images";
import {
  countWords,
  parseBlocks,
  parseFrontmatter,
} from "@/shared/lib/markdown";
import { readingMinutes } from "./lib";
import type { Episode, EpisodeBlock, EpisodeMeta } from "./model";

const EPISODE_FILE = /^ep-(\d+)\.md$/;
const FIRST_IMAGE = /!\[[^\]]*\]\(([^)\s]+)\)/;

function str(v: unknown): string | null {
  return typeof v === "string" && v.trim() !== "" ? v : null;
}

function readFile(seasonSlug: string, file: string) {
  const raw = readContentText(seasonSlug, file);
  const { data, body } = parseFrontmatter(raw);
  const number = Number(data.episode ?? EPISODE_FILE.exec(file)?.[1]);
  const meta: EpisodeMeta = {
    seasonSlug,
    season: Number(data.season),
    number,
    slug: file.replace(/\.md$/, ""),
    label: str(data.label) ?? `EP ${number}`,
    title: str(data.title),
    source: str(data.source),
    drive: str(data.drive),
    cover: FIRST_IMAGE.exec(body)?.[1] ?? null,
  };
  return { meta, body };
}

/** Episode headers for one season, in order. Cheap: no body parsing. */
export function getEpisodes(seasonSlug: string): EpisodeMeta[] {
  return listContentDir(seasonSlug)
    .filter((f) => EPISODE_FILE.test(f))
    .map((f) => readFile(seasonSlug, f).meta)
    .sort((a, b) => a.number - b.number);
}

export function getEpisode(seasonSlug: string, slug: string): Episode | null {
  if (!EPISODE_FILE.test(`${slug}.md`)) return null;
  if (!listContentDir(seasonSlug).includes(`${slug}.md`)) return null;

  const { meta, body } = readFile(seasonSlug, `${slug}.md`);
  const parsed = parseBlocks(body);
  const blocks: EpisodeBlock[] = parsed.map((b) => {
    if (b.type !== "image") return b;
    const img = getImageMeta(b.src);
    return {
      ...b,
      width: img?.width ?? 1200,
      height: img?.height ?? 800,
      blurDataURL: img?.blurDataURL ?? null,
    };
  });
  return { ...meta, blocks, minutes: readingMinutes(countWords(parsed)) };
}

export function getAdjacentEpisodes(
  seasonSlug: string,
  number: number,
  nextSeasonSlug?: string | null,
): { prev: EpisodeMeta | null; next: EpisodeMeta | null } {
  const eps = getEpisodes(seasonSlug);
  const i = eps.findIndex((e) => e.number === number);
  const next =
    eps[i + 1] ??
    (nextSeasonSlug ? (getEpisodes(nextSeasonSlug)[0] ?? null) : null);
  return { prev: eps[i - 1] ?? null, next };
}
