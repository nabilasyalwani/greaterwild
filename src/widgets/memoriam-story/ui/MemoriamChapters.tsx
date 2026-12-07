import Image from "next/image";
import type { Author } from "@/entities/author";
import { site } from "@/shared/config";
import {
  ButtonLink,
  CornerBrackets,
  HeartbeatLine,
  PaperBoat,
  Reveal,
  SectionLabel,
} from "@/shared/ui";
import { Chapter, OrnatePanel } from "./Chapter";
import { HerWords } from "./HerWords";

const heading =
  "m-0 font-heading text-[clamp(38px,4.4vw,64px)] font-normal leading-[1.05]";

export function Biography({ bio }: { bio: Author["biography"] }) {
  return (
    <Chapter>
      <OrnatePanel className="mx-auto flex max-w-[1120px] flex-col items-center gap-14 px-[clamp(24px,6vw,88px)] pb-[72px] pt-20 text-center">
        <CornerBrackets />
        <div
          className="absolute -top-6 left-1/2 -ml-6 flex size-12 items-center justify-center rounded-full bg-ink-night shadow-[0_0_0_1px_#F4F4C7]"
          aria-hidden="true"
        >
          <Image
            src={site.logo}
            alt=""
            width={30}
            height={30}
            className="h-[30px] w-auto"
          />
        </div>
        <div className="flex max-w-[760px] flex-col items-center gap-[18px]">
          <SectionLabel>Chapter I</SectionLabel>
          <h2 className={heading}>{bio.title}</h2>
          {bio.paragraphs.map((p, i) => (
            <p
              key={i}
              className={`m-0 text-[19px] font-light leading-[1.75] ${i > 0 ? "text-mist" : ""}`}
            >
              {p}
            </p>
          ))}
        </div>
        <Reveal
          stagger={0.15}
          className="m-0 grid w-full list-none grid-cols-[repeat(auto-fit,minmax(190px,1fr))] gap-6 p-0"
        >
          {bio.timeline.map((t) => (
            <div key={t.label} className="flex flex-col items-center gap-3">
              <span
                className="size-[18px] rotate-45 border bg-deep-sea"
                style={{
                  borderColor: t.color,
                  boxShadow: `0 0 14px color-mix(in srgb, ${t.color} 50%, transparent)`,
                }}
                aria-hidden="true"
              />
              <span
                className="font-heading text-[34px]"
                style={{ color: t.color }}
              >
                {t.label}
              </span>
              <span className="text-base leading-normal">{t.text}</span>
            </div>
          ))}
        </Reveal>
        <div className="grid w-full grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-6">
          {bio.facts.map((f, i) => (
            <div
              key={f.label}
              className={`flex flex-col items-center gap-3.5 rounded-[120px_120px_8px_8px] bg-abyss/60 px-6 pb-[30px] pt-[34px] ${i % 2 ? "shadow-[0_0_0_1px_rgba(244,244,199,0.3)]" : "shadow-[0_0_0_1px_rgba(84,249,251,0.3)]"}`}
            >
              <span
                className={`text-[13px] uppercase tracking-[0.26em] ${i % 2 ? "text-moon-cream" : "text-rune-cyan"}`}
              >
                {f.label}
              </span>
              <span className="font-heading text-2xl">{f.value}</span>
            </div>
          ))}
        </div>
      </OrnatePanel>
    </Chapter>
  );
}

const PHOTO_SPAN = {
  large: "col-span-2 row-span-2 max-sm:col-span-1",
  wide: "col-span-2 max-sm:col-span-1",
  small: "",
};
const PHOTO_BG = [
  "linear-gradient(160deg,#2C375B,#1E2E4D)",
  "linear-gradient(160deg,#224581,#5F9AC0)",
  "linear-gradient(160deg,#1E2E4D,#5F9AC0)",
  "linear-gradient(160deg,#1E2E4D,#89B1C3)",
  "linear-gradient(160deg,#275099,#1E2E4D)",
];

