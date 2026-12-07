import type { CSSProperties, ReactNode } from "react";
import { cn } from "../lib/utils";

/*
 * The concept board's recurring shapes. Elements stay straight; these only
 * decorate. All are aria-hidden.
 */

const BUTTERFLY_PATH =
  "M17 12 C10 0 1 2 2 9 C3 15 11 15 17 12 Z M17 12 C24 0 33 2 32 9 C31 15 23 15 17 12 Z M17 12 C12 18 8 23 11 23 C14 23 16 18 17 12 Z M17 12 C22 18 26 23 23 23 C20 23 18 18 17 12 Z";

export function Butterfly({
  color = "var(--rune-cyan)",
  glow,
  width = 40,
  className,
  style,
}: {
  color?: string;
  glow?: string;
  width?: number;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      width={width}
      height={Math.round(width * 0.7)}
      viewBox="0 0 34 24"
      className={cn("pointer-events-none absolute", className)}
      style={style}
      aria-hidden="true"
    >
      <path
        d={BUTTERFLY_PATH}
        fill={color}
        style={{ filter: `drop-shadow(0 0 8px ${glow ?? color})` }}
      />
    </svg>
  );
}

/** Stepped corner bracket; flip it with `scale-x-[-1]` etc. */
export function CornerBracket({
  size = 56,
  double = false,
  color = "var(--moon-cream)",
  className,
}: {
  size?: number;
  double?: boolean;
  color?: string;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 56 56"
      fill="none"
      stroke={color}
      strokeWidth="1.2"
      className={cn("pointer-events-none absolute", className)}
      aria-hidden="true"
    >
      <path d="M1 55 V16 H16 V1 H55" />
      {double && <path d="M8 55 V22 H22 V8 H55" strokeOpacity="0.5" />}
      <circle cx="16" cy="16" r="4" />
    </svg>
  );
}

/** Four corner brackets for an ornamented panel (parent must be relative). */
export function CornerBrackets({ color }: { color?: string }) {
  return (
    <>
      <CornerBracket double color={color} className="-left-px -top-px" />
      <CornerBracket
        double
        color={color}
        className="-right-px -top-px -scale-x-100"
      />
      <CornerBracket
        double
        color={color}
        className="-bottom-px -left-px -scale-y-100"
      />
      <CornerBracket
        double
        color={color}
        className="-bottom-px -right-px -scale-100"
      />
    </>
  );
}

/** Scrolling filigree corner from the Home hero. */
export function FiligreeCorner({ className }: { className?: string }) {
  return (
    <svg
      width="110"
      height="110"
      viewBox="0 0 90 90"
      fill="none"
      stroke="var(--apricot)"
      strokeWidth="1.1"
      className={cn("pointer-events-none absolute", className)}
      aria-hidden="true"
    >
      <path d="M2 88 V20 Q2 2 20 2 H88" />
      <path d="M10 88 V26 Q10 10 26 10 H88" strokeOpacity="0.5" />
      <path d="M26 26 C42 24 46 42 34 45 C25 47 21 37 28 33" />
      <circle cx="20" cy="20" r="3" fill="var(--apricot)" />
      <path d="M50 10 L55 4 L60 10 L55 16 Z" />
      <path d="M10 50 L4 55 L10 60 L16 55 Z" />
    </svg>
  );
}

/** Slowly turning clock / compass ring. */
export function ClockRing({
  size,
  color = "var(--apricot)",
  className,
  style,
}: {
  size: number;
  color?: string;
  className?: string;
  style?: CSSProperties;
}) {
  const c = size / 2;
  const tick = size * 0.06;
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className={cn(
        "pointer-events-none absolute animate-spin-slow",
        className,
      )}
      style={style}
      aria-hidden="true"
    >
      <circle
        cx={c}
        cy={c}
        r={c - 10}
        fill="none"
        stroke={color}
        strokeDasharray="1 14"
      />
      <circle
        cx={c}
        cy={c}
        r={c * 0.86}
        fill="none"
        stroke="var(--moon-cream)"
        strokeOpacity="0.5"
      />
      <path
        d={`M${c} 0 V${tick} M${c} ${size - tick} V${size} M0 ${c} H${tick} M${size - tick} ${c} H${size}`}
        stroke="var(--moon-cream)"
      />
    </svg>
  );
}

/** Line, diamond and two dots: the section divider. */
export function DiamondRule({
  color = "var(--apricot)",
  lineColor = "currentColor",
  className,
}: {
  color?: string;
  lineColor?: string;
  className?: string;
}) {
  return (
    <svg
      width="240"
      height="20"
      viewBox="0 0 240 20"
      className={className}
      aria-hidden="true"
    >
      <path d="M0 10 H92 M148 10 H240" stroke={lineColor} strokeOpacity="0.5" />
      <path d="M120 2 L128 10 L120 18 L112 10 Z" fill="none" stroke={color} />
      <circle cx="102" cy="10" r="2.5" fill={color} />
      <circle cx="138" cy="10" r="2.5" fill={color} />
    </svg>
  );
}

/** Runic lettering. Decorative, so hidden from screen readers. */
export function RuneBand({
  children,
  glow = true,
  className,
  style,
}: {
  children: ReactNode;
  glow?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <span
      className={cn("rune", glow && "rune-glow", className)}
      style={style}
      aria-hidden="true"
    >
      {children}
    </span>
  );
}

/** "— CHAPTER I —" style label with fading rules either side. */
export function SectionLabel({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "flex items-center justify-center gap-4 font-heading text-[17px] uppercase tracking-[0.3em] text-moon-cream",
        "before:h-px before:w-[46px] before:bg-gradient-to-r before:from-transparent before:to-moon-cream",
        "after:h-px after:w-[46px] after:bg-gradient-to-l after:from-transparent after:to-moon-cream",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function PaperBoat({
  width = 54,
  className,
  style,
}: {
  width?: number;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      width={width}
      height={Math.round((width * 34) / 54)}
      viewBox="0 0 54 34"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path d="M2 18 L52 18 L42 32 L12 32 Z" fill="#F4F4C7" />
      <path d="M14 18 L27 2 L40 18 Z" fill="#E6E8D0" />
      <path d="M27 2 L27 18" stroke="#89B1C3" />
    </svg>
  );
}

/** Heartbeat that draws itself into waves (In Memoriam). */
export function HeartbeatLine({ className }: { className?: string }) {
  return (
    <svg
      width="100%"
      height="80"
      viewBox="0 0 1200 80"
      preserveAspectRatio="none"
      className={cn("mx-auto block max-w-[1200px]", className)}
      aria-hidden="true"
    >
      <path
        className="animate-pulse-line [stroke-dasharray:1200]"
        d="M0 40 H420 L440 40 L455 12 L470 66 L488 6 L505 58 L520 40 H560 C600 26 640 54 680 40 C720 26 760 54 800 40 C840 26 880 54 920 40 C960 26 1000 54 1040 40 C1080 26 1120 54 1160 40 H1200"
        fill="none"
        stroke="var(--rune-cyan)"
        strokeWidth="1.6"
        style={{ filter: "drop-shadow(0 0 6px var(--rune-cyan))" }}
      />
    </svg>
  );
}
