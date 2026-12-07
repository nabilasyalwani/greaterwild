import "server-only";
import { readContentJson } from "@/shared/lib/content";
import { getImageMeta } from "@/shared/lib/images";
import type { Season, SeasonView } from "./model";

const seasons: SeasonView[] = readContentJson<Season[]>("seasons.json")
  .map((s) => ({ ...s, artBlur: getImageMeta(s.art)?.blurDataURL ?? null }))
  .sort((a, b) => a.number - b.number);

export function getSeasons(): SeasonView[] {
  return seasons;
}

export function getSeason(slug: string): SeasonView | null {
  return seasons.find((s) => s.slug === slug) ?? null;
}

export function getNextSeason(s: Season): SeasonView | null {
  return seasons.find((x) => x.number === s.number + 1) ?? null;
}
