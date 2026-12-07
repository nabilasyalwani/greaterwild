import { cva, type VariantProps } from "class-variance-authority";
import Link from "next/link";
import type { ComponentProps, CSSProperties } from "react";
import { cn } from "../lib/utils";

const button = cva(
  "inline-flex min-h-[50px] cursor-pointer items-center justify-center gap-2.5 rounded-full px-[30px] text-base font-medium tracking-[0.04em] no-underline transition-colors disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      variant: {
        /** Cyan signal button. */
        primary:
          "bg-rune-cyan text-ink-night shadow-[0_0_30px_rgba(84,249,251,0.45)] hover:bg-moon-cream hover:text-ink-night",
        /** Outline on dark. Set `--tone` to recolour (e.g. rose on Memoriam). */
        ghost:
          "border border-[color:var(--tone,rgb(244_244_199/0.5))] bg-transparent text-[color:var(--tone,var(--moon-cream))] hover:border-rune-cyan hover:text-rune-cyan",
        /** Solid fill in a computed accent: set `--tone`. */
        accent:
          "bg-[var(--tone)] text-ink-night shadow-[0_0_30px_color-mix(in_srgb,var(--tone)_45%,transparent)] hover:bg-moon-cream hover:text-ink-night",
      },
    },
    defaultVariants: { variant: "primary" },
  },
);

type Variant = VariantProps<typeof button>;
type ToneStyle = CSSProperties & { "--tone"?: string };

type LinkButtonProps = Omit<ComponentProps<typeof Link>, "style"> &
  Variant & { tone?: string; style?: ToneStyle };

export function ButtonLink({
  variant,
  tone,
  className,
  style,
  ...props
}: LinkButtonProps) {
  return (
    <Link
      className={cn(button({ variant }), className)}
      style={tone ? { ...style, "--tone": tone } : style}
      {...props}
    />
  );
}

type ButtonProps = Omit<ComponentProps<"button">, "style"> &
  Variant & { tone?: string; style?: ToneStyle };

export function Button({
  variant,
  tone,
  className,
  style,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(button({ variant }), className)}
      style={tone ? { ...style, "--tone": tone } : style}
      {...props}
    />
  );
}

export { button as buttonVariants };
