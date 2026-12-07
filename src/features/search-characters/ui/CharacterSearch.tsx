"use client";

import { useId } from "react";

export function CharacterSearch({
  value,
  onChange,
  label = "Search the thirteen",
}: {
  value: string;
  onChange: (value: string) => void;
  label?: string;
}) {
  const id = useId();
  return (
    <div className="relative flex-[0_1_360px]">
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#89B1C3"
        strokeWidth="1.8"
        className="pointer-events-none absolute left-[18px] top-3.5"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="M16.5 16.5 L21 21" />
      </svg>
      <input
        id={id}
        type="search"
        placeholder="Search a name…"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="min-h-[46px] w-full rounded-full border border-moon-cream/25 bg-ink-night/55 pl-[46px] pr-[18px] font-sans text-[15px] text-moon-cream placeholder:text-mist focus:outline-2 focus:outline-offset-2 focus:outline-rune-cyan"
      />
    </div>
  );
}
