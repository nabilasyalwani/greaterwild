import { cn } from "@/shared/lib/utils";
import { accentOf, numberLabel, shortNameOf } from "../lib";
import type { CharacterView } from "../model";
import { CharacterPortrait } from "./CharacterPortrait";

/** Small arch card used to pick a member from the roster. */
export function CharacterCard({
  character,
  selected,
  onSelect,
}: {
  character: CharacterView;
  selected: boolean;
  onSelect: () => void;
}) {
  const accent = accentOf(character);
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      aria-label={character.name}
      className={cn(
        "stars-sm relative h-40 w-28 shrink-0 cursor-pointer overflow-hidden rounded-[999px_999px_10px_10px] bg-abyss transition-[transform,box-shadow,opacity] duration-300 ease-arch hover:-translate-y-2",
        selected ? "-translate-y-3.5 opacity-100" : "opacity-80",
      )}
      style={{
        boxShadow: selected
          ? `0 0 0 2px ${accent}, 0 0 34px ${accent}88`
          : "0 0 0 1px rgba(244,244,199,0.2)",
      }}
    >
      <CharacterPortrait
        character={character}
        sizes="112px"
        initialClassName="top-[34px] text-[54px]"
      />
      <span className="absolute inset-x-0 bottom-3 flex flex-col items-center gap-px">
        <span className="font-heading text-[15px] text-moon-cream">
          {shortNameOf(character)}
        </span>
        <span
          className="text-[10px] tracking-[0.2em]"
          style={{ color: accent }}
        >
          {numberLabel(character)}
        </span>
      </span>
    </button>
  );
}
