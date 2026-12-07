import {
  IM_Fell_English,
  Inter,
  Noto_Sans_Runic,
  Plus_Jakarta_Sans,
} from "next/font/google";
import localFont from "next/font/local";

/** Agresion — the GreaterWild wordmark only. */
export const agresion = localFont({
  src: "../../../public/fonts/Agresion.ttf",
  variable: "--font-agresion",
  display: "swap",
});

/** Velenor — headings and big numerals. */
export const velenor = localFont({
  src: "../../../public/fonts/VelenorRegular-ARB8D-BF6a688a1025c0d.ttf",
  variable: "--font-velenor",
  display: "swap",
});

/** Outfit — all body text. */
export const outfit = localFont({
  src: "../../../public/fonts/Outfit-VariableFont_wght.ttf",
  variable: "--font-outfit",
  weight: "100 900",
  display: "swap",
});

/** Noto Sans Runic — decorative rune bands. */
export const notoRunic = Noto_Sans_Runic({
  weight: "400",
  subsets: ["runic"],
  variable: "--font-noto-runic",
  display: "swap",
});

/*
 * Reading fonts a visitor can pick in the episode reader. Not preloaded:
 * the browser only downloads one when a reader actually selects it.
 */
export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: false,
});

export const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
  preload: false,
});

export const imFellEnglish = IM_Fell_English({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-im-fell",
  display: "swap",
  preload: false,
});

export const fontVariables = [
  agresion.variable,
  velenor.variable,
  outfit.variable,
  notoRunic.variable,
  inter.variable,
  plusJakarta.variable,
  imFellEnglish.variable,
].join(" ");
