# GreaterWild: how the code is organised

This guide explains how the GreaterWild website code is laid out, why it is laid out that way, and where new code should go. Read it before you add a page, a component or a piece of content.

---

## 1. The big picture

GreaterWild is a **content site**. Almost everything a visitor sees comes from files in [`content/`](../content): episode markdown, `characters.json`, `seasons.json` and the others. Every page is built ahead of time. Only one thing talks to a server while someone is visiting: the message wall on the In Memoriam page, which uses Firebase.

The code in [`src/`](../src) is split into **five layers**. Each layer may only use the layers **below** it:

```
 app        routes and pages              src/app/
  ↓
 widgets    big page sections             src/widgets/
  ↓
 features   things a visitor can do       src/features/
  ↓
 entities   the "nouns" of the story      src/entities/
  ↓
 shared     generic tools and UI pieces   src/shared/
```

The layering is adapted from [Feature-Sliced Design](https://feature-sliced.design/). Because imports only go downward, you can read any file and know that nothing below it depends on it. For example, changing a widget can never break an entity.

---

## 2. The layers, one by one

### `shared/`: knows nothing about GreaterWild's story

Generic building blocks you could copy into another project.

| Folder                                   | What's in it                                                                                                                                                                                                    |
| ---------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`shared/config/`](../src/shared/config) | Fonts, site name and navigation links, colour tokens                                                                                                                                                            |
| [`shared/lib/`](../src/shared/lib)       | Reading `content/` files, the markdown parser, image blur data, Firebase setup, GSAP setup, and the hooks `useLocalStorage` and `useReducedMotion`                                                              |
| [`shared/ui/`](../src/shared/ui)         | Buttons, tabs, tooltip, toolbar, arch frame, wordmark, the decorative motifs (butterfly, clock ring, rune band…), smooth scrolling, and the GSAP entrance animations (`Reveal` on scroll, `StaggerIn` on mount) |

Rule of thumb: if the code says "character", "episode" or "season", it does **not** belong in `shared/`.

### `entities/`: the nouns

There is one folder (a **slice**) for each kind of thing in the story:

| Slice                | Represents                                    | Data comes from             |
| -------------------- | --------------------------------------------- | --------------------------- |
| `character`          | One of the thirteen or a supporting character | `content/characters.json`   |
| `season`             | Season 1, Season 2                            | `content/seasons.json`      |
| `episode`            | One chapter of a season                       | `content/season-N/ep-NN.md` |
| `encyclopedia-entry` | A place, event, ability, artifact or mystery  | `content/encyclopedia.json` |
| `author`             | The author, for the memorial                  | `content/memoriam.json`     |
| `message`            | A message on the memorial wall                | Firestore (live)            |

An entity knows how to **load** its thing, **describe** it (its types and small helpers) and **show** it in a simple way (a card). It does not know about pages or about what a visitor can do with it.

### `features/`: verbs, things a visitor can do

| Slice               | What the visitor does                                                    |
| ------------------- | ------------------------------------------------------------------------ |
| `reader-settings`   | Changes text size, reading font and reading theme (saved in the browser) |
| `auto-scroll`       | Lets the episode scroll by itself                                        |
| `search-characters` | Filters characters by name                                               |
| `post-message`      | Writes a message on the memorial wall                                    |
| `like-message`      | Likes a message, once                                                    |

A feature uses entities, for example `like-message` updates a `message`. A feature never imports another feature.

### `widgets/`: whole sections of a page

A widget combines entities and features into something you'd point at on screen: "the hero", "the reader", "the message wall".

| Widget                                                            | Where it appears                        |
| ----------------------------------------------------------------- | --------------------------------------- |
| `site-header`, `site-footer`                                      | Every page outside the reader           |
| `home-hero`, `thirteen-carousel`, `season-split`, `home-sections` | Home                                    |
| `drifting-sky`, `season-chapters`                                 | Stories and season pages                |
| `reader-view`                                                     | Reading an episode                      |
| `character-select`, `character-dossier`                           | The encyclopedia and a character's page |
| `memoriam-story`, `message-wall`                                  | In Memoriam                             |

A widget never imports another widget. If two widgets need to sit together, the **page** puts them side by side.

### `app/`: routes

[`src/app/`](../src/app) follows the Next.js App Router. Pages here should stay **thin**: read the data, hand it to widgets, done.

There are two **route groups**. A folder name in brackets groups routes without changing the URL.

- `(site)/`: the normal pages, with header, footer and smooth scrolling (Lenis)
- `(reader)/`: the episode reader, with no header, footer or smooth scrolling, so nothing fights the reader's own scroll and auto-scroll

```
/                                  (site)/page.tsx
/stories                           (site)/stories/page.tsx
/stories/season-2                  (site)/stories/[season]/page.tsx
/stories/season-2/ep-03            (reader)/stories/[season]/[episode]/page.tsx
/encyclopedia                      (site)/encyclopedia/page.tsx
/encyclopedia/ryn                  (site)/encyclopedia/[slug]/page.tsx
/in-memoriam                       (site)/in-memoriam/page.tsx
```

