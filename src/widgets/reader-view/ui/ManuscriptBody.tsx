"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useRef, type ReactNode } from "react";
import type { EpisodeBlock } from "@/entities/episode";
import { CATEGORY_INFO, type TermRef } from "@/entities/encyclopedia-entry";
import { gsap, ScrollTrigger, useGSAP } from "@/shared/lib/gsap";
import type { Inline } from "@/shared/lib/markdown";
import { Tooltip } from "@/shared/ui";

/** The original text, block by block, with [[terms]] as encyclopedia tooltips. */
export function ManuscriptBody({
  blocks,
  terms,
  accent,
  glow,
  size,
  fontFamily,
}: {
  blocks: EpisodeBlock[];
  terms: Record<string, TermRef>;
  accent: string;
  glow: string;
  size: number;
  fontFamily: string;
}) {
  const firstParagraph = blocks.findIndex((b) => b.type === "paragraph");
  const ref = useRef<HTMLElement>(null);
  const typeChanged = useRef(false);

  // Illustrations and scene breaks arrive as they scroll into view.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-reveal=image]").forEach((el) => {
          // Perspective is set, not tweened: it frames the tilt.
          gsap.set(el, {
            transformPerspective: 1200,
            transformOrigin: "50% 100%",
          });
          gsap.from(el, {
            y: 70,
            opacity: 0,
            scale: 0.94,
            rotateX: 10,
            duration: 1.2,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          });
        });
        gsap.utils.toArray<HTMLElement>("[data-reveal=break]").forEach((el) => {
          const tl = gsap.timeline({
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          });
          tl.from(el.querySelectorAll("[data-line]"), {
            scaleX: 0,
            duration: 0.8,
            ease: "power3.out",
          }).from(
            el.querySelectorAll("svg"),
            {
              opacity: 0,
              rotate: -90,
              scale: 0.4,
              transformOrigin: "50% 50%",
              duration: 0.7,
              ease: "back.out(2)",
            },
            0.15,
          );
        });
      });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [blocks], revertOnUpdate: true },
  );

  // A new font or size re-flows the text: fade it back in gently and let
  // ScrollTrigger re-measure where everything now sits.
  useGSAP(
    () => {
      if (!typeChanged.current) {
        typeChanged.current = true;
        return;
      }
      requestAnimationFrame(() => ScrollTrigger.refresh());
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo(
        ref.current,
        { opacity: 0.25, y: 8 },
        { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
      );
    },
    { dependencies: [size, fontFamily] },
  );

  return (
    <article
      ref={ref}
      lang="id"
      className="font-normal leading-[1.8]"
      style={{ fontSize: size, fontFamily }}
    >
      {blocks.map((b, i) => {
        if (b.type === "break") return <SceneBreak key={i} />;
        if (b.type === "image") {
          return (
            <figure key={i} data-reveal="image" className="my-10">
              <Image
                src={b.src}
                alt={b.alt}
                width={b.width}
                height={b.height}
                sizes="(min-width: 760px) 720px, 100vw"
                placeholder={b.blurDataURL ? "blur" : "empty"}
                blurDataURL={b.blurDataURL ?? undefined}
                className="h-auto w-full rounded-lg shadow-[0_0_0_1px_rgba(137,177,195,0.35),0_30px_60px_rgba(0,0,0,0.35)]"
              />
            </figure>
          );
        }
        const content = renderInlines(b.inlines, terms);
        if (i !== firstParagraph) {
          return (
            <p key={i} className="mb-[1.3em] mt-0">
              {content}
            </p>
          );
        }
        return (
          <p key={i} className="mb-[1.3em] mt-0">
            <DropCap
              inlines={b.inlines}
              accent={accent}
              glow={glow}
              terms={terms}
            />
          </p>
        );
      })}
    </article>
  );
}

function DropCap({
  inlines,
  accent,
  glow,
  terms,
}: {
  inlines: Inline[];
  accent: string;
  glow: string;
  terms: Record<string, TermRef>;
}) {
  const [head, ...rest] = inlines;
  // Only letters make a good drop cap; skip it for dialogue openings like “…
  const match = head?.type === "text" ? /^(\s*)(\p{L})/u.exec(head.text) : null;
  if (!head || head.type !== "text" || !match)
    return <>{renderInlines(inlines, terms)}</>;
  const remaining: Inline[] = [
    { type: "text", text: head.text.slice(match[0].length) },
    ...rest,
  ];
  return (
    <>
      <span
        data-intro="dropcap"
        className="float-left pr-[0.12em] pt-[0.08em] font-logo text-[4.6em] leading-[0.8]"
        style={{ color: accent, textShadow: `0 0 24px ${glow}` }}
        aria-hidden="true"
      >
        {match[2]}
      </span>
      <span className="sr-only">{match[2]}</span>
      {renderInlines(remaining, terms)}
    </>
  );
}

function renderInlines(
  inlines: Inline[],
  terms: Record<string, TermRef>,
): ReactNode {
  return inlines.map((inl, i) => {
    if (inl.type === "text") return <Fragment key={i}>{inl.text}</Fragment>;
    const ref = terms[inl.term.toLowerCase()];
    if (!ref) return <Fragment key={i}>{inl.label}</Fragment>;
    return (
      <Tooltip
        key={i}
        content={
          <>
            <span className="text-[11px] uppercase tracking-[0.26em] text-rune-cyan">
              {CATEGORY_INFO[ref.category].kind} · Encyclopedia
            </span>
            <span className="font-heading text-[22px]">{ref.title}</span>
            <span className="text-mist">{ref.note} Open entry →</span>
          </>
        }
      >
        {(props) => (
          <Link
            href={`/encyclopedia?tab=${ref.category}#${ref.slug}`}
            className="text-inherit underline decoration-rune-cyan decoration-dotted decoration-2 underline-offset-[5px]"
            {...props}
          >
            {inl.label}
          </Link>
        )}
      </Tooltip>
    );
  });
}

function SceneBreak() {
  return (
    <div
      data-reveal="break"
      className="flex items-center justify-center gap-3.5 pb-10 pt-[18px]"
      aria-hidden="true"
    >
      <span
        data-line
        className="h-px w-[60px] origin-right bg-current opacity-30"
      />
      <svg width="54" height="14" viewBox="0 0 54 14">
        <path
          d="M7 1 L13 7 L7 13 L1 7 Z M27 1 L33 7 L27 13 L21 7 Z M47 1 L53 7 L47 13 L41 7 Z"
          fill="none"
          stroke="#FEC999"
        />
      </svg>
      <span
        data-line
        className="h-px w-[60px] origin-left bg-current opacity-30"
      />
    </div>
  );
}
