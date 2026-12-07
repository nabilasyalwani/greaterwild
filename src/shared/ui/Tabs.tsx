"use client";

import { useRef, type KeyboardEvent } from "react";
import { cn } from "../lib/utils";

export type TabItem<T extends string> = { id: T; label: string };

/**
 * Underlined tab row with arrow-key navigation. Panels are rendered by the
 * caller; give each panel `id={`${idPrefix}-panel`}` if you need aria-controls.
 */
export function Tabs<T extends string>({
  items,
  value,
  onChange,
  label,
  className,
}: {
  items: TabItem<T>[];
  value: T;
  onChange: (id: T) => void;
  label: string;
  className?: string;
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: KeyboardEvent, i: number) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (i + step + items.length) % items.length;
    refs.current[next]?.focus();
    onChange(items[next].id);
  };

  return (
    <div
      role="tablist"
      aria-label={label}
      className={cn("flex overflow-x-auto", className)}
    >
      {items.map((t, i) => {
        const selected = t.id === value;
        return (
          <button
            key={t.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="tab"
            aria-selected={selected}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(t.id)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={cn(
              "min-h-11 cursor-pointer whitespace-nowrap border-b px-[18px] text-sm uppercase tracking-[0.14em] transition-colors",
              selected
                ? "border-b-2 border-apricot text-moon-cream [text-shadow:0_0_14px_rgba(254,201,153,0.6)]"
                : "border-moon-cream/15 text-mist hover:text-moon-cream",
            )}
          >
            {t.label}
          </button>
        );
      })}
      <span className="flex-1 border-b border-moon-cream/15" />
    </div>
  );
}
