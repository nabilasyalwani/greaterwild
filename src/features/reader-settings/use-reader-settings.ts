"use client";

import { useLocalStorage } from "@/shared/lib/use-local-storage";
import {
  DEFAULT_SETTINGS,
  FONT_SIZE,
  fontById,
  themeById,
  type ReaderFontId,
  type ReaderSettings,
  type ReaderThemeId,
} from "./model";

/** Text size, theme, font and chapter-list visibility, remembered between visits. */
export function useReaderSettings() {
  const [settings, setSettings] = useLocalStorage<ReaderSettings>(
    "gw-reader-settings",
    DEFAULT_SETTINGS,
  );
  const clamp = (n: number) =>
    Math.min(FONT_SIZE.max, Math.max(FONT_SIZE.min, n));

  return {
    size: settings.size,
    theme: themeById(settings.theme),
    font: fontById(settings.font),
    // Settings saved before this option existed have no `chapters`: show it.
    showChapters: settings.chapters ?? true,
    smaller: () =>
      setSettings((s) => ({ ...s, size: clamp(s.size - FONT_SIZE.step) })),
    bigger: () =>
      setSettings((s) => ({ ...s, size: clamp(s.size + FONT_SIZE.step) })),
    setTheme: (theme: ReaderThemeId) => setSettings((s) => ({ ...s, theme })),
    setFont: (font: ReaderFontId) => setSettings((s) => ({ ...s, font })),
    toggleChapters: () =>
      setSettings((s) => ({ ...s, chapters: !(s.chapters ?? true) })),
  };
}
