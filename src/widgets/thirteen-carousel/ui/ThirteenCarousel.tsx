"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import {
  accentOf,
  CharacterPortrait,
  numberLabel,
  shortNameOf,
  type CharacterView,
} from "@/entities/character";
import { useReducedMotion } from "@/shared/lib/use-reduced-motion";
import { ChevronIcon, RoundButton } from "@/shared/ui";

const RADIUS = 640;
const STEP_DEG = 16;
const AUTO_MS = 4200;

/** Curved 3D card arc: the centre card faces you, the rest bend away. */
export function ThirteenCarousel({ members }: { members: CharacterView[] }) {
  const n = members.length;
  const reduce = useReducedMotion();
  const [center, setCenter] = useState(0);
  const [paused, setPaused] = useState(false);
  const drag = useRef<number | null>(null);

  const go = (d: number) => setCenter((c) => (c + d + n) % n);

  useEffect(() => {
    if (reduce || paused) return;
    const id = setInterval(() => setCenter((c) => (c + 1) % n), AUTO_MS);
    return () => clearInterval(id);
  }, [reduce, paused, n]);

  const onPointerDown = (e: PointerEvent) => {
    drag.current = e.clientX;
  };
  const onPointerUp = (e: PointerEvent) => {
    if (drag.current === null) return;
    const dx = e.clientX - drag.current;
    drag.current = null;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
  };

  const cur = members[center];
  const half = Math.floor(n / 2);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="The thirteen"
      className="relative -mt-[140px] overflow-hidden bg-abyss pb-[110px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="stars absolute inset-0 opacity-45" aria-hidden="true" />
      <div
        className="absolute left-1/2 top-0 -ml-[600px] h-[520px] w-[1200px] rounded-full bg-[radial-gradient(closest-side,rgba(84,249,251,0.12),rgba(26,29,39,0))]"
        aria-hidden="true"
      />
      <div
        className="relative h-[620px] touch-pan-y overflow-hidden [perspective-origin:50%_45%] [perspective:1100px] [transform-style:preserve-3d]"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          drag.current = null;
        }}
      >
        {members.map((c, i) => {
          const k = ((i - center + n + half) % n) - half;
          const a = (k * STEP_DEG * Math.PI) / 180;
          const x = Math.sin(a) * RADIUS;
          const z = (1 - Math.cos(a)) * RADIUS;
          const hidden = Math.abs(k) > 4;
          const accent = accentOf(c);
          const isCenter = k === 0;
          return (
            <button
              key={c.slug}
              type="button"
              onClick={() => setCenter(i)}
              aria-label={`Show ${c.name}`}
              aria-current={isCenter ? "true" : undefined}
              tabIndex={hidden ? -1 : 0}
              className="absolute left-1/2 top-20 -ml-[115px] flex w-[230px] cursor-pointer flex-col items-center gap-4 border-0 bg-transparent p-0 font-sans text-moon-cream transition-[transform,opacity] duration-800 ease-arch [transform-style:preserve-3d]"
              style={{
                transform: `translateX(${x.toFixed(1)}px) translateZ(${z.toFixed(1)}px) rotateY(${-k * STEP_DEG}deg)`,
                opacity: hidden ? 0 : Math.abs(k) === 4 ? 0.6 : 1,
                pointerEvents: hidden ? "none" : "auto",
              }}
            >
              <span
                className="stars-sm relative block h-80 w-full overflow-hidden rounded-[18px] bg-abyss transition-shadow duration-600"
                style={{
                  boxShadow: isCenter
                    ? `0 0 0 2px ${accent}, 0 0 60px ${accent}88, 0 30px 60px rgba(0,0,0,0.6)`
                    : "0 0 0 1px rgba(244,244,199,0.25), 0 24px 50px rgba(0,0,0,0.55)",
                }}
              >
                <CharacterPortrait
                  character={c}
                  sizes="230px"
                  initialClassName="top-16"
                />
                <span className="absolute inset-2 rounded-xl border border-moon-cream/30" />
                <span className="absolute left-[18px] top-4 text-[11px] tracking-[0.24em]">
                  {numberLabel(c)}
                </span>
                <span
                  className="absolute right-[18px] top-[18px] size-2 rounded-full"
                  style={{
                    background: accent,
                    boxShadow: `0 0 12px ${accent}, 0 0 30px ${accent}`,
                  }}
                />
                <span className="absolute inset-x-0 bottom-5 text-center font-heading text-2xl">
                  {shortNameOf(c)}
                </span>
              </span>
              <span
                className="text-[13px] uppercase tracking-[0.22em]"
                style={{ color: accent, opacity: isCenter ? 1 : 0.45 }}
              >
                {c.role ?? "Not yet revealed"}
              </span>
            </button>
          );
        })}
      </div>
      <div className="relative z-[4] flex items-center justify-center gap-7 px-6 text-center">
        <RoundButton onClick={() => go(-1)} aria-label="Previous member">
          <ChevronIcon direction="left" />
        </RoundButton>
        <div
          className="flex min-w-[min(300px,50vw)] flex-col gap-1.5"
          aria-live="polite"
        >
          <span className="font-heading text-4xl leading-none">{cur.name}</span>
          <span
            className="text-[15px] uppercase tracking-[0.14em]"
            style={{ color: accentOf(cur) }}
          >
            {cur.role ?? "Not yet revealed"} · {numberLabel(cur)}
          </span>
          <Link
            href={`/encyclopedia/${cur.slug}`}
            className="py-2 text-sm tracking-[0.16em] text-rune-cyan hover:text-moon-cream"
          >
            OPEN PROFILE →
          </Link>
        </div>
        <RoundButton onClick={() => go(1)} aria-label="Next member">
          <ChevronIcon direction="right" />
        </RoundButton>
      </div>
    </section>
  );
}
