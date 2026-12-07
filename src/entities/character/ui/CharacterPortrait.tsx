import Image from "next/image";
import { cn } from "@/shared/lib/utils";
import { accentOf, initialOf } from "../lib";
import type { CharacterView } from "../model";

/**
 * A character's art filling its parent (which must be `relative` and sized),
 * washed in their accent colour. Without art, shows their initial instead.
 */
export function CharacterPortrait({
  character,
  sizes,
  priority = false,
  tint = "card",
  initialClassName,
}: {
  character: Pick<CharacterView, "name" | "art" | "artBlur" | "accent">;
  sizes: string;
  priority?: boolean;
  /** `card`: soft wash. `hero`: stronger top glow for big frames. */
  tint?: "card" | "hero";
  initialClassName?: string;
}) {
  const accent = accentOf(character);
  const top = tint === "hero" ? "66" : "44";
  return (
    <>
      {character.art ? (
        <Image
          src={character.art}
          alt=""
          fill
          sizes={sizes}
          priority={priority}
          placeholder={character.artBlur ? "blur" : "empty"}
          blurDataURL={character.artBlur ?? undefined}
          className="object-cover object-top"
        />
      ) : (
        <span
          className={cn(
            "absolute inset-x-0 top-[20%] text-center font-logo text-[136px] leading-none text-moon-cream [text-shadow:0_0_30px_rgba(0,0,0,0.6)]",
            initialClassName,
          )}
          aria-hidden="true"
        >
          {initialOf(character)}
        </span>
      )}
      <span
        className="pointer-events-none absolute inset-0"
        style={{
          background: `linear-gradient(180deg, ${accent}${top}, rgba(26,16,21,0.05) 40%, rgba(26,16,21,0.92))`,
        }}
        aria-hidden="true"
      />
    </>
  );
}
