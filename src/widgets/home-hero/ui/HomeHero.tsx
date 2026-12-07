"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { gsap, SplitText, useGSAP } from "@/shared/lib/gsap";
import { useReducedMotion } from "@/shared/lib/use-reduced-motion";
import { Butterfly, ButtonLink, FiligreeCorner, RuneBand } from "@/shared/ui";
import { startConstellation, type PointerState } from "../lib/constellation";

export type HeroStar = {
  slug: string;
  name: string;
  role: string;
  accent: string;
  numberLabel: string;
};

export function HomeHero({
  stars,
  firstEpisodeHref,
}: {
  stars: HeroStar[];
  firstEpisodeHref: string;
}) {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const labelRef = useRef<HTMLAnchorElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const pointer = useRef<PointerState>({ x: -9999, y: -9999, tx: 0, ty: 0 });
  const [hover, setHover] = useState(-1);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const stop = startConstellation({
      canvas,
      colors: stars.map((s) => s.accent),
      reduce,
      pointer: pointer.current,
      onHover: setHover,
      onFrame: (i, x, y) => {
        const label = labelRef.current;
        if (!label) return;
        if (i >= 0) {
          label.style.transform = `translate(${Math.round(x + 24)}px, ${Math.round(y - 30)}px)`;
          label.style.opacity = "1";
          label.style.pointerEvents = "auto";
        } else {
          label.style.opacity = "0";
          label.style.pointerEvents = "none";
        }
        if (sectionRef.current)
          sectionRef.current.style.cursor = i >= 0 ? "pointer" : "";
      },
      isOverLabel: () => {
        const label = labelRef.current;
        const p = pointer.current;
        if (!label || p.x < -9000) return false;
        const r = label.getBoundingClientRect();
        const c = canvas.getBoundingClientRect();
        const x = p.x + c.left;
        const y = p.y + c.top;
        return (
          x >= r.left - 10 &&
          x <= r.right + 10 &&
          y >= r.top - 10 &&
          y <= r.bottom + 10
        );
      },
    });
    return () => stop?.();
  }, [stars, reduce]);

  useGSAP(
    () => {
      if (reduce || !titleRef.current) return;
      const split = SplitText.create(titleRef.current, {
        type: "chars",
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.chars, {
            yPercent: 60,
            opacity: 0,
            filter: "blur(8px)",
            duration: 1.1,
            ease: "power3.out",
            stagger: 0.05,
          }),
      });
      return () => split.revert();
    },
    { dependencies: [reduce] },
  );

  const onMove = (e: MouseEvent) => {
    const c = canvasRef.current;
    if (!c) return;
    const r = c.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    Object.assign(pointer.current, {
      x,
      y,
      tx: (x / r.width - 0.5) * 2,
      ty: (y / r.height - 0.5) * 2,
    });
  };
  const onLeave = () =>
    Object.assign(pointer.current, { x: -9999, y: -9999, tx: 0, ty: 0 });

  const h = hover >= 0 ? stars[hover] : null;

  return (
    <section
      ref={sectionRef}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="relative -mt-[92px] flex min-h-[900px] flex-col justify-center overflow-hidden bg-ink-night pt-[140px]"
    >
      {/* Fallback sky; the WebGL canvas paints over it when available. */}
      <div className="stars absolute inset-0 opacity-90" aria-hidden="true" />
      <canvas
        ref={canvasRef}
        className="absolute inset-0 block size-full"
        aria-hidden="true"
      />

      <Link
        ref={labelRef}
        href={h ? `/encyclopedia/${h.slug}` : "/encyclopedia"}
        tabIndex={-1}
        className="absolute left-0 top-0 z-[8] flex items-center gap-3.5 whitespace-nowrap rounded-[10px] bg-ink-night/88 py-3 pl-3.5 pr-5 text-moon-cream no-underline opacity-0 shadow-[0_0_0_1px_rgba(244,244,199,0.35),0_20px_50px_rgba(0,0,0,0.5)] transition-opacity duration-250 hover:text-moon-cream"
        style={{ pointerEvents: "none" }}
      >
        <span
          className="w-1 self-stretch rounded-sm"
          style={{ background: h?.accent, boxShadow: `0 0 12px ${h?.accent}` }}
        />
        <span className="flex flex-col gap-[3px]">
          <span
            className="text-[11px] tracking-[0.26em]"
            style={{ color: h?.accent }}
          >
            {h?.numberLabel}
          </span>
          <span className="font-heading text-2xl leading-[1.05]">
            {h?.name}
          </span>
          <span className="text-[13px] tracking-[0.08em] text-mist">
            {h?.role} · Open profile →
          </span>
        </span>
      </Link>

      <RuneBand className="absolute left-[22px] top-[140px] text-[15px] opacity-55 [writing-mode:vertical-rl]">
        ᚷᚱᛖᚨᛏᛖᚱᚹᛁᛚᛞ ✦ ᚦᛁᚱᛏᛖᛖᚾ ✦ ᚨᚱᚲᚺᛁᚹᛖ ✦ ᛗᛟᛟᚾ
      </RuneBand>
      <RuneBand className="absolute right-[22px] top-[140px] text-[15px] opacity-55 [writing-mode:vertical-rl]">
        ᛊᛏᚨᚱᛊ ✦ ᚠᛟᚷ ✦ ᛊᛖᚨ ✦ ᚲᛚᛟᚲᚲ ✦ ᚹᛁᛚᛞ
      </RuneBand>
      <FiligreeCorner className="left-14 top-[110px] max-sm:hidden" />
      <FiligreeCorner className="right-14 top-[110px] -scale-x-100 max-sm:hidden" />
      <Butterfly
        width={46}
        className="left-[14%] top-[330px] animate-float"
        style={{ opacity: 0.9 }}
      />
      <Butterfly
        width={30}
        color="var(--rose)"
        glow="var(--coral)"
        className="right-[16%] top-[420px] animate-float [animation-delay:-3s]"
        style={{ opacity: 0.85 }}
      />

      <div className="pointer-events-none relative z-[2] flex flex-col items-center gap-[18px] px-6 pt-[120px] text-center">
        <RuneBand className="text-lg">ᚷᚱᛖᚨᛏ ✦ ᚱᚨᚱᛖ ✦ ᚹᛁᛚᛞ</RuneBand>
        <h1
          ref={titleRef}
          className="m-0 font-logo text-[clamp(72px,12vw,190px)] font-normal leading-[0.85] [text-shadow:0_0_50px_rgba(39,80,153,0.9),0_0_120px_rgba(84,249,251,0.25)]"
        >
          GreaterWild
        </h1>
        <p className="m-0 font-heading text-[clamp(20px,2.2vw,30px)] text-rose">
          Thirteen escaped. Thirteen stayed together.
        </p>
      </div>

      <div className="relative z-[4] flex flex-col items-center gap-[22px] px-6 pb-[120px] text-center">
        <div className="flex flex-wrap justify-center gap-3.5 pt-10">
          <ButtonLink href={firstEpisodeHref}>Begin Season 1</ButtonLink>
          <ButtonLink href="/encyclopedia" variant="ghost">
            Open the profile
          </ButtonLink>
        </div>
        <span className="inline-flex items-center gap-2.5 pt-[18px] text-[13px] tracking-[0.22em] text-mist max-md:hidden">
          <span className="size-1.5 rounded-full bg-rune-cyan shadow-[0_0_10px_#54F9FB]" />
          MOVE TO TILT THE SKY · FIND THE THIRTEEN STARS
        </span>
      </div>
    </section>
  );
}
