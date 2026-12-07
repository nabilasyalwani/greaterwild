"use client";

import Link from "next/link";
import { useEffect } from "react";
import type { CharacterView } from "@/entities/character";
import {
  CATEGORY_INFO,
  EntryCard,
  type EncyclopediaEntry,
  type EntryCategory,
} from "@/entities/encyclopedia-entry";
import { DiamondRule, RuneBand } from "@/shared/ui";

const CAST_INFO = {
  title: "Supporting Cast",
  intro: "Everyone who walks beside the thirteen, across both seasons.",
  runes: "ᚲᚨᛊᛏ",
};

function Chip({ c, color }: { c: CharacterView; color: string }) {
  return (
    <Link
      href={`/encyclopedia/${c.slug}`}
      className="inline-flex min-h-11 items-center gap-2.5 rounded-full bg-abyss/80 px-[18px] text-base text-moon-cream no-underline shadow-[0_0_0_1px_rgba(244,244,199,0.2)] hover:text-rune-cyan hover:shadow-[0_0_0_1px_#54F9FB]"
    >
      <span className="size-1.5 rounded-full" style={{ background: color }} />
      {c.name}
    </Link>
  );
}

export function CategoryPanel({
  tab,
  entries,
  cast,
}: {
  tab: EntryCategory | "cast";
  entries: EncyclopediaEntry[];
  cast: CharacterView[];
}) {
  const info = tab === "cast" ? CAST_INFO : CATEGORY_INFO[tab];

  // Links like ?tab=places#orphanage: scroll to the entry once it exists.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView({ block: "center" });
  }, [tab]);

  const bySeason = (n: number) => cast.filter((c) => c.firstSeason === n);

  return (
    <section className="mx-auto flex max-w-[1320px] animate-fade-up flex-col gap-11 px-[clamp(20px,4vw,56px)] pb-[110px] pt-14">
      <div className="flex flex-col items-center gap-3.5 text-center">
        <RuneBand
          glow={false}
          className="text-[15px] text-apricot [text-shadow:0_0_12px_rgba(254,201,153,0.6)]"
        >
          {info.runes}
        </RuneBand>
        <h2 className="m-0 font-heading text-[clamp(48px,5.6vw,88px)] font-normal leading-none">
          {info.title}
        </h2>
        <DiamondRule lineColor="#FEC999" />
        <p className="m-0 max-w-[600px] text-[19px] font-light leading-[1.65] text-mist">
          {info.intro}
        </p>
      </div>

      {tab === "cast" ? (
        <div className="grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] gap-6">
          {[1, 2].map((n) => {
            const list = bySeason(n);
            if (!list.length) return null;
            const color = n === 1 ? "#54F9FB" : "#FA756A";
            return (
              <div
                key={n}
                className={`flex flex-col gap-5 rounded-lg bg-[linear-gradient(180deg,rgba(44,55,91,0.55),rgba(26,16,21,0.85))] px-7 pb-7 pt-[34px] shadow-[0_0_0_1px_rgba(254,201,153,0.3)] ${n === 2 ? "md:col-span-2" : ""}`}
              >
                <span className="text-xs tracking-[0.3em]" style={{ color }}>
                  {n === 1 ? "SEASON 1" : "SEASON 2 · PARTNERS & NEW FACES"}
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {list.map((c) => (
                    <Chip key={c.slug} c={c} color={color} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(270px,1fr))] gap-6">
          {entries.map((e, i) => (
            <EntryCard
              key={e.slug}
              entry={e}
              kind={CATEGORY_INFO[tab].kind}
              index={i}
            />
          ))}
        </div>
      )}
    </section>
  );
}
