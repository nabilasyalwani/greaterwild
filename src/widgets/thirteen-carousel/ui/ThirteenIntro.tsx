import { RuneBand } from "@/shared/ui";

/** "Meet the Thirteen" heading band that the carousel tucks under. */
export function ThirteenIntro({ runes }: { runes: string[] }) {
  const band = [...runes, ...runes.slice(0, 3)].join(" ✦ ");
  return (
    <section className="relative overflow-hidden bg-abyss px-[clamp(20px,5vw,72px)] pb-40 pt-[120px]">
      <div className="stars absolute inset-0 opacity-45" aria-hidden="true" />
      <RuneBand className="absolute -inset-x-[10%] top-[46%] -rotate-[7deg] overflow-hidden border-y border-rune-cyan/35 bg-rune-cyan/[0.06] py-3.5 text-center text-[22px] opacity-60">
        {band}
      </RuneBand>
      <svg
        width="900"
        height="900"
        viewBox="0 0 900 900"
        className="absolute -right-[300px] -top-[200px] animate-spin-slow opacity-[0.18]"
        aria-hidden="true"
      >
        <circle cx="450" cy="450" r="440" fill="none" stroke="#F4F4C7" />
        <circle
          cx="450"
          cy="450"
          r="380"
          fill="none"
          stroke="#F4F4C7"
          strokeDasharray="2 10"
        />
        <path
          d="M450 10 V70 M450 830 V890 M10 450 H70 M830 450 H890"
          stroke="#F4F4C7"
          strokeWidth="2"
        />
        <path
          d="M450 450 L450 140 M450 450 L650 520"
          stroke="#FEC999"
          strokeWidth="3"
        />
      </svg>
      <div className="relative mx-auto flex max-w-[1280px] flex-wrap items-end justify-between gap-x-[60px] gap-y-5">
        <h2 className="m-0 font-heading text-[clamp(48px,6vw,96px)] font-normal leading-[0.95]">
          Meet the{" "}
          <span className="text-rune-cyan [text-shadow:0_0_30px_rgba(84,249,251,0.5)]">
            Thirteen
          </span>
        </h2>
        <div className="flex max-w-[420px] items-center gap-[18px]">
          <span className="h-px w-[60px] shrink-0 bg-apricot" />
          <p className="m-0 text-lg font-light leading-relaxed text-mist">
            Thirteen gifted children, one stolen childhood, one family. Pick a
            card.
          </p>
        </div>
      </div>
    </section>
  );
}
