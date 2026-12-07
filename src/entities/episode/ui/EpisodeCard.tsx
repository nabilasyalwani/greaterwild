import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { episodeHref, episodeNo } from "../lib";
import type { EpisodeMeta } from "../model";

const RUNES = "ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏ";

/** Chapter card on a season page. */
export function EpisodeCard({
  episode,
  accent,
  roman,
  art,
}: {
  episode: EpisodeMeta;
  accent: string;
  roman: string;
  art: string | null;
}) {
  return (
    <Link
      href={episodeHref(episode)}
      className="group relative isolate flex min-h-[250px] flex-col justify-between overflow-hidden rounded-lg p-6 text-moon-cream no-underline shadow-[0_0_0_1px_rgba(244,244,199,0.2)] transition-[transform,box-shadow] duration-300 ease-arch hover:-translate-y-1.5 hover:text-moon-cream hover:shadow-[0_0_0_1px_var(--a),0_0_40px_color-mix(in_srgb,var(--a)_20%,transparent)]"
      style={{ "--a": accent } as CSSProperties}
    >
      {art && (
        <Image
          src={art}
          alt=""
          fill
          sizes="(min-width: 1240px) 300px, 50vw"
          className="-z-20 object-cover opacity-55 mix-blend-luminosity transition-transform duration-1000 group-hover:scale-[1.08]"
        />
      )}
      <span
        className="absolute inset-0 -z-10"
        style={{
          background: `linear-gradient(180deg, color-mix(in srgb, ${accent} 18%, transparent), rgba(26,16,21,0.3) 40%, rgba(26,16,21,0.94))`,
        }}
      />
      <span className="flex items-start justify-between">
        <span className="text-xs tracking-[0.24em]" style={{ color: accent }}>
          {roman} · {episode.label === "END" ? "END" : "EP"}
        </span>
        <span
          className="font-rune text-[13px] tracking-[0.3em] opacity-80"
          style={{ color: accent }}
          aria-hidden="true"
        >
          {RUNES[(episode.number - 1) % RUNES.length]}
        </span>
      </span>
      <span className="flex flex-col gap-1.5">
        <span
          className="font-heading text-[72px] leading-[0.9]"
          style={{
            textShadow: `0 0 30px color-mix(in srgb, ${accent} 50%, transparent)`,
          }}
        >
          {episodeNo(episode.number)}
        </span>
        <span className="flex items-center justify-between gap-3">
          <span className="text-[17px]">
            {episode.title ?? `Episode ${episode.number}`}
          </span>
          <span
            className="shrink-0 text-[13px] tracking-[0.16em]"
            style={{ color: accent }}
          >
            READ →
          </span>
        </span>
      </span>
    </Link>
  );
}
