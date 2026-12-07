import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { SeasonView } from "@/entities/season";
import { ButtonLink } from "@/shared/ui";

export function SeasonBanner({
  season,
  episodeCount,
  firstEpisodeHref,
}: {
  season: SeasonView;
  episodeCount: number;
  firstEpisodeHref: string | null;
}) {
  const a = season.accent;
  return (
    <section
      className="relative isolate mx-auto mt-5 flex min-h-[440px] max-w-[1240px] flex-col justify-end overflow-hidden rounded-[10px] px-[clamp(24px,4vw,64px)] py-12 max-[1280px]:mx-[clamp(20px,4vw,40px)]"
      style={{
        boxShadow: `0 0 0 1px color-mix(in srgb, ${a} 45%, transparent), 0 40px 90px rgba(0,0,0,0.5)`,
      }}
    >
      <Image
        src={season.art}
        alt=""
        fill
        priority
        sizes="(min-width: 1240px) 1240px, 100vw"
        placeholder={season.artBlur ? "blur" : "empty"}
        blurDataURL={season.artBlur ?? undefined}
        className="-z-20 object-cover"
      />
      <span
        className="absolute inset-0 -z-10"
        style={{
          background: `linear-gradient(180deg, ${season.tint}, rgba(26,16,21,0.4) 30%, rgba(26,16,21,0.95) 85%)`,
        }}
      />
      <span className="pointer-events-none absolute inset-3.5 rounded-md border border-moon-cream/30" />
      <span
        className="text-outline absolute right-14 top-10 font-heading text-[200px] leading-[0.8] max-sm:hidden"
        style={
          {
            "--stroke": `color-mix(in srgb, ${a} 75%, transparent)`,
            textShadow: `0 0 40px color-mix(in srgb, ${a} 35%, transparent)`,
          } as CSSProperties
        }
        aria-hidden="true"
      >
        {season.roman}
      </span>
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
        <div className="flex max-w-[620px] flex-col gap-3.5">
          <Link
            href="/stories"
            className="py-1.5 text-sm tracking-[0.2em] text-moon-cream no-underline hover:text-rune-cyan"
          >
            ← ALL STORIES
          </Link>
          <span
            className="text-sm uppercase tracking-[0.32em]"
            style={{ color: a }}
          >
            {season.genre} · {episodeCount} episodes
          </span>
          <h1 className="m-0 font-heading text-[clamp(56px,6.4vw,100px)] font-normal leading-[0.92]">
            {season.title}
          </h1>
          <p className="m-0 text-[19px] font-light leading-[1.65]">
            {season.blurb}
          </p>
        </div>
        <div className="flex flex-col items-start gap-3.5">
          {firstEpisodeHref && (
            <ButtonLink href={firstEpisodeHref} variant="accent" tone={a}>
              Start from Episode 1
            </ButtonLink>
          )}
          {season.drive && (
            <a
              href={season.drive}
              target="_blank"
              rel="noreferrer"
              className="py-1.5 text-[15px]"
              style={{ color: a }}
            >
              Original Drive archive ↗
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
