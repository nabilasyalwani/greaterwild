import { Butterfly, ClockRing, RuneBand } from "@/shared/ui";

/** Stories background: stars, sea glows, a slow ring, drifting runes, butterflies. */
export function DriftingSky() {
  return (
    <div
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      <div className="stars absolute inset-0 opacity-85" />
      <div className="absolute -left-[15%] -top-[10%] h-[80%] w-[70%] rounded-full bg-[radial-gradient(closest-side,rgba(39,80,153,0.5),rgba(26,16,21,0))]" />
      <div className="absolute -bottom-[20%] -right-[15%] h-[80%] w-[70%] rounded-full bg-[radial-gradient(closest-side,rgba(250,117,106,0.2),rgba(26,16,21,0))]" />
      <ClockRing
        size={1100}
        className="left-1/2 top-[40%] -ml-[550px] -mt-[550px] opacity-[0.18] [animation-duration:90s]"
      />
      <RuneBand className="absolute left-[4%] top-[22%] animate-drift text-[26px] opacity-25">
        ᛊᛏᛟᚱᛁᛖᛊ
      </RuneBand>
      <RuneBand className="absolute right-[6%] top-[12%] animate-drift text-lg opacity-30 [animation-delay:-3s]">
        ᚦᛖ ᚨᚱᚲᚺᛁᚹᛖ
      </RuneBand>
      <RuneBand className="absolute bottom-[4%] left-[40%] animate-drift text-[22px] opacity-20 [animation-delay:-5s]">
        ᛟᚾᛖ ✦ ᛏᚹᛟ
      </RuneBand>
      <span className="absolute left-[12%] top-[70%] size-1.5 animate-twinkle rounded-full bg-moon-cream shadow-[0_0_14px_#54F9FB]" />
      <span className="absolute left-[88%] top-[64%] size-[5px] animate-twinkle rounded-full bg-moon-cream shadow-[0_0_14px_#FA756A] [animation-delay:-2s]" />
      <span className="absolute left-[56%] top-[9%] size-1 animate-twinkle rounded-full bg-rune-cyan shadow-[0_0_12px_#54F9FB] [animation-delay:-1s]" />
      <Butterfly width={40} className="left-[30%] top-[14%] animate-drift" />
      <Butterfly
        width={30}
        color="var(--rose)"
        glow="var(--coral)"
        className="bottom-[10%] right-[22%] animate-drift [animation-delay:-4s]"
      />
    </div>
  );
}
