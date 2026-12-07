"use client";

import Image from "next/image";
import { MotionConfig } from "motion/react";
import { useState } from "react";
import {
  accentOf,
  CharacterCard,
  numberPadded,
  shortNameOf,
  type CharacterView,
} from "@/entities/character";
import {
  CATEGORY_INFO,
  type Encyclopedia,
  type EntryCategory,
} from "@/entities/encyclopedia-entry";
import {
  CharacterSearch,
  filterCharacters,
} from "@/features/search-characters";
import { Butterfly, RuneBand, Tabs, type TabItem } from "@/shared/ui";
import { useTabParam } from "../lib/use-tab-param";
import { CategoryPanel } from "./CategoryPanel";
import { MemberPanel } from "./MemberPanel";

type Tab = "thirteen" | "cast" | EntryCategory;

const TABS: TabItem<Tab>[] = [
  { id: "thirteen", label: "The Thirteen" },
  { id: "cast", label: "Supporting cast" },
  { id: "places", label: "Places" },
  { id: "events", label: "Events" },
  { id: "abilities", label: "Abilities" },
  { id: "artifacts", label: "Artifacts" },
  { id: "mysteries", label: "Unsealed" },
];
const TAB_IDS = TABS.map((t) => t.id);

const MOTES = Array.from({ length: 16 }, (_, i) => ({
  left: `${(i * 61 + 13) % 100}%`,
  bottom: -(10 + ((i * 37) % 60)),
  size: 3 + (i % 4),
  delay: `-${(i * 0.7).toFixed(1)}s`,
  duration: `${8 + (i % 6)}s`,
  cream: i % 3 === 0,
}));

/** Encyclopedia: choosing a member re-tints the whole page in their colour. */
export function CharacterSelect({
  thirteen,
  supporting,
  encyclopedia,
}: {
  thirteen: CharacterView[];
  supporting: CharacterView[];
  encyclopedia: Encyclopedia;
}) {
  const [tab, setTab] = useTabParam<Tab>(TAB_IDS, "thirteen");
  const [sel, setSel] = useState(0);
  const [query, setQuery] = useState("");

  const member = thirteen[sel];
  const isThirteen = tab === "thirteen";
  const accent = isThirteen ? accentOf(member) : "#FEC999";
  const roster = filterCharacters(thirteen, query);
  const everyone = [...thirteen, ...supporting];
  const partner = member.partner
    ? (everyone.find((c) => c.slug === member.partner) ?? null)
    : null;
  const partnerName = partner ? shortNameOf(partner) : member.partner;
  const step = (d: number) =>
    setSel((s) => (s + d + thirteen.length) % thirteen.length);

  const bgArt = isThirteen ? member.art : null;
  const bgRunes = isThirteen
    ? (member.runes ?? "")
    : tab === "cast"
      ? "ᚲᚨᛊᛏ"
      : CATEGORY_INFO[tab].runes;

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative isolate">
        <div
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
          aria-hidden="true"
        >
          {bgArt && (
            <Image
              key={bgArt}
              src={bgArt}
              alt=""
              fill
              sizes="50vw"
              className="scale-125 animate-fade-up object-cover opacity-40 blur-[46px] saturate-[1.3]"
            />
          )}
          <div
            className="absolute inset-0 transition-[background] duration-700"
            style={{
              background: `radial-gradient(ellipse at 30% 40%, ${accent}22, rgba(26,16,21,0) 60%), linear-gradient(180deg, rgba(26,16,21,0.55), rgba(26,16,21,0.85))`,
            }}
          />
          <div className="stars absolute inset-0 opacity-70" />
          <div className="stars-sm absolute inset-0 opacity-35" />
          <RuneBand
            glow={false}
            className="absolute -right-[2%] top-40 text-[150px] tracking-[0.15em] opacity-[0.07] [writing-mode:vertical-rl]"
            style={{ color: accent }}
          >
            {bgRunes}
          </RuneBand>
          {MOTES.map((m, i) => (
            <span
              key={i}
              className="absolute animate-rise rounded-full"
              style={{
                left: m.left,
                bottom: m.bottom,
                width: m.size,
                height: m.size,
                background: m.cream ? "#F4F4C7" : accent,
                boxShadow: `0 0 10px ${accent}`,
                animationDelay: m.delay,
                animationDuration: m.duration,
              }}
            />
          ))}
          <Butterfly
            width={40}
            color={accent}
            className="right-[8%] top-[22%] animate-float"
          />
          <Butterfly
            width={26}
            color="#F4F4C7"
            className="left-[6%] top-[64%] animate-float opacity-70 [animation-delay:-3s]"
          />
        </div>

        <div className="mx-auto flex max-w-[1320px] flex-wrap items-end justify-between gap-x-10 gap-y-5 px-[clamp(20px,4vw,56px)] pt-2.5">
          <div className="flex flex-col gap-2">
            <RuneBand glow={false} className="text-[13px] text-apricot">
              ᚦᛖ ᚨᚱᚲᚺᛁᚹᛖ ᛟᚠ ᚾᚨᛗᛖᛊ
            </RuneBand>
            <h1 className="m-0 font-heading text-[clamp(40px,4.4vw,64px)] font-normal leading-none">
              Encyclopedia
            </h1>
          </div>
          {isThirteen && <CharacterSearch value={query} onChange={setQuery} />}
        </div>

        <Tabs
          items={TABS}
          value={tab}
          onChange={setTab}
          label="Encyclopedia categories"
          className="mx-auto mt-[22px] max-w-[1320px] px-[clamp(20px,4vw,56px)]"
        />

        {isThirteen ? (
          <>
            <MemberPanel
              member={member}
              partnerName={partnerName}
              onPrev={() => step(-1)}
              onNext={() => step(1)}
            />
            <section
              aria-label="Choose a member"
              className="mx-auto max-w-[1320px] px-[clamp(20px,4vw,56px)] pb-[90px] pt-[34px]"
            >
              <div className="flex items-center justify-between pb-3.5 text-xs tracking-[0.3em] text-mist">
                <span aria-live="polite">
                  {query.trim() ? `${roster.length} FOUND` : "CHOOSE A MEMBER"}
                </span>
                <span>
                  {numberPadded(member)} / {thirteen.length}
                </span>
              </div>
              <div className="flex gap-3.5 overflow-x-auto px-1 pb-2.5 pt-3.5">
                {roster.map((c) => (
                  <CharacterCard
                    key={c.slug}
                    character={c}
                    selected={c.slug === member.slug}
                    onSelect={() => setSel(thirteen.indexOf(c))}
                  />
                ))}
                {roster.length === 0 && (
                  <span className="px-2.5 py-[60px] text-base text-mist">
                    No one by that name in the archive.
                  </span>
                )}
              </div>
            </section>
          </>
        ) : (
          <CategoryPanel
            key={tab}
            tab={tab}
            entries={tab === "cast" ? [] : encyclopedia[tab]}
            cast={supporting}
          />
        )}
      </div>
    </MotionConfig>
  );
}
