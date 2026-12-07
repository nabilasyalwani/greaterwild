/**
 * A deliberately small markdown reader for manuscripts: a YAML-ish header,
 * paragraphs, images, scene breaks and `[[term]]` / `[[term|label]]` marks.
 * It knows nothing about the story; callers decide what a term links to.
 */

export type FrontmatterValue = string | number | boolean | null;

export type Inline =
  | { type: "text"; text: string }
  | { type: "term"; term: string; label: string };

export type Block =
  | { type: "paragraph"; inlines: Inline[] }
  | { type: "image"; src: string; alt: string }
  | { type: "break" };

export function parseFrontmatter(raw: string): {
  data: Record<string, FrontmatterValue>;
  body: string;
} {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(raw);
  if (!match) return { data: {}, body: raw };

  const data: Record<string, FrontmatterValue> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const pair = /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(line.trim());
    if (pair) data[pair[1]] = parseScalar(pair[2]);
  }
  return { data, body: raw.slice(match[0].length) };
}

function parseScalar(value: string): FrontmatterValue {
  const v = value.trim();
  if (v === "" || v === "null" || v === "~") return v === "" ? "" : null;
  if (v === "true" || v === "false") return v === "true";
  if (/^-?\d+(\.\d+)?$/.test(v)) return Number(v);
  if (
    (v.startsWith('"') && v.endsWith('"')) ||
    (v.startsWith("'") && v.endsWith("'"))
  ) {
    return v.slice(1, -1).replace(/\\"/g, '"');
  }
  return v;
}

const IMAGE = /^!\[([^\]]*)\]\(([^)\s]+)\)$/;
const BREAK = /^(\*\s*\*\s*\*|-{3,}|_{3,}|~{3,})$/;
const TERM = /\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g;

export function parseBlocks(body: string): Block[] {
  return body
    .split(/\r?\n\s*\r?\n/)
    .map((chunk) => chunk.trim())
    .filter(Boolean)
    .map((chunk): Block => {
      const image = IMAGE.exec(chunk);
      if (image) return { type: "image", alt: image[1], src: image[2] };
      if (BREAK.test(chunk)) return { type: "break" };
      return {
        type: "paragraph",
        inlines: parseInlines(chunk.replace(/\s*\r?\n\s*/g, " ")),
      };
    });
}

export function parseInlines(text: string): Inline[] {
  const out: Inline[] = [];
  let last = 0;
  for (const m of text.matchAll(TERM)) {
    if (m.index > last)
      out.push({ type: "text", text: text.slice(last, m.index) });
    const term = m[1].trim();
    out.push({ type: "term", term, label: (m[2] ?? m[1]).trim() });
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push({ type: "text", text: text.slice(last) });
  return out;
}

export function countWords(blocks: Block[]): number {
  let words = 0;
  for (const b of blocks) {
    if (b.type !== "paragraph") continue;
    for (const i of b.inlines) {
      const t = i.type === "text" ? i.text : i.label;
      words += t.split(/\s+/).filter(Boolean).length;
    }
  }
  return words;
}
