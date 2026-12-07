import type { EncyclopediaEntry } from "../model";

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

/** Pinned card for a place, event, artifact or mystery. */
export function EntryCard({
  entry,
  kind,
  index,
}: {
  entry: EncyclopediaEntry;
  kind: string;
  index: number;
}) {
  return (
    <article
      id={entry.slug}
      className="relative flex scroll-mt-28 flex-col gap-3 rounded-lg bg-[linear-gradient(180deg,rgba(44,55,91,0.55),rgba(26,16,21,0.85))] px-7 pb-7 pt-[34px] shadow-[0_0_0_1px_rgba(254,201,153,0.3),inset_0_0_0_7px_rgba(26,16,21,0.35),inset_0_0_0_8px_rgba(254,201,153,0.12)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-[0_0_0_1px_#FEC999,0_0_40px_rgba(254,201,153,0.15),inset_0_0_0_7px_rgba(26,16,21,0.35),inset_0_0_0_8px_rgba(254,201,153,0.25)]"
    >
      <span
        className="absolute -top-[15px] left-7 flex size-[30px] items-center justify-center rounded-full bg-deep-sea font-heading text-sm text-apricot shadow-[0_0_0_3px_#1A1015,0_0_0_4px_#FEC999]"
        aria-hidden="true"
      >
        {ROMAN[index] ?? index + 1}
      </span>
      <span className="pt-1 text-xs uppercase tracking-[0.28em] text-apricot">
        {kind}
      </span>
      <h3 className="m-0 font-heading text-[28px] font-normal leading-[1.15]">
        {entry.title}
      </h3>
      <p className="m-0 text-base font-light leading-relaxed text-mist">
        {entry.note}
      </p>
    </article>
  );
}
