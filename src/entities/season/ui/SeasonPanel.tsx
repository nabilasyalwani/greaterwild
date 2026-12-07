import Image from "next/image";
import Link from "next/link";
import { ArrowIcon, CornerBracket } from "@/shared/ui";
import type { SeasonView } from "../model";

/** Tall season card from the Stories page: art zooms on hover. */
export function SeasonPanel({
  season,
  episodeCount,
}: {
  season: SeasonView;
  episodeCount: number;
}) {
  const a = season.accent;
  return (
    <Link
      href={`/stories/${season.slug}`}
      className="group relative isolate flex min-h-[720px] flex-[1_1_520px] flex-col justify-end overflow-hidden rounded-[10px] px-[clamp(28px,4vw,64px)] py-14 text-moon-cream no-underline shadow-[0_0_0_1px_rgba(244,244,199,0.25),0_40px_90px_rgba(0,0,0,0.55)] transition-[box-shadow,transform] duration-400 ease-arch hover:-translate-y-2 hover:text-moon-cream hover:shadow-[0_0_0_2px_var(--a),0_0_80px_color-mix(in_srgb,var(--a)_35%,transparent),0_40px_90px_rgba(0,0,0,0.55)]"
      style={{ "--a": a } as React.CSSProperties}
    >
      <Image
        src={season.art}
        alt=""
        fill
        sizes="(min-width: 1100px) 50vw, 100vw"
        placeholder={season.artBlur ? "blur" : "empty"}
        blurDataURL={season.artBlur ?? undefined}
        className="-z-20 object-cover transition-transform duration-[1200ms] ease-arch group-hover:scale-[1.06]"
      />
      <span
        className="absolute inset-0 -z-10"
        style={{
          background: `linear-gradient(180deg, ${season.tint}, rgba(26,16,21,0.35) 35%, rgba(26,16,21,0.95) 80%)`,
        }}
      />
      <span className="pointer-events-none absolute inset-3.5 rounded-md border border-moon-cream/30" />
      <CornerBracket className="left-3.5 top-3.5" />
      <CornerBracket className="right-3.5 top-3.5 -scale-x-100" />
      <span
        className="text-outline absolute right-12 top-10 font-heading text-[220px] leading-[0.8]"
        style={
          {
            "--stroke": `color-mix(in srgb, ${a} 70%, transparent)`,
            textShadow: `0 0 40px color-mix(in srgb, ${a} 35%, transparent)`,
          } as React.CSSProperties
        }
        aria-hidden="true"
      >
        {season.roman}
      </span>
      <span className="flex max-w-[520px] flex-col gap-4">
        <span
          className="text-sm uppercase tracking-[0.32em]"
          style={{ color: a }}
        >
          {season.genre} · {episodeCount} episodes
        </span>
        <span className="font-heading text-[clamp(64px,6.4vw,104px)] leading-[0.9]">
          Season
          <br />
          {season.title.replace("Season ", "")}
        </span>
        <span className="text-[19px] font-light leading-[1.65]">
          {season.blurb}
        </span>
        <span
          className="inline-flex min-h-[50px] items-center gap-3 self-start rounded-full px-7 text-base font-medium tracking-[0.06em] text-ink-night"
          style={{
            background: a,
            boxShadow: `0 0 30px color-mix(in srgb, ${a} 45%, transparent)`,
          }}
        >
          Open the chapters <ArrowIcon />
        </span>
      </span>
    </Link>
  );
}
