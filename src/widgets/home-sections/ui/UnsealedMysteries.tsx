import Image from "next/image";
import Link from "next/link";
import type { EncyclopediaEntry } from "@/entities/encyclopedia-entry";
import { DecodeText, RuneBand } from "@/shared/ui";

const ROMAN = ["I", "II", "III", "IV", "V"];
const TILTS = [
  "-rotate-[4deg]",
  "rotate-[3deg] translate-y-10",
  "-rotate-[2deg] -translate-y-2.5",
];

/** Open questions as pinned, slightly scattered cards; runes decode on view. */
export function UnsealedMysteries({
  mysteries,
  art,
}: {
  mysteries: EncyclopediaEntry[];
  art: string | null;
}) {
  return (
    <section className="relative overflow-hidden bg-deep-sea px-[clamp(20px,5vw,72px)] py-[120px]">
      <div className="stars absolute inset-0 opacity-50" aria-hidden="true" />
      {art && (
        <div className="absolute inset-y-0 right-0 w-[34%] opacity-35 [mask-image:linear-gradient(90deg,transparent,#000_60%)]">
          <Image src={art} alt="" fill sizes="34vw" className="object-cover" />
        </div>
      )}
      <div className="relative mx-auto flex max-w-[1280px] flex-col gap-14">
        <div className="flex flex-col gap-3.5">
          <RuneBand className="text-base">ᚢᚾᛊᛖᚨᛚᛖᛞ</RuneBand>
          <h2 className="m-0 font-heading text-[clamp(44px,5vw,80px)] font-normal leading-[0.95]">
            Unsealed <span className="text-apricot">Mysteries</span>
          </h2>
          <p className="m-0 max-w-[560px] text-[19px] font-light leading-[1.65] text-mist">
            Questions the story never answered. They stay open here on purpose,
            to remember and wonder about.
          </p>
        </div>
        <div className="flex flex-wrap items-start gap-7">
          {mysteries.slice(0, 3).map((m, i) => (
            <Link
              key={m.slug}
              href={`/encyclopedia?tab=mysteries#${m.slug}`}
              className={`relative flex max-w-[360px] flex-[1_1_260px] flex-col gap-[18px] rounded-md bg-ink-night px-[30px] py-[34px] text-moon-cream no-underline shadow-[0_0_0_1px_rgba(254,201,153,0.5),0_30px_60px_rgba(0,0,0,0.45)] transition-[transform,box-shadow] duration-450 ease-arch hover:z-[5] hover:!translate-y-[-10px] hover:!rotate-0 hover:scale-[1.06] hover:text-moon-cream hover:shadow-[0_0_0_1px_#54F9FB,0_0_40px_rgba(84,249,251,0.35)] ${TILTS[i % TILTS.length]}`}
            >
              <span className="flex size-[54px] items-center justify-center rounded-full bg-seal font-logo text-[30px] text-apricot shadow-[0_0_0_3px_#1A1015,0_0_0_4px_#FEC999]">
                {ROMAN[i]}
              </span>
              {m.runes && (
                <RuneBand
                  glow={false}
                  className="text-[13px] text-apricot opacity-70"
                >
                  {m.runes}
                </RuneBand>
              )}
              <DecodeText
                text={m.title}
                speed={45}
                className="font-heading text-[28px] leading-[1.2]"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
