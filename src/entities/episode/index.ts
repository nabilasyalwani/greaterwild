// Client-safe public API. Data reading lives in "@/entities/episode/server".
export type { Episode, EpisodeBlock, EpisodeLink, EpisodeMeta } from "./model";
export {
  episodeHref,
  episodeNo,
  episodeTitle,
  numberWord,
  readingMinutes,
  termsIn,
} from "./lib";
export { EpisodeCard } from "./ui/EpisodeCard";