---

## 3. Inside a slice

Every slice in `entities/`, `features/` and `widgets/` has the same shape. Here is `entities/character/`:

```
character/
  index.ts      ← the front door (safe to use anywhere, including the browser)
  server.ts     ← the data door (server only: reads files)
  model.ts      ← types: what a Character is
  lib.ts        ← small pure helpers: accentOf, numberLabel, splitName…
  ui/
    CharacterCard.tsx
    CharacterPortrait.tsx
```

### The two doors

From outside a slice you may import only from **`index.ts`** or **`server.ts`**, never from a file deeper inside:

```ts
import { CharacterCard } from "@/entities/character"; // ✅ front door
import { getThirteen } from "@/entities/character/server"; // ✅ data door
import { CharacterCard } from "@/entities/character/ui/CharacterCard"; // ❌ blocked by ESLint
```

**Why two doors?** `server.ts` reads files from disk with Node's `fs`, which doesn't exist in the browser. It starts with `import "server-only"`, so if a browser component imports it by accident, the build fails with a clear error. It doesn't quietly ship broken code. `index.ts` contains nothing server-only, so any component can use it.

Inside a slice, files import each other with relative paths (`./lib`, `../model`). The doors only matter from outside.

---

## 4. How a page is built: one request, start to finish

Here is what happens for `/stories/season-2/ep-03`:

```
content/season-2/ep-03.md
   │  read by shared/lib/content.ts          (fs.readFileSync)
   │  parsed by shared/lib/markdown.ts        (frontmatter + paragraphs/images/[[terms]])
   ▼
entities/episode/server.ts → getEpisode()    (adds image sizes + reading time)
entities/encyclopedia-entry/server.ts        (looks up every [[term]] used)
entities/season/server.ts                    (season colour, title, next season)
   ▼
app/(reader)/stories/[season]/[episode]/page.tsx
   │  collects all of the above and passes it down as props
   ▼
widgets/reader-view  ReaderView              (layout, progress, chapter list)
   ├─ features/reader-settings               (text size, font + theme, saved in the browser)
   ├─ features/auto-scroll
   └─ ManuscriptBody                         (drop cap, term tooltips, images)
```

Data flows **down as props**. Widgets and features never fetch content themselves. Only the page asks the entities' `server.ts` for data.

### Static by default

The project has Next.js **Cache Components** turned on (see [`next.config.ts`](../next.config.ts)). Content is read with _synchronous_ file reads, which Next treats as fixed at build time, so every page becomes a static file. Each dynamic route has a `generateStaticParams()` that lists every season, episode and character, so all of them are built ahead of time. `next build` currently produces 79 pages.

### Server components vs client components

A component is a **server component** unless its file starts with `"use client"`. Server components run only at build time and send plain HTML. Client components also run in the browser.

Use `"use client"` only when a component needs the browser:

- state or effects (`useState`, `useEffect`)
- event handlers (click, scroll, input)
- animation libraries (GSAP, Motion, Lenis, WebGL)
- `localStorage`, `window`, Firebase

Pages and most cards stay on the server. The interactive parts are small client "islands" inside them.

---

## 5. The guardrails: ESLint enforces all of this

The rules above aren't only advice. [`eslint.config.mjs`](../eslint.config.mjs) turns them into errors:

| Rule                    | Example it stops                                             |
| ----------------------- | ------------------------------------------------------------ |
| **No upward imports**   | `entities/` importing from `widgets/`                        |
| **No sideways imports** | `features/like-message` importing `features/post-message`    |
| **Front doors only**    | importing `@/widgets/reader-view/ui/ManuscriptBody` directly |

Run `npm run lint`. If you hit one of these errors, the fix is almost never to disable the rule. It usually means the code is in the wrong layer:

- Two features need the same helper → move the helper down into an entity or `shared/`.
- Two widgets need to talk → let the page own the state and pass it to both.
- A widget wants something deep inside a slice → export it from that slice's `index.ts`.

---

## 6. Where does my new code go?

Answer these questions in order and stop at the first "yes":

1. **Is it a new URL?** → a page in `src/app/(site)/…` (or `(reader)/`).
2. **Is it a large, self-contained section of a page?** → a new widget.
3. **Is it something the visitor _does_ (clicks, types, toggles)?** → a feature.
4. **Is it about one kind of story thing (character, season, episode…)?** → that entity.
5. **Would it make sense in a completely different website?** → `shared/`.

### Recipes

**Add an episode.** Drop `ep-18.md` into `content/season-2/` with the same frontmatter as the others. It appears in the season page, the chapter list and the reader's next/previous links. No code changes are needed.

