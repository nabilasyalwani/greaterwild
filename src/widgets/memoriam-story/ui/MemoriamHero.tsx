import Image from "next/image";
import type { Author } from "@/entities/author";
import { ButtonLink, ClockRing, PaperBoat, SectionLabel } from "@/shared/ui";

const MOTES = [
  { left: -30, top: 0, size: 5, color: "#F4F4C7", delay: "0s" },
  { left: 18, top: 10, size: 4, color: "#54F9FB", delay: "-1.5s" },
  { left: -6, top: 4, size: 6, color: "#F4F4C7", delay: "-3s" },
  { left: 34, top: 2, size: 3, color: "#9FF6F7", delay: "-4.2s" },
  { left: -44, top: 12, size: 4, color: "#9FF6F7", delay: "-2.4s" },
];

export function MemoriamHero({ author }: { author: Author }) {
  return (
    <section className="relative z-[2] isolate flex flex-col items-center overflow-hidden px-6 pb-[300px] pt-[30px] text-center">
      {/* Crescent moon */}
      <div
        className="absolute right-[10%] -top-2.5 size-[260px] rounded-full bg-moon-cream opacity-90 shadow-[0_0_120px_rgba(244,244,199,0.35),0_0_260px_rgba(84,249,251,0.2)]"
        aria-hidden="true"
      />
      <div
        className="absolute right-[calc(10%-70px)] -top-10 size-[260px] rounded-full bg-abyss"
        aria-hidden="true"
      />
      <ClockRing
        size={760}
        color="var(--moon-cream)"
        className="left-1/2 -top-10 -ml-[380px] max-w-none opacity-35 [animation-duration:120s]"
      />

      <div className="relative aspect-[3/4] w-[340px] max-w-[80vw]">
        <div
          className="absolute -inset-[22px] rounded-[999px_999px_16px_16px] border border-moon-cream/45"
          aria-hidden="true"
        />
        <div
          className="absolute -inset-[34px] rounded-[999px_999px_20px_20px] border border-dashed border-rune-cyan/30"
          aria-hidden="true"
        />
        <div className="stars-sm relative flex size-full items-center justify-center overflow-hidden rounded-[999px_999px_10px_10px] bg-dusk bg-[linear-gradient(170deg,rgba(34,69,129,0.9),rgba(30,46,77,0.9))] text-xs tracking-[0.22em] shadow-[0_0_0_2px_#54F9FB,0_0_80px_rgba(84,249,251,0.3),0_40px_90px_rgba(0,0,0,0.6)]">
          {author.portrait ? (
            <Image
              src={author.portrait}
              alt={`Portrait of ${author.name}`}
              fill
              sizes="340px"
              className="object-cover"
              priority
            />
          ) : (
            "[ PORTRAIT OF INUN ]"
          )}
        </div>
        <span
          className="absolute left-1/2 -top-[52px] -ml-[7px] size-3.5 rounded-full bg-rune-cyan shadow-[0_0_16px_#54F9FB,0_0_44px_#5F9AC0]"
          aria-hidden="true"
        />
        <div className="absolute left-1/2 -top-[60px]" aria-hidden="true">
          {MOTES.map((m, i) => (
            <span
              key={i}
              className="absolute animate-rise rounded-full [--rise:-220px] [animation-duration:6s] [animation-timing-function:ease-out]"
              style={{
                left: m.left,
                top: m.top,
                width: m.size,
                height: m.size,
                background: m.color,
                boxShadow: "0 0 10px #54F9FB",
                animationDelay: m.delay,
              }}
            />
          ))}
        </div>
      </div>

      <PaperBoat className="absolute bottom-[112px] left-[18%] animate-bob" />

      <div className="relative flex max-w-[680px] flex-col items-center gap-[18px] pt-[70px]">
        <SectionLabel>In loving memory</SectionLabel>
        <h1 className="m-0 font-heading text-[clamp(52px,6vw,92px)] font-normal leading-[0.98] [text-shadow:0_0_40px_rgba(84,249,251,0.45)]">
          {author.name}
        </h1>
        <span className="text-[15px] uppercase tracking-[0.3em] text-rune-cyan">
          {author.aka}
        </span>
        <svg width="260" height="22" viewBox="0 0 260 22" aria-hidden="true">
          <path
            d="M0 11 H100 M160 11 H260"
            stroke="#F4F4C7"
            strokeOpacity="0.6"
          />
          <path
            d="M130 2 L139 11 L130 20 L121 11 Z"
            fill="none"
            stroke="#F4F4C7"
          />
          <circle cx="110" cy="11" r="2.5" fill="#F4F4C7" />
          <circle cx="150" cy="11" r="2.5" fill="#F4F4C7" />
        </svg>
        <p className="m-0 text-[21px] font-light leading-[1.75]">
          {author.intro}
        </p>
        <div className="flex flex-wrap justify-center gap-3.5 pt-2.5">
          <ButtonLink href="#wall">Leave a message</ButtonLink>
          <ButtonLink href="/stories" variant="ghost">
            Read her stories
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