export function Photographs({ photos }: { photos: Author["photos"] }) {
  return (
    <Chapter>
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-12 text-center">
        <div className="flex flex-col items-center gap-4">
          <SectionLabel>Chapter II</SectionLabel>
          <h2 className={heading}>Photographs we kept</h2>
        </div>
        <div className="grid w-full grid-flow-dense auto-rows-[210px] grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-4">
          {photos.map((p, i) => (
            <figure
              key={i}
              className={`relative m-0 overflow-hidden rounded-md shadow-[0_0_0_1px_rgba(244,244,199,0.2)] transition-shadow hover:shadow-[0_0_0_1px_#54F9FB,0_0_40px_rgba(84,249,251,0.25)] ${PHOTO_SPAN[p.size]}`}
            >
              {p.src ? (
                <Image
                  src={p.src}
                  alt={p.caption ?? ""}
                  fill
                  sizes="(min-width: 900px) 440px, 100vw"
                  className="object-cover"
                />
              ) : (
                <div
                  className="flex size-full items-center justify-center text-xs tracking-[0.22em]"
                  style={{ background: PHOTO_BG[i % PHOTO_BG.length] }}
                >
                  [ PHOTO ]
                </div>
              )}
              {p.caption && (
                <figcaption className="absolute bottom-3.5 left-4 text-sm text-moon-cream">
                  {p.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      </div>
    </Chapter>
  );
}

export function Quotes({ quotes }: { quotes: Author["quotes"] }) {
  return (
    <Chapter>
      <OrnatePanel className="mx-auto flex max-w-[980px] flex-col items-center gap-[30px] bg-[linear-gradient(180deg,rgba(30,46,77,0.55),rgba(26,29,39,0.75))] px-[clamp(24px,6vw,88px)] pb-14 pt-20 text-center">
        <CornerBrackets />
        <SectionLabel>Chapter III · Her words</SectionLabel>
        <HerWords quotes={quotes} />
      </OrnatePanel>
    </Chapter>
  );
}

export function FriendsEyes({ friends }: { friends: Author["friends"] }) {
  return (
    <Chapter>
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-12 text-center">
        <div className="flex flex-col items-center gap-4">
          <SectionLabel>Chapter IV</SectionLabel>
          <h2 className={heading}>Through her friends’ eyes</h2>
        </div>
        <div className="grid w-full grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-6 text-left">
          {friends.map((f, i) => {
            const c = i % 2 ? "#F4F4C7" : "#54F9FB";
            return (
              <figure
                key={i}
                className="m-0 flex flex-col gap-[18px] rounded-lg border-t-[3px] bg-abyss/85 px-[30px] py-[34px]"
                style={{
                  borderTopColor: c,
                  boxShadow: `0 0 0 1px color-mix(in srgb, ${c} 30%, transparent)`,
                }}
              >
                <blockquote className="m-0 text-[19px] font-light leading-[1.75]">
                  {f.quote}
                </blockquote>
                <figcaption className="flex items-center gap-3">
                  <span
                    className="size-11 shrink-0 rounded-full bg-[linear-gradient(160deg,#2C375B,#1E2E4D)]"
                    aria-hidden="true"
                  />
                  <span className="flex flex-col">
                    <span className="text-base text-moon-cream">{f.name}</span>
                    <span className="text-sm text-mist">{f.relation}</span>
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </Chapter>
  );
}

export function Farewell() {
  return (
    <section className="relative z-[2] isolate overflow-hidden px-6 pb-[200px] pt-[60px] text-center">
      <div className="absolute inset-x-0 bottom-0 h-40" aria-hidden="true">
        <svg
          width="100%"
          height="160"
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
        >
          <path
            d="M0 60 C160 40 320 80 480 60 C640 40 800 80 960 60 C1120 40 1280 80 1440 60 V160 H0 Z"
            fill="#224581"
            fillOpacity="0.6"
          />
          <path
            d="M0 100 C180 86 360 114 540 100 C720 86 900 114 1080 100 C1260 86 1350 110 1440 100 V160 H0 Z"
            fill="#1E2E4D"
          />
          <path
            d="M0 60 C160 40 320 80 480 60 C640 40 800 80 960 60 C1120 40 1280 80 1440 60"
            fill="none"
            stroke="#54F9FB"
            strokeOpacity="0.5"
          />
        </svg>
        <PaperBoat
          width={40}
          className="absolute bottom-[82px] left-[62%] animate-bob"
        />
        <PaperBoat
          width={28}
          className="absolute bottom-[90px] left-[30%] animate-bob [animation-delay:-2s]"
        />
      </div>
      <div className="mx-auto flex max-w-[700px] flex-col items-center gap-[22px]">
        <Image
          src={site.logo}
          alt=""
          width={120}
          height={120}
          className="h-[120px] w-auto drop-shadow-[0_0_30px_rgba(84,249,251,0.35)]"
        />
        <h2 className="m-0 font-heading text-[clamp(40px,4.6vw,68px)] font-normal leading-[1.05]">
          Thank you, Inun.
        </h2>
        <p className="m-0 text-xl font-light leading-[1.7] text-mist">
          The thirteen are still out there, living the lives you gave them.
          Every paper boat on this sea is sailing toward you.
        </p>
        <ButtonLink href="/stories" variant="ghost">
          Return to the stories
        </ButtonLink>
      </div>
    </section>
  );
}

export function Heartbeat() {
  return (
    <div className="relative z-[2] px-[clamp(20px,5vw,72px)] pb-10">
      <HeartbeatLine />
    </div>
  );
}
