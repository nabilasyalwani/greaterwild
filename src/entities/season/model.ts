/** One row of content/seasons.json. */
export type Season = {
  slug: string;
  number: number;
  roman: string;
  title: string;
  genre: string;
  /** Season accent: cyan for One, coral for Two. */
  accent: string;
  /** Colour washed over the season art, as an rgba() string. */
  tint: string;
  /** One-line pitch for the Home split. */
  teaser: string;
  blurb: string;
  art: string;
  drive: string;
};

export type SeasonView = Season & { artBlur: string | null };
