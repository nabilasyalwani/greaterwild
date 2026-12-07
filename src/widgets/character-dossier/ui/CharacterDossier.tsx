import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import {
  accentOf,
  CharacterPortrait,
  FIELD_FALLBACK,
  initialOf,
  numberLabel,
  shortNameOf,
  splitName,
  type CharacterView,
  type PartnerRef,
  type ProfileField,
} from "@/entities/character";
import type { SeasonView } from "@/entities/season";
import { ArchFrame, Butterfly, ClockRing, RuneBand } from "@/shared/ui";
import { ScaleIn } from "./ScaleIn";

const ROWS: { key: ProfileField; label: string }[] = [
  { key: "role", label: "Occupation" },
  { key: "gender", label: "Gender" },
  { key: "hair", label: "Hair" },
  { key: "partner", label: "Partner" },
  { key: "born", label: "Born" },
  { key: "ability", label: "Ability" },
];

const TILTS = [
  "-rotate-3",
  "rotate-2 translate-y-[30px]",
  "-rotate-1 -translate-y-1.5",
  "rotate-[4deg] translate-y-5",
];

export function CharacterDossier({
  character: c,
  partner,
  seasons,
  prev,
  next,
}: {
  character: CharacterView;
  partner: PartnerRef | null;
  seasons: (SeasonView & { episodeCount: number })[];
  prev: CharacterView;
  next: CharacterView;
}) {
  const accent = accentOf(c);
  const [first, last] = splitName(c.name);
  const short = shortNameOf(c);
  const isThirteen = c.group === "thirteen";
  const appearsIn = isThirteen
    ? seasons
    : seasons.filter((s) => s.number === c.firstSeason);

  const ties: ReactNode[] = [];
  if (partner) {
    ties.push(
      <TieCard
        key="partner"
        href={partner.slug ? `/encyclopedia/${partner.slug}` : undefined}
        eyebrow="Partner"
        eyebrowColor="#FEC999"
        title={partner.name}
        note={isThirteen ? "Season 2" : null}
      />,
    );
  }
  for (const s of appearsIn) {
    ties.push(
      <TieCard
        key={s.slug}
        href={`/stories/${s.slug}`}
        eyebrow="Appears in"
        eyebrowColor={s.accent}
        title={s.title}
        note={`${s.genre} · ${s.episodeCount} episodes`}
      />,
    );
  }
  if (!c.born) {
    ties.push(
      <div
        key="mystery"
        className="relative flex flex-col gap-2.5 rounded-md bg-ink-night p-7 shadow-[0_0_0_1px_rgba(254,201,153,0.5),0_26px_60px_rgba(0,0,0,0.45)]"
      >
        <span className="absolute -top-4 left-1/2 -ml-4 size-8 rounded-full bg-seal shadow-[0_0_0_3px_#1A1D27,0_0_0_4px_#FEC999]" />
        <RuneBand glow={false} className="pt-1.5 text-xs text-apricot">
          ᚢᚾᛊᛖᚨᛚᛖᛞ
        </RuneBand>
        <span className="font-heading text-[26px] leading-[1.2]">
          Where and when was {short} born?
        </span>
        <span className="text-base font-light text-mist">
          The archive never recorded it.
        </span>
      </div>,
    );
  }

  const value = (key: ProfileField) =>
    key === "partner" ? (partner?.name ?? null) : c[key];

  return (
    <>
      <section className="relative min-h-[920px] overflow-hidden border-t border-moon-cream/10">
        <div className="stars absolute inset-0 opacity-85" aria-hidden="true" />
        <div
          className="absolute inset-y-0 left-0 w-[56%] [clip-path:polygon(0_0,100%_0,74%_100%,0_100%)]"
          style={{ background: `color-mix(in srgb, ${accent} 22%, #1E2E4D)` }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-y-0 left-0 w-[56%] [clip-path:polygon(99.2%_0,100%_0,74.8%_100%,74%_100%)]"
          style={{ background: accent, boxShadow: `0 0 30px ${accent}` }}
          aria-hidden="true"
        />
        <RuneBand className="absolute left-[30px] top-[60px] text-xl opacity-70 [writing-mode:vertical-rl] max-md:hidden">
          {(c.runes ?? "ᚷᚱᛖᚨᛏᛖᚱᚹᛁᛚᛞ") +
            (c.number ? ` ✦ ${numberLabel(c)}` : "")}
        </RuneBand>
        <span
          className="pointer-events-none absolute -bottom-[60px] left-[6%] font-logo text-[520px] leading-none text-moon-cream/[0.06]"
          aria-hidden="true"
        >
          {initialOf({ name: short })}
        </span>

        <div className="relative z-[2] mx-auto flex max-w-[1340px] flex-wrap items-center gap-x-16 gap-y-12 px-[clamp(20px,4vw,56px)] pb-20 pt-10">
          <div className="relative flex min-h-[760px] flex-[1_1_460px] items-center justify-center max-md:min-h-[600px]">
            <ClockRing
              size={640}
              className="max-w-none opacity-50 [animation-duration:70s]"
            />
            <ScaleIn className="relative w-[min(100%,440px)]">
              <ArchFrame accent={accent} innerAccent={accent}>
                <CharacterPortrait
                  character={c}
                  sizes="440px"
                  tint="hero"
                  priority
                  initialClassName="top-[20%] text-[280px]"
                />
              </ArchFrame>
            </ScaleIn>
            <Butterfly
              width={56}
              color={accent}
              className="right-[8%] top-[12%] animate-float"
            />
            <Butterfly
              width={34}
              color="#F4F4C7"
              className="bottom-[16%] left-[8%] animate-float opacity-80 [animation-delay:-3s]"
            />
          </div>

          <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-[26px]">
            <div className="flex flex-wrap items-center gap-3">
              <Tag style={{ background: accent }}>Profile</Tag>
              <Tag style={{ background: "#F4F4C7" }}>
                {isThirteen
                  ? `${numberLabel(c)} · The Thirteen`
                  : "Supporting cast"}
              </Tag>
            </div>
            <h1 className="m-0 font-heading text-[clamp(72px,8.5vw,136px)] font-normal uppercase leading-[0.85]">
              {first}
              {last && (
                <>
                  <br />
                  <span
                    className="text-outline [-webkit-text-stroke-width:2px]"
                    style={
                      {
                        "--stroke": accent,
                        textShadow: `0 0 40px ${accent}73`,
                      } as CSSProperties
                    }
                  >
                    {last}
                  </span>
                </>
              )}
            </h1>
            {c.tagline && (
              <span className="text-xl tracking-[0.06em] text-apricot">
                {c.tagline}
              </span>
            )}
            {(c.bio ?? c.personality) && (
              <p className="m-0 max-w-[560px] text-xl font-light leading-[1.65]">
                {c.bio ?? c.personality}
              </p>
            )}
            <dl className="m-0 flex max-w-[560px] flex-col gap-2.5 pl-3.5">
              {ROWS.map(({ key, label }) => {
                const v = value(key);
                const bar = !v
                  ? "#DE8E9E"
                  : key === "partner"
                    ? "#FEC999"
                    : accent;
                return (
                  <div
                    key={key}
                    className="flex -skew-x-[14deg] items-stretch bg-ink-night/85 shadow-[0_0_0_1px_rgba(244,244,199,0.16)]"
                  >
                    <span
                      className="w-2 skew-x-[14deg]"
                      style={{ background: bar }}
                    />
                    <dt className="w-[150px] shrink-0 skew-x-[14deg] px-[18px] py-3.5 text-[13px] uppercase tracking-[0.22em] text-mist">
                      {label}
                    </dt>
                    <dd
                      className={`m-0 skew-x-[14deg] px-[18px] py-3.5 text-lg ${v ? "" : "italic text-ember"}`}
                    >
                      {key === "partner" && partner?.slug ? (
                        <Link
                          href={`/encyclopedia/${partner.slug}`}
                          className="text-rune-cyan hover:text-moon-cream"
                        >
                          {partner.name}
                        </Link>
                      ) : (
                        (v ?? FIELD_FALLBACK[key])
                      )}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </div>
      </section>

      {ties.length > 0 && (
        <section className="relative overflow-hidden bg-abyss px-[clamp(20px,5vw,72px)] py-[110px]">
          <div className="relative mx-auto flex max-w-[1200px] flex-col gap-14">
            <h2 className="m-0 font-heading text-[clamp(40px,4.6vw,72px)] font-normal leading-none">
              Threads &amp; <span style={{ color: accent }}>ties</span>
            </h2>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-x-7 gap-y-12">
              {ties.map((t, i) => (
                <div
                  key={i}
                  className={`transition-transform duration-400 ease-arch hover:!translate-y-[-8px] hover:!rotate-0 ${TILTS[i % TILTS.length]}`}
                >
                  {t}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <nav
        aria-label="Other members"
        className="flex flex-wrap justify-between gap-5 px-[clamp(20px,5vw,72px)] py-14"
      >
        <NavPill href={`/encyclopedia/${prev.slug}`} bg="#F4F4C7">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M16 3 L4 12 L16 21 Z" />
          </svg>
          <span>
            {[numberLabel(prev), shortNameOf(prev)].filter(Boolean).join(" · ")}
          </span>
        </NavPill>
        <NavPill href={`/encyclopedia/${next.slug}`} bg={accentOf(next)}>
          <span>
            {[numberLabel(next), shortNameOf(next)].filter(Boolean).join(" · ")}
          </span>
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M8 3 L20 12 L8 21 Z" />
          </svg>
        </NavPill>
      </nav>
    </>
  );
}

function Tag({
  children,
  style,
}: {
  children: ReactNode;
  style: CSSProperties;
}) {
  return (
    <span
      className="inline-block -skew-x-[14deg] px-5 py-2 text-sm font-semibold uppercase tracking-[0.24em] text-ink-night"
      style={style}
    >
      {children}
    </span>
  );
}

function TieCard({
  href,
  eyebrow,
  eyebrowColor,
  title,
  note,
}: {
  href?: string;
  eyebrow: string;
  eyebrowColor: string;
  title: string;
  note: string | null;
}) {
  const body = (
    <>
      <span
        className="text-xs uppercase tracking-[0.26em]"
        style={{ color: eyebrowColor }}
      >
        {eyebrow}
      </span>
      <span className="font-heading text-[32px]">{title}</span>
      {note && <span className="text-base font-light text-mist">{note}</span>}
    </>
  );
  const cls =
    "relative flex flex-col gap-2.5 rounded-md bg-abyss p-7 text-moon-cream no-underline shadow-[0_0_0_1px_rgba(244,244,199,0.16),0_26px_60px_rgba(0,0,0,0.45)]";
  return href ? (
    <Link
      href={href}
      className={`${cls} hover:text-moon-cream hover:shadow-[0_0_0_1px_#54F9FB,0_26px_60px_rgba(0,0,0,0.45)]`}
    >
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  );
}

function NavPill({
  href,
  bg,
  children,
}: {
  href: string;
  bg: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-14 -skew-x-[14deg] items-center gap-3.5 px-7 font-heading text-[22px] text-ink-night no-underline hover:!bg-rune-cyan hover:text-ink-night [&>*]:skew-x-[14deg]"
      style={{ background: bg }}
    >
      {children}
    </Link>
  );
}
