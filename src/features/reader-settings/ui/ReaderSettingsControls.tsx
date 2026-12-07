"use client";

import { Select } from "@base-ui/react/select";
import { cn } from "@/shared/lib/utils";
import { ToolButton, ToolGroup } from "@/shared/ui";
import {
  FONT_SIZE,
  READER_FONTS,
  READER_THEMES,
  type ReaderFont,
  type ReaderFontId,
  type ReaderTheme,
  type ReaderThemeId,
} from "../model";

export function FontSizeControl({
  size,
  onSmaller,
  onBigger,
}: {
  size: number;
  onSmaller: () => void;
  onBigger: () => void;
}) {
  return (
    <ToolGroup>
      <ToolButton
        onClick={onSmaller}
        disabled={size <= FONT_SIZE.min}
        aria-label="Smaller text"
      >
        A−
      </ToolButton>
      <span
        className="min-w-10 text-center text-[13px] opacity-80"
        aria-live="polite"
      >
        {size}px
      </span>
      <ToolButton
        onClick={onBigger}
        disabled={size >= FONT_SIZE.max}
        aria-label="Larger text"
        className="text-[17px]"
      >
        A+
      </ToolButton>
    </ToolGroup>
  );
}

export function ThemePicker({
  theme,
  onChange,
}: {
  theme: ReaderTheme;
  onChange: (id: ReaderThemeId) => void;
}) {
  return (
    <ToolGroup role="radiogroup" aria-label="Reading theme">
      {READER_THEMES.map((t) => (
        <ToolButton
          key={t.id}
          role="radio"
          aria-checked={t.id === theme.id}
          onClick={() => onChange(t.id)}
        >
          <span
            className="size-3 rounded-full shadow-[0_0_0_1px_rgba(137,177,195,0.7)]"
            style={{ background: t.swatch }}
            aria-hidden="true"
          />
          {t.label}
        </ToolButton>
      ))}
    </ToolGroup>
  );
}

const FONT_ITEMS = READER_FONTS.map((f) => ({ value: f.id, label: f.label }));

/** "Aa" drawn in the font itself, so readers see the shape before picking. */
function FontSample({
  font,
  className,
}: {
  font: ReaderFont;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full leading-none",
        className,
      )}
      style={{ fontFamily: font.family }}
    >
      Aa
    </span>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="m3 8.5 3.2 3.2L13 4.5" />
    </svg>
  );
}

/**
 * Reading font for the toolbar: a pill that opens a themed menu where every
 * option is previewed in its own typeface. Keyboard and screen-reader support
 * come from Base UI's Select.
 */
export function FontPicker({
  font,
  theme,
  onChange,
}: {
  font: ReaderFont;
  theme: ReaderTheme;
  onChange: (id: ReaderFontId) => void;
}) {
  return (
    <Select.Root
      items={FONT_ITEMS}
      value={font.id}
      onValueChange={(v) => v && onChange(v as ReaderFontId)}
    >
      <Select.Trigger
        aria-label={`Reading font: ${font.label}`}
        className="group inline-flex min-h-[50px] cursor-pointer items-center gap-2.5 rounded-full border-0 bg-transparent py-[3px] pl-[3px] pr-4 text-sm text-inherit shadow-[0_0_0_1px_rgba(137,177,195,0.35)] outline-none hover:bg-mist/15 focus-visible:shadow-[0_0_0_2px_var(--accent)] data-popup-open:bg-mist/15"
        style={{ "--accent": theme.accent } as React.CSSProperties}
      >
        <FontSample
          font={font}
          className="size-11 bg-mist/15 text-[17px] group-data-popup-open:bg-[var(--accent)] group-data-popup-open:text-ink-night"
        />
        <Select.Value
          className="max-w-[9.5rem] truncate"
          style={{ fontFamily: font.family }}
        />
        <Select.Icon className="flex opacity-70 transition-transform duration-200 group-data-popup-open:rotate-180">
          <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
            <path
              d="M1.5 3.5 L5 7 L8.5 3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner
          alignItemWithTrigger={false}
          side="bottom"
          align="end"
          sideOffset={10}
          className="z-30 outline-none"
        >
          <Select.Popup
            className="w-[300px] origin-[var(--transform-origin)] rounded-2xl p-2 font-sans shadow-[0_0_0_1px_rgba(137,177,195,0.35),0_24px_60px_rgba(0,0,0,0.45)] outline-none transition-[scale,opacity] duration-150 ease-out data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0"
            style={
              {
                background: theme.bg,
                color: theme.fg,
                "--accent": theme.accent,
              } as React.CSSProperties
            }
          >
            <div className="px-3 pb-2 pt-1.5 text-[11px] tracking-[0.28em] opacity-60">
              READING FONT
            </div>
            <Select.List className="flex flex-col gap-0.5">
              {READER_FONTS.map((f) => (
                <Select.Item
                  key={f.id}
                  value={f.id}
                  className="group/item flex min-h-14 cursor-pointer items-center gap-3 rounded-xl px-2.5 py-2 outline-none select-none data-highlighted:bg-mist/15 data-selected:bg-[color-mix(in_srgb,var(--accent)_14%,transparent)]"
                >
                  <FontSample
                    font={f}
                    className="size-10 bg-mist/10 text-lg group-data-selected/item:bg-[var(--accent)] group-data-selected/item:text-ink-night"
                  />
                  <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <Select.ItemText
                      className="truncate text-[17px] leading-tight"
                      style={{ fontFamily: f.family }}
                    >
                      {f.label}
                    </Select.ItemText>
                    <span className="text-xs opacity-60">{f.note}</span>
                  </span>
                  <Select.ItemIndicator className="flex text-[var(--accent)]">
                    <CheckIcon />
                  </Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  );
}

/**
 * Reading font as a list of choices, for roomy places like the mobile
 * sidebar where a menu inside a panel would feel cramped.
 */
export function FontList({
  font,
  theme,
  onChange,
}: {
  font: ReaderFont;
  theme: ReaderTheme;
  onChange: (id: ReaderFontId) => void;
}) {
  return (
    <div
      role="radiogroup"
      aria-label="Reading font"
      className="grid grid-cols-2 gap-2"
      style={{ "--accent": theme.accent } as React.CSSProperties}
    >
      {READER_FONTS.map((f) => {
        const selected = f.id === font.id;
        return (
          <button
            key={f.id}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(f.id)}
            className="relative flex min-h-[92px] cursor-pointer flex-col items-start justify-between gap-2 rounded-xl border-0 bg-mist/10 p-3 text-left text-inherit shadow-[0_0_0_1px_rgba(137,177,195,0.25)] outline-none hover:bg-mist/15 focus-visible:shadow-[0_0_0_2px_var(--accent)] aria-checked:bg-[color-mix(in_srgb,var(--accent)_14%,transparent)] aria-checked:shadow-[0_0_0_1.5px_var(--accent)]"
          >
            <span
              className="text-[28px] leading-none"
              style={{ fontFamily: f.family }}
              aria-hidden="true"
            >
              Aa
            </span>
            <span className="flex flex-col gap-0.5">
              <span
                className="text-[15px] leading-tight"
                style={{ fontFamily: f.family }}
              >
                {f.label}
              </span>
              <span className="text-[11px] opacity-60">{f.note}</span>
            </span>
            {selected && (
              <CheckIcon className="absolute right-3 top-3 text-[var(--accent)]" />
            )}
          </button>
        );
      })}
    </div>
  );
}
