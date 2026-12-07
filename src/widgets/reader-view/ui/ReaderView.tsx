"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import {
  episodeHref,
  episodeNo,
  episodeTitle,
  type Episode,
  type EpisodeLink,
} from "@/entities/episode";
import type { TermRef } from "@/entities/encyclopedia-entry";
import type { SeasonView } from "@/entities/season";
import { AutoScrollControl, useAutoScroll } from "@/features/auto-scroll";
import {
  FontPicker,
  FontSizeControl,
  ThemePicker,
  useReaderSettings,
} from "@/features/reader-settings";
import { site } from "@/shared/config";
import { Flip, gsap, useGSAP } from "@/shared/lib/gsap";
import { useReducedMotion } from "@/shared/lib/use-reduced-motion";
import { ChevronIcon, DecodeText, DiamondRule, Reveal } from "@/shared/ui";
import { ChapterList } from "./ChapterList";
import { ManuscriptBody } from "./ManuscriptBody";
import { ReaderDrawer } from "./ReaderDrawer";

export type ReaderNext =
  (EpisodeLink & { seasonTitle: string; cover: string | null }) | null;

const MOTES = Array.from({ length: 12 }, (_, i) => ({
  left: `${(i * 53 + 9) % 100}%`,
  top: 500 + ((i * 211) % 1400),
  size: 2 + (i % 3),
  delay: `-${i}s`,
}));

