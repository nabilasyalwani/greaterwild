import type { CSSProperties, ReactNode } from "react";
import { cn } from "../lib/utils";

/**
 * The signature arch window: rounded top, square-ish base, glowing outline in
 * `accent`, with two inset hairlines and a star at the crown.
 */
export function ArchFrame({
  accent = "var(--rune-cyan)",
  innerAccent,
  star = true,
  className,
  style,
  children,
}: {
  accent?: string;
  /** Colour of the second inset line; defaults to faint cream. */
  innerAccent?: string;
  star?: boolean;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}) {
  return (
    <div
      className={cn(
        "stars-sm arch relative aspect-[2/3] w-full overflow-hidden bg-abyss",
        className,
      )}
      style={{
        boxShadow: `0 0 0 2px ${accent}, 0 0 90px color-mix(in srgb, ${accent} 33%, transparent), 0 40px 90px rgba(0,0,0,0.6)`,
        ...style,
      }}
    >
      {children}
      <span
        className="pointer-events-none absolute inset-3.5 rounded-[999px_999px_8px_8px] border border-moon-cream/50"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute inset-[26px] rounded-[999px_999px_4px_4px] border"
        style={{
          borderColor: innerAccent
            ? `color-mix(in srgb, ${innerAccent} 35%, transparent)`
            : "rgb(244 244 199 / 0.18)",
        }}
        aria-hidden="true"
      />
      {star && (
        <span
          className="pointer-events-none absolute left-1/2 top-10 -ml-[7px] size-3.5 rounded-full"
          style={{
            background: accent,
            boxShadow: `0 0 18px ${accent}, 0 0 48px ${accent}`,
          }}
          aria-hidden="true"
        />
      )}
    </div>
  );
}
