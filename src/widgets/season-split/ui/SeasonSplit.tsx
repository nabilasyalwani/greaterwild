"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import type { SeasonView } from "@/entities/season";
import { gsap, useGSAP } from "@/shared/lib/gsap";

type Panel = { season: SeasonView; episodeCount: number };

/**
 * Two diagonal season panels that slide in from either side on scroll, with
 * the "1 year later" seal between them.
 */
export function SeasonSplit({ panels }: { panels: [Panel, Panel] }) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: ref.current, start: "top 75%", once: true },
          defaults: { duration: 1.1, ease: "power3.out" },
        });
        tl.from("[data-side='left']", { xPercent: -12, opacity: 0 })
          .from("[data-side='right']", { xPercent: 12, opacity: 0 }, "<")
          .from(
            "[data-seal]",
            { scale: 0.6, opacity: 0, duration: 0.8 },
            "-=0.5",
          );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      className="relative flex min-h-[640px] flex-wrap overflow-hidden bg-ink-night"
    >
      {panels.map(({ season, episodeCount }, i) => {
        const left = i === 0;
        return (
          <Link
            key={season.slug}
            href={`/stories/${season.slug}`}
            data-side={left ? "left" : "right"}
            className={
              left
                ? "relative flex min-h-[560px] flex-[1_1_520px] items-end overflow-hidden text-moon-cream no-underline hover:text-moon-cream md:-mr-[6%] md:[clip-path:polygon(0_0,100%_0,88%_100%,0_100%)]"
                : "relative flex min-h-[560px] flex-[1_1_520px] items-end justify-end overflow-hidden text-right text-moon-cream no-underline hover:text-moon-cream md:[clip-path:polygon(12%_0,100%_0,100%_100%,0_100%)]"
            }
          >
            <Image
              src={season.art}
              alt=""
              fill
              sizes="(min-width: 1040px) 55vw, 100vw"
              placeholder={season.artBlur ? "blur" : "empty"}
              blurDataURL={season.artBlur ?? undefined}
              className="object-cover"
            />
            <span
              className="absolute inset-0"
              style={{
                background: `linear-gradient(${left ? 200 : 160}deg, ${season.tint}, rgba(26,16,21,0.95) 75%)`,
              }}
            />
            <span
              className={`relative flex max-w-[520px] flex-col gap-3.5 px-[clamp(24px,5vw,72px)] py-14 ${left ? "" : "items-end"}`}
            >
              <span
                className="text-sm uppercase tracking-[0.32em]"
                style={{ color: season.accent }}
              >
                {season.genre} · {episodeCount} episodes
              </span>
              <span className="font-heading text-[clamp(56px,7vw,108px)] leading-[0.9]">
                Season
                <br />
                {season.title.replace("Season ", "")}
              </span>
              <span className="text-lg font-light leading-relaxed">
                {season.teaser}
              </span>
              <span
                className="text-[15px] uppercase tracking-[0.14em]"
                style={{ color: season.accent }}
              >
                Read season {season.number} →
              </span>
            </span>
          </Link>
        );
      })}
      <div
        data-seal
        className="absolute left-1/2 top-1/2 z-[2] -ml-[95px] -mt-[95px] flex size-[190px] flex-col items-center justify-center gap-1 rounded-full bg-ink-night shadow-[0_0_0_1px_#FEC999,0_0_0_10px_#1A1015,0_0_0_11px_rgba(254,201,153,0.4),0_0_60px_rgba(0,0,0,0.8)] max-md:hidden"
        aria-hidden="true"
      >
        <svg
          width="170"
          height="170"
          viewBox="0 0 170 170"
          className="absolute animate-spin-slow"
        >
          <circle
            cx="85"
            cy="85"
            r="78"
            fill="none"
            stroke="#FEC999"
            strokeOpacity="0.6"
            strokeDasharray="2 8"
          />
        </svg>
        <span className="font-heading text-[56px] leading-none text-apricot">
          1
        </span>
        <span className="text-xs tracking-[0.3em]">YEAR LATER</span>
      </div>
    </section>
  );
}
