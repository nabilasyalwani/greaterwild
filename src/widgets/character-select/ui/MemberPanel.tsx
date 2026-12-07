"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  accentOf,
  CharacterPortrait,
  FIELD_FALLBACK,
  numberPadded,
  splitName,
  type CharacterView,
  type ProfileField,
} from "@/entities/character";
import {
  ArchFrame,
  ArrowIcon,
  ChevronIcon,
  CornerBracket,
  RoundButton,
  RuneBand,
} from "@/shared/ui";

const FACTS: { key: ProfileField; label: string }[] = [
  { key: "role", label: "Role" },
  { key: "hair", label: "Hair" },
  { key: "partner", label: "Partner" },
  { key: "born", label: "Born" },
  { key: "ability", label: "Ability" },
];

const fade = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.45, ease: [0.2, 0.8, 0.2, 1] as const },
};

/** The selected member: arch portrait on the left, profile on the right. */
export function MemberPanel({
  member,
  partnerName,
  onPrev,
  onNext,
}: {
  member: CharacterView;
  partnerName: string | null;
  onPrev: () => void;
  onNext: () => void;
}) {
  const accent = accentOf(member);
  const [first, last] = splitName(member.name);
  const value = (key: ProfileField) =>
    key === "partner" ? partnerName : (member[key] as string | null);

  return (
    <section className="mx-auto flex max-w-[1320px] flex-wrap items-center gap-x-[72px] gap-y-10 px-[clamp(20px,4vw,56px)] pt-10">
      <div className="relative flex min-h-[640px] flex-[1_1_420px] items-center justify-center">
        <svg
          width="600"
          height="600"
          viewBox="0 0 600 600"
          className="absolute left-1/2 top-1/2 -ml-[300px] -mt-[300px] max-w-none animate-spin-slow opacity-55"
          aria-hidden="true"
        >
          <circle
            cx="300"
            cy="300"
            r="290"
            fill="none"
            stroke={accent}
            strokeOpacity="0.5"
            strokeDasharray="1 10"
          />
          <circle
            cx="300"
            cy="300"
            r="250"
            fill="none"
            stroke="#F4F4C7"
            strokeOpacity="0.25"
          />
          <path
            d="M300 0 V30 M300 570 V600 M0 300 H30 M570 300 H600"
            stroke="#F4F4C7"
            strokeOpacity="0.6"
          />
        </svg>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={member.slug}
            {...fade}
            className="relative w-[min(100%,390px)]"
          >
            <ArchFrame accent={accent}>
              <CharacterPortrait
                character={member}
                sizes="390px"
                tint="hero"
                priority
                initialClassName="top-[21%] text-[250px]"
              />
            </ArchFrame>
          </motion.div>
        </AnimatePresence>
        <CornerBracket
          size={64}
          double
          color="var(--apricot)"
          className="left-[8%] top-10"
        />
        <CornerBracket
          size={64}
          double
          color="var(--apricot)"
          className="bottom-10 right-[8%] -scale-100"
        />
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={member.slug}
          {...fade}
          className="flex min-w-0 flex-[1_1_460px] flex-col gap-[22px]"
        >
          <div className="flex items-center gap-3.5">
            <span
              className="font-heading text-[44px] leading-none"
              style={{ color: accent, textShadow: `0 0 24px ${accent}` }}
            >
              {numberPadded(member)}
            </span>
            <span className="flex flex-col gap-0.5">
              <span className="text-xs tracking-[0.3em] text-mist">
                THE THIRTEEN
              </span>
              {member.runes && (
                <RuneBand
                  glow={false}
                  className="text-[13px]"
                  style={{ color: accent }}
                >
                  {member.runes}
                </RuneBand>
              )}
            </span>
          </div>
          <h2
            className="m-0 font-heading text-[clamp(56px,6.4vw,104px)] font-normal leading-[0.9]"
            aria-live="polite"
          >
            {first}
            {last && (
              <>
                <br />
                <span
                  className="text-outline"
                  style={
                    {
                      "--stroke": accent,
                      textShadow: `0 0 40px ${accent}55`,
                    } as React.CSSProperties
                  }
                >
                  {last}
                </span>
              </>
            )}
          </h2>
          {member.personality && (
            <p className="m-0 max-w-[540px] text-xl font-light leading-[1.7]">
              {member.personality}
            </p>
          )}
          <dl className="m-0 max-w-[540px] border-t border-moon-cream/12">
            {FACTS.map(({ key, label }) => {
              const v = value(key);
              return (
                <div
                  key={key}
                  className="grid grid-cols-[130px_minmax(0,1fr)] items-baseline gap-4 border-b border-moon-cream/12 py-3.5"
                >
                  <dt className="text-xs uppercase tracking-[0.24em] text-mist">
                    {label}
                  </dt>
                  <dd
                    className={
                      v
                        ? "m-0 text-[17px]"
                        : "m-0 text-[17px] italic text-ember"
                    }
                  >
                    {v ?? FIELD_FALLBACK[key]}
                  </dd>
                </div>
              );
            })}
          </dl>
          <div className="flex flex-wrap items-center gap-3.5 pt-1.5">
            <RoundButton onClick={onPrev} aria-label="Previous member">
              <ChevronIcon direction="left" />
            </RoundButton>
            <RoundButton onClick={onNext} aria-label="Next member">
              <ChevronIcon direction="right" />
            </RoundButton>
            <Link
              href={`/encyclopedia/${member.slug}`}
              className="inline-flex min-h-[52px] items-center gap-3 rounded-full px-[26px] text-[15px] font-medium tracking-[0.06em] text-ink-night no-underline hover:text-ink-night"
              style={{ background: accent, boxShadow: `0 0 30px ${accent}66` }}
            >
              Open full dossier <ArrowIcon width={30} />
            </Link>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
