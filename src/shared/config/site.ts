export const site = {
  name: "GreaterWild",
  tagline: "Great – Rare – Wild",
  description:
    "The Unfinished Archive: two seasons, thirteen lives, kept exactly as they were written.",
  credit:
    "The Unfinished Archive · a universe by Ainun Nabila Ramadhani (RYN), since 2021",
  logo: "/art/logo/gw-logo-white.webp",
} as const;

export type NavLink = { href: string; label: string };

export const mainNav: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/stories", label: "Stories" },
  { href: "/encyclopedia", label: "Encyclopedia" },
  { href: "/in-memoriam", label: "In Memoriam" },
];

export const footerNav: NavLink[] = mainNav.slice(1);