**Add or edit a character.** Edit `content/characters.json`. Put the art in `public/` and run `npm run images` so `content/images.json` gets the image's size and blur preview. Pages for new characters are built automatically.

**Add a season.** Add an entry to `content/seasons.json` and create the folder `content/season-3/`.

**Add an encyclopedia term.** Add it to `content/encyclopedia.json`. Write it in an episode as `[[slug]]` or `[[slug|shown text]]` to get a tooltip.

**Add a new feature,** for example "bookmark an episode":

```
src/features/bookmark-episode/
  index.ts                 export { BookmarkButton } from "./ui/BookmarkButton";
  use-bookmarks.ts         uses useLocalStorage from shared/lib
  ui/BookmarkButton.tsx    "use client"
```

Then use `BookmarkButton` inside `widgets/reader-view`, and nowhere lower.

---

## 7. Cross-cutting topics

**Styling.** Tailwind v4. The palette, fonts and custom animations are defined once in [`src/app/globals.css`](../src/app/globals.css) under `@theme`, so you write `text-rune-cyan`, `font-heading`, `animate-float`. Colours that change per item (a character's accent, a season's colour) are passed through inline `style` or a CSS variable.

**Motion and accessibility.** Every animation respects the visitor's "reduce motion" setting. CSS animations are switched off in `globals.css`, Motion uses `reducedMotion="user"`, and the GSAP and WebGL code checks `useReducedMotion()`. Keep this up in new animations.

**Images.** Use `next/image`. Its width, height and blur placeholder come from `content/images.json` through `getImageMeta()`.

**Firebase (the message wall only).**

- [`shared/lib/firebase.ts`](../src/shared/lib/firebase.ts) connects to Firebase, and turns on App Check (reCAPTCHA v3) when its key is set.
- [`entities/message/api.ts`](../src/entities/message/api.ts) is the _only_ code that reads or writes Firestore.
- [`firestore.rules`](../firestore.rules) allows exactly two writes: creating a valid message and adding +1 to `likes`. Nobody can edit or delete messages from the browser.
- Without `.env.local`, the wall switches to a **preview mode** that keeps messages in memory only, so the page can be built and tested offline. Copy [`.env.example`](../.env.example) to set it up.

---

## 8. Is this the best architecture? An honest assessment

There's no single "best" architecture. There is the one that fits the project. Here is how this one fits.

### Why it fits GreaterWild

- **Content and code are separate.** Writers edit `content/`, and developers rarely touch it. Adding episodes and characters needs no code.
- **Fast and cheap to host.** Every page is static, so there is no database for the story and no server to keep running.
- **"Where does this go?" has one answer,** and the linter enforces it. This is the main benefit, and it grows with the project.
- **Small blast radius.** Because nothing imports upward or sideways, a change in one widget can only affect the pages that use it.
- **Backend is isolated.** All Firebase code sits behind one file. Swapping it for Supabase or anything else means rewriting `entities/message/api.ts` and nothing else.

### What it costs

- **More folders than a tiny site strictly needs.** Some slices are very small; `author`, for example, is little more than one function. For a solo project this can feel like ceremony. The payoff comes when the site grows or someone new joins.
- **Learning curve.** Contributors need to learn the layers and the two doors. This document exists for that reason.
- **It isn't "Clean Architecture" in the textbook sense** (Uncle Bob's use cases, repositories and adapters). That level of abstraction would be overkill for a static content site. Here, entities' `server.ts` files play the role of repositories, and that's enough.

### Known gaps worth fixing

These are listed roughly in order of value:

1. **No tests yet.** The pure functions are easy to test and worth it. The most useful ones are the markdown parser (`shared/lib/markdown.ts`), `filterCharacters`, message validation and the episode helpers. Adding Vitest takes about an hour.
2. **Content isn't validated.** JSON files are read with a TypeScript cast (`as Character[]`), so a typo such as a misspelled `partner` slug or a missing field is not caught at build time. A small schema check (for example with Zod) in each `server.ts` would make a bad content edit fail the build with a clear message.
3. **Unused dependencies.** `@splinetool/*`, `three`, `@react-three/*`, `@tsparticles/*`, `lucide-react` and `@base-ui/react` aren't used anywhere in `src/`. They don't end up in the site's bundle, but they slow down installs and add noise. Remove them unless they're planned.
4. **Unknown URLs return status 200.** A URL like `/stories/season-9` shows the "not found" page, but with HTTP status 200 instead of 404. This is a side effect of Cache Components streaming the page shell first. Visitors see the right page; search engines may index it as a real page. Revisit when Next.js offers a fix.
5. **Prettier isn't installed** even though the pre-commit hook runs it. Run `npm i -D prettier`.

### Verdict

For a static, content-driven story site with one interactive feature, this structure is a **good fit**. It isn't the most minimal option; a flat `components/` folder would work today. But it keeps the code organised as the site grows past what it is today. The improvements above, especially tests and content validation, are worth more now than any further restructuring.
