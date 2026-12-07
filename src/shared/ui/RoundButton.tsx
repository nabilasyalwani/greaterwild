import type { ComponentProps } from "react";
import { cn } from "../lib/utils";

/** 52px circular icon button. Always pass an `aria-label`. */
export function RoundButton({
  className,
  type = "button",
  ...props
}: ComponentProps<"button"> & { "aria-label": string }) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex size-[52px] shrink-0 cursor-pointer items-center justify-center rounded-full border border-moon-cream/45 bg-ink-night/60 text-moon-cream transition-[color,border-color,box-shadow] hover:border-rune-cyan hover:text-rune-cyan hover:shadow-[0_0_20px_rgba(84,249,251,0.4)]",
        className,
      )}
      {...props}
    />
  );
}

export function ChevronIcon({
  direction,
  size = 20,
}: {
  direction: "left" | "right";
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <path
        d={direction === "left" ? "M15 5 L8 12 L15 19" : "M9 5 L16 12 L9 19"}
      />
    </svg>
  );
}

export function ArrowIcon({ width = 36 }: { width?: number }) {
  return (
    <svg
      width={width}
      height="12"
      viewBox={`0 0 ${width} 12`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <path
        d={`M0 6 H${width - 2} M${width - 8} 1 L${width - 2} 6 L${width - 8} 11`}
      />
    </svg>
  );
}