export function ReaderView({
  episode,
  season,
  episodes,
  next,
  terms,
}: {
  episode: Episode;
  season: SeasonView;
  episodes: EpisodeLink[];
  next: ReaderNext;
  terms: Record<string, TermRef>;
}) {
  const settings = useReaderSettings();
  const {
    size,
    theme,
    font,
    showChapters,
    smaller,
    bigger,
    setTheme,
    setFont,
    toggleChapters,
  } = settings;
  const auto = useAutoScroll();
  const barRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const mainRef = useRef<HTMLElement>(null);
  const flipState = useRef<Flip.FlipState | null>(null);
  const flipping = useRef(false);
  const reduced = useReducedMotion();

  // Opening: toolbar settles, the episode numeral surfaces from a blur, the
  // rule draws out, the drop cap lands. Replays on every new episode.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(rootRef);
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        // Not every episode has every piece (dialogue openings have no drop
        // cap; the chapter list may be hidden), so skip what isn't there.
        const step = (sel: string, vars: gsap.TweenVars, at: number) => {
          const els = q(sel);
          if (els.length) tl.from(els, vars, at);
        };
        step(
          "[data-intro=toolbar] > *",
          { y: -14, opacity: 0, duration: 0.5, stagger: 0.06 },
          0,
        );
        step(
          "[data-intro=label]",
          { y: 12, opacity: 0, letterSpacing: "0.6em", duration: 0.9 },
          0.1,
        );
        step(
          "[data-intro=numeral]",
          {
            scale: 0.72,
            opacity: 0,
            filter: "blur(14px)",
            duration: 1.2,
            ease: "expo.out",
          },
          0.15,
        );
        step(
          "[data-intro=rule]",
          { scaleX: 0, opacity: 0, duration: 0.8 },
          0.55,
        );
        step("[data-intro=meta]", { y: 10, opacity: 0, duration: 0.6 }, 0.7);
        step(
          "#reader-chapters:not([hidden]) li",
          { x: -18, opacity: 0, duration: 0.45, stagger: 0.025 },
          0.2,
        );
        step(
          "[data-intro=dropcap]",
          {
            scale: 0.3,
            rotate: -14,
            opacity: 0,
            transformOrigin: "50% 80%",
            duration: 0.9,
            ease: "back.out(2.2)",
          },
          0.8,
        );
      });
      return () => mm.revert();
    },
    {
      scope: rootRef,
      dependencies: [episode.seasonSlug, episode.slug],
      revertOnUpdate: true,
    },
  );

  // Chapter list on/off. Hiding: the list slips away first, then the text
  // glides to the centre. Showing: the text glides aside and the list
  // slides in after it. Flip animates the layout change between renders.
  const onToggleChapters = () => {
    if (flipping.current) return;
    if (reduced || !mainRef.current) return toggleChapters();
    flipping.current = true;
    const capture = () => {
      flipState.current = Flip.getState(mainRef.current);
      toggleChapters();
    };
    if (showChapters && navRef.current) {
      gsap.to(navRef.current, {
        opacity: 0,
        x: -28,
        duration: 0.28,
        ease: "power2.in",
        onComplete: capture,
      });
    } else {
      capture();
    }
  };

  useGSAP(
    () => {
      const state = flipState.current;
      if (!state) return;
      flipState.current = null;
      Flip.from(state, {
        duration: 0.7,
        ease: "power3.inOut",
        onComplete: () => {
          flipping.current = false;
        },
      });
      if (navRef.current) {
        if (showChapters) {
          gsap.fromTo(
            navRef.current,
            { opacity: 0, x: -28 },
            {
              opacity: 1,
              x: 0,
              duration: 0.55,
              delay: 0.25,
              ease: "power3.out",
            },
          );
        } else {
          gsap.set(navRef.current, { clearProps: "opacity,transform" });
        }
      }
    },
    { dependencies: [showChapters] },
  );

  useEffect(() => {
    const onScroll = () => {
      const el = document.scrollingElement ?? document.documentElement;
      const max = Math.max(1, el.scrollHeight - el.clientHeight);
      if (barRef.current)
        barRef.current.style.width = `${Math.min(100, (el.scrollTop / max) * 100).toFixed(1)}%`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const title = episodeTitle(episode);
  const seasonHref = `/stories/${season.slug}`;
  const seasonUpper = season.title.toUpperCase();

  return (
    <div
      ref={rootRef}
      className="relative isolate min-h-screen overflow-clip font-sans transition-[background,color] duration-400"
      style={{ background: theme.bg, color: theme.fg }}
    >
      {theme.sky && (
        <div
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
          aria-hidden="true"
        >
          <div className="absolute inset-x-0 top-0 h-[760px] opacity-50 [mask-image:linear-gradient(180deg,#000_10%,transparent_95%)]">
            <Image
              src={season.art}
              alt=""
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <div className="stars absolute inset-0 opacity-55" />
          {MOTES.map((m, i) => (
            <span
              key={i}
              className="absolute animate-rise rounded-full bg-moon-cream shadow-[0_0_8px_#54F9FB] [--rise:-700px] [animation-duration:12s]"
              style={{
                left: m.left,
                top: m.top,
                width: m.size,
                height: m.size,
                animationDelay: m.delay,
              }}
            />
          ))}
        </div>
      )}

      <header
        className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-x-5 gap-y-3 px-[clamp(16px,3vw,40px)] py-3.5 shadow-[0_1px_0_rgba(137,177,195,0.2)] backdrop-blur-[10px]"
        style={{ background: theme.bar }}
      >
        <div className="flex items-center gap-3.5">
          <Link
            href={seasonHref}
            aria-label={`Back to ${season.title} chapters`}
            className="inline-flex size-11 items-center justify-center rounded-full text-inherit no-underline shadow-[0_0_0_1px_rgba(137,177,195,0.4)] hover:text-inherit"
          >
            <ChevronIcon direction="left" size={18} />
          </Link>
          <Link
            href="/"
            className="font-logo text-[26px] leading-none text-inherit no-underline hover:text-inherit"
          >
            {site.name}
          </Link>
          <button
            type="button"
            onClick={onToggleChapters}
            aria-pressed={showChapters}
            aria-controls="reader-chapters"
            aria-label={
              showChapters ? "Hide chapter list" : "Show chapter list"
            }
            title={showChapters ? "Hide chapter list" : "Show chapter list"}
            className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-inherit shadow-[0_0_0_1px_rgba(137,177,195,0.4)] hover:bg-mist/15 max-lg:hidden"
            style={
              showChapters
                ? {
                    background: `color-mix(in srgb, ${theme.accent} 18%, transparent)`,
                    boxShadow: `0 0 0 1px ${theme.accent}`,
                  }
                : undefined
            }
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
              <path d="M9.5 4.5v15" />
              <path d="M5.8 8.5h1.6M5.8 11.5h1.6M5.8 14.5h1.6" />
            </svg>
          </button>
          <span className="text-[13px] tracking-[0.2em] opacity-70 max-sm:hidden">
            {seasonUpper} ·{" "}
            {episode.label === "END"
              ? "END"
              : `EP ${episodeNo(episode.number)}`}
          </span>
        </div>
        <div
          role="toolbar"
          aria-label="Reading settings"
          data-intro="toolbar"
          className="flex flex-wrap items-center gap-2.5 max-lg:hidden"
        >
          <FontSizeControl size={size} onSmaller={smaller} onBigger={bigger} />
          <FontPicker font={font} theme={theme} onChange={setFont} />
          <ThemePicker theme={theme} onChange={setTheme} />
          <AutoScrollControl state={auto} />
        </div>
        <ReaderDrawer
          settings={settings}
          auto={auto}
          episodes={episodes}
          current={episode.number}
          seasonTitle={season.title}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-0.5 bg-mist/20"
          aria-hidden="true"
        >
          <div
            ref={barRef}
            className="h-0.5 w-0"
            style={{
              background: theme.accent,
              boxShadow: `0 0 10px ${theme.accent}`,
            }}
          />
        </div>
      </header>

      <div
        className={`mx-auto flex max-w-[1240px] flex-wrap items-start gap-10 px-[clamp(16px,3vw,40px)] ${showChapters ? "" : "lg:justify-center"}`}
      >
        <nav
          id="reader-chapters"
          ref={navRef}
          hidden={!showChapters}
          aria-label={`${season.title} episodes`}
          className="sticky top-[90px] flex max-h-[calc(100dvh-90px)] flex-[0_1_220px] flex-col gap-1 overflow-y-auto pb-10 pt-[30px] [scrollbar-color:rgba(137,177,195,0.3)_transparent] [scrollbar-width:thin] max-lg:hidden"
        >
          <span className="px-3.5 pb-3 text-xs tracking-[0.28em] opacity-60">
            {seasonUpper}
          </span>
          <ChapterList
            episodes={episodes}
            current={episode.number}
            accent={theme.accent}
          />
        </nav>

        <main
          ref={mainRef}
          className="min-w-0 max-w-[720px] flex-[1_1_560px] pb-20 pt-[110px]"
        >
          <div className="flex flex-col items-center gap-[18px] pb-16 text-center">
            <span
              data-intro="label"
              className="text-[13px] uppercase tracking-[0.36em]"
              style={{ color: theme.accent }}
            >
              {season.title} · {season.genre}
            </span>
            <span
              data-intro="numeral"
              className="text-outline font-heading text-[clamp(110px,14vw,150px)] leading-[0.8]"
              style={
                {
                  "--stroke": theme.accent,
                  textShadow: `0 0 40px ${theme.glow}`,
                } as React.CSSProperties
              }
              aria-hidden="true"
            >
              {episodeNo(episode.number)}
            </span>
            <h1 className="m-0 min-h-[1em] font-heading text-[clamp(40px,5vw,64px)] font-normal leading-none">
              <DecodeText text={title} />
            </h1>
            <div data-intro="rule">
              <DiamondRule />
            </div>
            <span
              data-intro="meta"
              className="text-sm tracking-[0.1em] opacity-65"
            >
              Original manuscript · unedited · {episode.minutes} min read
            </span>
          </div>

          <ManuscriptBody
            blocks={episode.blocks}
            terms={terms}
            accent={theme.accent}
            glow={theme.glow}
            size={size}
            fontFamily={font.family}
          />

          <Reveal
            y={30}
            className="flex flex-col items-center gap-3.5 pb-14 pt-[90px] text-center"
          >
            <div className="flex size-[76px] items-center justify-center rounded-full bg-deep-sea shadow-[0_0_0_3px_rgba(26,16,21,0.6),0_0_0_4px_#FEC999,0_0_30px_rgba(254,201,153,0.3)]">
              <Image
                src={site.logo}
                alt=""
                width={46}
                height={46}
                className="h-[46px] w-auto"
              />
            </div>
            <span className="text-[13px] tracking-[0.34em] text-apricot">
              END OF{" "}
              {episode.label === "END"
                ? season.title.toUpperCase()
                : `EPISODE ${episode.number}`}
            </span>
          </Reveal>

          <nav aria-label="Episode navigation">
            <Reveal stagger={0.12} className="flex flex-wrap gap-[18px]">
              <StepLink href={seasonHref} className="flex-[0_1_220px]">
                <span className="absolute inset-0 -z-10 bg-abyss" />
                <span className="text-xs tracking-[0.24em] text-mist">
                  ← BACK TO
                </span>
                <span className="font-heading text-[26px]">All chapters</span>
              </StepLink>
              {next && (
                <StepLink href={episodeHref(next)}>
                  {next.cover && (
                    <Image
                      src={next.cover}
                      alt=""
                      fill
                      sizes="480px"
                      className="-z-20 object-cover opacity-70"
                    />
                  )}
                  <span className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(26,16,21,0.1),rgba(26,16,21,0.9))]" />
                  <span className="text-xs uppercase tracking-[0.24em] text-rune-cyan">
                    Next · {next.seasonTitle}
                  </span>
                  <span className="font-heading text-[40px] leading-none">
                    {next.label === "END"
                      ? "The End"
                      : `Episode ${next.number}`}{" "}
                    →
                  </span>
                </StepLink>
              )}
            </Reveal>
          </nav>
        </main>
      </div>
    </div>
  );
}

function StepLink({
  href,
  className = "flex-[1_1_260px]",
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`relative isolate flex min-h-[200px] flex-col justify-end gap-1.5 overflow-hidden rounded-[10px] px-7 py-[26px] text-moon-cream no-underline shadow-[0_0_0_1px_rgba(137,177,195,0.35)] transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:text-moon-cream hover:shadow-[0_0_0_1px_#54F9FB,0_0_40px_rgba(84,249,251,0.2)] ${className}`}
    >
      {children}
    </Link>
  );
}
