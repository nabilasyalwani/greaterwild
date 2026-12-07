/** content/memoriam.json: the In Memoriam page's words, kept out of code. */
export type Author = {
  name: string;
  aka: string;
  intro: string;
  portrait: string | null;
  biography: {
    title: string;
    paragraphs: string[];
    timeline: { label: string; text: string; color: string }[];
    facts: { label: string; value: string }[];
  };
  photos: {
    src: string | null;
    caption: string | null;
    size: "large" | "wide" | "small";
  }[];
  quotes: { text: string; source: string }[];
  friends: { quote: string; name: string; relation: string }[];
};
