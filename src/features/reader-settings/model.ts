export type ReaderThemeId = "night" | "sea" | "paper";

export type ReaderTheme = {
  id: ReaderThemeId;
  label: string;
  bg: string;
  fg: string;
  /** Sticky toolbar background. */
  bar: string;
  accent: string;
  glow: string;
  swatch: string;
  /** Whether to show the starfield and rising motes behind the text. */
  sky: boolean;
};

export const READER_THEMES: ReaderTheme[] = [
  {
    id: "night",
    label: "Night",
    bg: "#1A1015",
    fg: "#F4F4C7",
    bar: "rgba(26,16,21,0.75)",
    accent: "#54F9FB",
    glow: "rgba(84,249,251,0.45)",
    swatch: "#1A1015",
    sky: true,
  },
  {
    id: "sea",
    label: "Sea",
    bg: "#1E2E4D",
    fg: "#EAF6F6",
    bar: "rgba(30,46,77,0.75)",
    accent: "#54F9FB",
    glow: "rgba(84,249,251,0.45)",
    swatch: "#224581",
    sky: true,
  },
  {
    id: "paper",
    label: "Paper",
    bg: "#FFFFFF",
    fg: "#1A1015",
    bar: "#FFFFFF",
    accent: "#224581",
    glow: "rgba(34,69,129,0.25)",
    swatch: "#FFFFFF",
    sky: true,
  },
];

export const FONT_SIZE = { min: 16, max: 28, step: 2, initial: 20 } as const;

export type ReaderFontId = "outfit" | "inter" | "plus-jakarta" | "im-fell";

export type ReaderFont = {
  id: ReaderFontId;
  label: string;
  /** One-line description shown under the name in the pickers. */
  note: string;
  /** CSS font-family; the variables are set on <html> by shared/config/fonts. */
  family: string;
};

const SANS = "ui-sans-serif, system-ui, sans-serif";

export const READER_FONTS: ReaderFont[] = [
  {
    id: "outfit",
    label: "Outfit",
    note: "Soft and round · default",
    family: `var(--font-outfit), ${SANS}`,
  },
  {
    id: "inter",
    label: "Inter",
    note: "Clean and neutral",
    family: `var(--font-inter), ${SANS}`,
  },
  {
    id: "plus-jakarta",
    label: "Plus Jakarta Sans",
    note: "Warm and modern",
    family: `var(--font-plus-jakarta), ${SANS}`,
  },
  {
    id: "im-fell",
    label: "IM Fell English",
    note: "Old book serif",
    family: "var(--font-im-fell), Georgia, serif",
  },
];

export type ReaderSettings = {
  size: number;
  theme: ReaderThemeId;
  font: ReaderFontId;
  /** Desktop only: whether the chapter list sits beside the text. */
  chapters: boolean;
};

export const DEFAULT_SETTINGS: ReaderSettings = {
  size: FONT_SIZE.initial,
  theme: "night",
  font: "outfit",
  chapters: true,
};

export const themeById = (id: ReaderThemeId) =>
  READER_THEMES.find((t) => t.id === id) ?? READER_THEMES[0];

/** Settings saved before fonts existed have no `font`: fall back to Outfit. */
export const fontById = (id: ReaderFontId | undefined) =>
  READER_FONTS.find((f) => f.id === id) ?? READER_FONTS[0];
