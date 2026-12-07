import Image from "next/image";
import Link from "next/link";
import type { SeasonView } from "@/entities/season";
import { site } from "@/shared/config";

/** After the chapter grid: continue to the next season, or the story's pause. */
export function SeasonOutro({
  next,
  nextEpisodeCount,
}: {
  next: SeasonView | null;
  nextEpisodeCount: number;
}) {
  if (next) {
    return (
      <section
        className="relative isolate mx-auto mb-[110px] max-w-[1240px] overflow-hidden rounded-[10px] max-[1280px]:mx-[clamp(20px,4vw,40px)]"
        style={{
          boxShadow: `0 0 0 1px color-mix(in srgb, ${next.accent} 40%, transparent)`,
        }}
      >
        <Image
          src={next.art}
          alt=""
          fill
          sizes="1240px"
          className="-z-20 object-cover opacity-60"
        />
        <span className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(26,16,21,0.95),rgba(26,16,21,0.5))]" />
        <Link
          href={`/stories/${next.slug}`}
          className="flex flex-wrap items-center justify-between gap-6 px-[clamp(24px,4vw,56px)] py-12 text-moon-cream no-underline hover:text-moon-cream"
        >
          <span className="flex flex-col gap-2.5">
            <span
              className="text-sm tracking-[0.3em]"
              style={{ color: next.accent }}
            >
              ONE YEAR LATER
            </span>
            <span className="font-heading text-[clamp(36px,4vw,56px)] leading-none">
              Continue to {next.title}
            </span>
          </span>
          <span
            className="inline-flex min-h-[50px] items-center gap-3 rounded-full px-7 text-base font-medium text-ink-night"
            style={{ background: next.accent }}
          >
            {nextEpisodeCount} episodes →
          </span>
        </Link>
      </section>
    );
  }

  return (
    <section className="relative px-6 pb-[130px] pt-10 text-center">
      <div className="mx-auto flex max-w-[760px] flex-col items-center gap-[22px]">
        <div className="flex size-24 items-center justify-center rounded-full bg-deep-sea shadow-[0_0_0_4px_#1A1015,0_0_0_5px_#FEC999,0_0_40px_rgba(254,201,153,0.35)]">
          <Image
            src={site.logo}
            alt=""
            width={60}
            height={60}
            className="h-[60px] w-auto"
          />
        </div>
        <span className="text-sm tracking-[0.34em] text-apricot">
          AFTER EPISODE 17
        </span>
        <h2 className="m-0 font-heading text-[clamp(40px,4.6vw,64px)] font-normal leading-[1.05]">
          The story pauses here.
          <br />
          <span className="text-rose">Their lives go on.</span>
        </h2>
        <p className="m-0 text-xl font-light leading-[1.7] text-mist">
          What happens next lives in each of the thirteen, and in everyone who
          read them.
        </p>
      </div>
    </section>
  );
}
