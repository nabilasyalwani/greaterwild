import type { ComponentProps } from "react";
import { cn } from "../lib/utils";

/** Pill-shaped cluster of tool buttons. Inherits text colour from its theme. */
export function ToolGroup({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-0.5 rounded-full p-[3px] shadow-[0_0_0_1px_rgba(137,177,195,0.35)]",
        className,
      )}
      {...props}
    />
  );
}

export function ToolButton({
  className,
  type = "button",
  ...props
}: ComponentProps<"button">) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-2 rounded-full border-0 bg-transparent px-3.5 font-sans text-sm text-inherit hover:bg-mist/20",
        "aria-pressed:bg-rune-cyan aria-pressed:text-ink-night aria-checked:bg-rune-cyan aria-checked:text-ink-night",
        className,
      )}
      {...props}
    />
  );
}
