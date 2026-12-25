# Graphite & Wash — Technology & Philosophy

*What the site is built with, how it is built, and the ideas that decide every design choice.
Written against the Chiti Unified Design System v3. Planning date: 2026-12-23.*

This is the house document for two questions we get asked about every change:
**how do we build things** (technology) and **why does it look and behave like this** (philosophy).
Anything not settled here should be settled in favour of the rules below.

---

## Part 1 — What the site is

**Graphite & Wash is a working artist's reference table, not a feed.**
Three legs hold it up:

1. **References to draw** — a catalogue of 1,221 staged photographs (`public/refs/`),
   43 ready-made collection chips, plus a public-domain museum archive (masters) and
   a deep archive search.
2. **Things to learn** — 12 technique guides with diagrams, 12 business guides,
   6 artist lessons, and 7 free public-domain drawing books from the Internet Archive.
3. **Ways to practise** — the timed study workspace, the practice player, the Loomis
   planar-head tool (1,041 head fits), and a journal with rubrics, streaks and insights.

Every screen answers one question for the artist: *what would I draw here, and what
should I watch for?* That is why every reference carries `StudyNotes` —
`{ focus, landmarks[], pencil[], watercolor[] }` — instead of a bare caption.

---

## Part 2 — Technology

### 2.1 Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js 16 (App Router), React 19, TypeScript | Server components for content pages, client islands only where tools need state |
| Styling | Tailwind CSS 4 (`@import "tailwindcss"` + `@theme` tokens) | Design tokens live in `globals.css` and flow into utilities — one source for colour |
| Data | PostgreSQL + Drizzle ORM; migrations via `drizzle-kit` | Typed rows (`RefRow`, `StudyNotes`, `StudyRubric`) shared between lib and db |
| Images | `sharp` at build time; `next.config.ts` runs `images: { unoptimized: true }` | We prepare files once (≤1600 px, quality 85) and serve them directly — no runtime optimizer |
| Icons | lucide-react | Consistent, tree-shaken |
| Quality gate | `tsc --noEmit` → `eslint .` → `next build` | Every batch ships only when all three pass |

Scripts: `npm run images` (prepare references; also runs as `prebuild`),
`npm run typecheck`, `npm run lint`, `npm run build`.

### 2.2 Routes (12 pages)

| Route | What it holds |
|---|---|
| `/` | Landing: hero pairs (reference + finished study), topic entries, daily picks |
| `/library` | The catalogue: filters, 43 collection chips, grid of references |
| `/practice` | Timed practice player (client-rendered) |
| `/learn` | Guides, books, lessons, Read-aloud boxes |
| `/masters` | Museum archive grid + shortcuts |
| `/archive` | Deep archive search (region/kind/angle/lighting facets) |
| `/journal` | Streaks, rubric trends, exposure insights |
| `/sources` | Credits: every picture's source, licence and AI disclosure |
| `/camera` | On-device capture for drawing sessions |
| `/upload` | Add photographs to the private studio |
| `/candidates` | Review/accept imported candidates |
| `/hi` | Hindi home (only translated pages exist under `/hi`) |

### 2.3 The catalogue pipeline (how a reference is born)

```
seed maker (src/lib/*-seeds.ts)
  → SeedRef { slug, title, description, category, shot, angle, lighting,
              gender, ageGroup, difficulty, mediums, tags,
              credit, creditUrl?, notes: StudyNotes }
  → seedRows()  (seed-data.ts merges every maker + inline SEED_REFS)
  → ensureReady() upserts into Postgres on boot — idempotent, safe to re-run
  → public/refs/<file>.jpg  +  ref-dims.json (width/height)  +  palettes.json (colours)
```

Rules the pipeline holds:

- **Taxonomy is the single source of truth** (`src/lib/taxonomy.ts`).
  Every filter, chip, dropdown, SEO facet and `labelFor()` reads the same `Option`
  lists (`CATEGORIES`, `SHOTS`, `ANGLES`, `LIGHTINGS`, `AGE_GROUPS`, `DIFFICULTIES`,
  `MEDIUMS`, `GENDERS`). Add a value once; it appears everywhere.
- **`defaultNotes(lighting, category)`** builds the study notes so no reference ships
  without a focus line and landmark list; special sets override with their own.
- **Collections are named tag queries** (`src/lib/collections.ts`): `["My picks", "my-pick"]`.
  A new set is not "done" until it has its chip — that is how the catalogue stays
  *unique* (nothing duplicates another set's tag) and *complete* (every set is findable).
- **Deduping by intent**: `sameFraming()` and slug conventions (`pp-`/`my-` prefixes etc.)
  keep sets from colliding; `head-fits.json` (1,041 entries) drives the planar-head tool
  without hitting the database.

### 2.4 Images

- **`SafeImage` / `SafeThumb`** (`src/components/SafeImage.tsx`):
  `width`, `height` and `sizes` are required props — no layout shift, ever.
  A missing file becomes a *labelled tile at the same aspect ratio*
  ("Image file missing"), never a broken-image icon.
  Failures are caught twice: `onError` **and** a mount-check
  (an image can fail before React attaches handlers).
- **Preparation**: `scripts/ref-store.ts` (`prepareStudyImage`) resizes to a
  1600 px cap at quality 85 and records dimensions into `ref-dims.json`;
  `scripts/add-refs.ts` is the CLI for adding folders of new photographs.
- **Hotlinks are exceptions, not the rule**: book covers are fetched from the
  Internet Archive `services/img` endpoints at runtime (a documented, PD-only exception);
  everything else is local.

### 2.5 Media styles (pencil → paint)

`mediaView()` maps a `MediaMode` to `{ medium, style, stage, tune }` and
`PaintedLayer` applies an SVG filter to the reference photo:

| Filter | Recipe |
|---|---|
| `gw-charcoal` | grain + paper tooth over a desaturated value study |
| `gw-watercolour` | bleed, edge darkening, paper texture |
| `gw-oilpastel` | saturate → contrast → **7-step posterize** → turbulence wobble (fractalNoise 0.03, 4 octaves, displacement 6) → paper tooth (overlay) → edge ridge (dilate, `#3a2f28` @0.3) |

Oil pastel currently ships as one honest stage — a single wax-pastel filter —
with the true canvas painter (stages, styles, tune) as the planned next step.
Every mode is reachable from both the study workspace and the practice player,
and under `prefers-reduced-motion` nothing animates.

### 2.6 Practice & reflection

- Study workspace: timer (Space), fullscreen (F), grid cycle (G), zoom,
  rubric scoring, notes; toolbar controls are **verb-labelled** and `aria-label`ed.
- Practice player: client-side only (`/practice`), shares the same media pipeline.
- Journal: `journal-math.ts` (streaks, day summaries) + `insights.ts`
  (exposure profile, rubric trends) — computed from rows, never from a third party.

### 2.7 Learning content and its legal frame

- **Books** (`src/lib/book-shelf.ts`): 7 Internet Archive items, every one
  pre-1931 and `NOT_IN_COPYRIGHT` (checked against the live IA API at build planning).
  We store **metadata + our own teaching note + credited plate images only** —
  never book text. Lending (Borrow-only) items are *link-out only*.
  Plates live locally in `public/plates/` with book/plate/author/year captions
  plus source credit and "public domain".
- **Guides** (`src/lib/guides.ts`): 12 technique guides, composed of
  `DRAWING_GUIDES` + `BUSINESS_GUIDES` (12) + `LESSON_GUIDES` (6) → `GUIDES` (30).
  Each guide carries `examples` (real library slugs) so a lesson always lands on a
  drawable reference, and can carry `plates` (PD images) rendered before the Read box.
- **Museum archive**: embeds only public-domain works; every card links out with
  `target="_blank" rel="noreferrer"`.

### 2.8 Two languages, honestly scoped

- English at plain addresses; Hindi at the same paths under `/hi`.
- **Only pages whose words are actually translated exist in Hindi** (`src/lib/hi/index.ts`).
  A translated guide is *words only*: links, tools, diagrams and order always come
  from the English guide (`SectionWords`).
- Adding a language = add a `Lang` union member + a words file. Nothing else changes.

### 2.9 SEO & sharing

- `SITE_NAME`, `SITE_URL`, `SITE_DESCRIPTION` in `src/lib/seo.ts`.
- `pageMeta()` builds titles/descriptions per page; `clip()` cuts at word boundaries
  so descriptions fit search results (155/165 chars).
- Open Graph share card, web manifest, and JSON-LD structured data.
- `SITE_URL` flips to the custom domain the day it exists.

### 2.10 Privacy & storage

- **Private studio** (Instagram/Pinterest imports, personal uploads) lives in
  **browser storage** only — never a server. Clearing browser data deletes it,
  and we say so in the UI.
- Favourites, presets, practice sessions and journal rows live in the database
  for the signed-in artist; the feedback preference is one `localStorage` key
  (`gw-feedback`).

### 2.11 Delivery process

- **One PR per work batch.** Every batch: implement → `tsc` → `eslint` → `next build`
  → run the server and check the page → commit → push → PR → poll checks → merge.
- Batches are small and named (C1 = oil-pastel filter, B1 = guide plates, …)
  so review stays possible.

---

## Part 3 — Philosophy

### 3.1 The product idea

A reference site should behave like a **studio table**: everything on it is
drawable, labelled, and within reach. We refuse the feed pattern — no infinite
scroll of unlabeled images, no engagement mechanics. The catalogue is the product;
discovery is filters, chips and search, not algorithms.

### 3.2 Every reference teaches

A photograph alone is a wallpaper. A photograph with `StudyNotes` — what to
watch (focus), what to measure (landmarks), and how each medium should treat it —
is a lesson. This is the difference the site is built around, and it is why seed
metadata is written by hand rather than generated.

### 3.3 Honesty rules (non-negotiable)

1. **AI pictures are labelled AI.** Prompts never name a real painting; scenes
   follow a *style*, never copy a specific work. Finished studies are AI-made too
   and credited as such (`isAiCredit()` drives the badges).
2. **People in AI images are invented** — never presented as real sitters.
   Wardrobe, feathers, tattoos and tools are checked against real photographs
   before a set is promised.
3. **Clothed deliverables.** Nude artworks may serve as *composition* reference,
   but every delivered study has dressed sitters.
4. **Faithfulness when re-rendering.** Figure, pose, wardrobe and environment must
   survive any medium change — prompts are written as "keep the figure, pose,
   wardrobe and environment exactly as they are".
5. **Public domain or link-out.** Books and museum works are PD (pre-1931) or
   linked, never republished; `/sources` shows every credit.
6. **Private means private.** Personal imports stay in the browser, and the UI
   says plainly that clearing browser data deletes them.

### 3.4 What "unique and complete" means

The catalogue is **unique** when no set duplicates another set's tag or subject,
and **complete** when:

- every set has a **collection chip**;
- every reference has **notes + dims + palette + credit**;
- every guide has **examples + plates + a Read box**;
- every language claims **only what it actually translated**;
- every picture's licence is stated where the picture is shown.

Any new batch is checked against this list before it merges.

### 3.5 Craft constraints

- Staged, realistic photographs ("realistic staged photograph for an art reference");
  portrait orientation for studies.
- **Figure, wardrobe and environment are equally prominent** — a study that loses
  the dress or the room has failed, whatever the medium.
- Age, body and face diversity are deliberate set-level decisions, not accidents.
- Recurring models (Vesna, Juno, Elodie, Tarini, …) keep a collection reading as
  one body of work.

---

## Part 4 — Chiti design system guidelines (the check)

### 4.1 Where the guidelines live

There is no separate Chiti document file in this repository — the guidelines are
carried by the design system's own code, in three anchors:

1. **`src/app/globals.css`** — the system statement:

   > *Layout, type and motion follow the Chiti Unified Design System v3. The colours
   > are our own: paper, umber, terracotta and ochre in both themes, with no blue or
   > purple in the interface. Each pair is light-dark(light, dark). The class list
   > repeats the tokens so a panel can pin its own scheme: .on-stage is always dark
   > (viewer, timers), .on-sheet always light (diagrams).*
2. **`src/lib/feedback.ts`** — *"Sound, vibration and the 'saved' burst from
   Chiti UDS v3. One switch in the header turns all of it off."*
3. **`src/lib/reader.ts`** — the read-aloud commands are named as in
   **Chiti Voice's web SDK** (`speak`, `pause`, `resume`, `stop`), so the engine can
   be swapped without renaming anything in the UI.

### 4.2 The rules

1. **Logical CSS only** — no physical left/right properties; layout must survive
   translation, zoom and writing direction. No fixed page widths.
2. **Motion is punctuation, not decoration** — entrances 300–400 ms with
   `cubic-bezier(0.16, 1, 0.3, 1)`, exits 150–200 ms, stagger ~40 ms per sibling;
   **0 ms under `prefers-reduced-motion`**.
3. **Our palette, our hues** — paper/umber/terracotta/ochre via `light-dark()`
   pairs; **no blue or purple in the interface**; panels pin their scheme
   (`.on-stage` dark, `.on-sheet` light).
4. **Verb-labelled buttons** — controls say what they do ("Start timer", not "▶");
   icons assist, words decide. Every icon-only control carries an `aria-label`.
5. **One feedback switch** — sound, vibration and the save-burst are all governed
   by a single header toggle stored in `localStorage`.
6. **Chiti Voice vocabulary** for anything that reads text aloud.

### 4.3 Compliance audit (verified in code, 2026-12-23)

| Rule | Implementation | Status |
|---|---|---|
| Motion tokens | `--ease-enter: cubic-bezier(0.16,1,0.3,1)`, `--ease-exit: cubic-bezier(0.7,0,0.84,0)`; default transition = enter curve | ✅ |
| Entrance timing | `gw-enter` 300–350 ms with 40 ms sibling stagger (`.animate-in:nth-child`) | ✅ |
| Exit timing | exits use `--ease-exit` at 150–200 ms | ✅ |
| Reduced motion | `@media (prefers-reduced-motion: reduce)` zeroes animation/transition durations and delays, disables smooth scroll | ✅ |
| Colour pairs | all tokens `light-dark(light, dark)`; `color-scheme` per theme; `.on-stage` / `.on-sheet` pinned | ✅ |
| No blue/purple | palette is paper, umber, terracotta, ochre + semantic success/info/error/amber/rose — no blue/purple hues in the interface tokens | ✅ |
| Logical CSS | layout uses logical properties; bounded control widths only (e.g. zoom slider) — no fixed page widths | ✅ |
| Verb buttons | "Start timer", "Pause timer", "Open fullscreen studio", "Zoom in/out" — all `aria-label`ed | ✅ |
| One switch | `gw-feedback` toggles tone + vibration + burst together | ✅ |
| Chiti Voice | reader commands `speak/pause/resume/stop`; device voices, `en-IN`/`hi-IN` locales | ✅ |
| Decorative a11y | `aria-hidden` on decorative SVG/marks; semantic landmarks | ✅ |

### 4.4 Colour tokens (the whole palette)

```
--canvas, --surface, --surface-2, --surface-3, --raised   (paper ladder)
--fg, --muted                                              (text)
--brand, --brand-strong, --brand-ink, --ochre              (terracotta / ochre)
--success, --info, --error, --amber, --rose                (semantic)
```

Each is a `light-dark(light, dark)` pair; `@theme inline` re-exports them as
Tailwind colour utilities (`bg-surface`, `text-muted`, …) so components never
hard-code a colour.

---

## Part 5 — Shipped so far (the record)

| Batch | PR | What |
|---|---|---|
| — | #11–#14 | Reference rounds, head-fits, books shelf (Read boxes, IA books) |
| B1 | #15 (open) | PD plates in guides (Bargue/Vanderpoel/cast heads), `plates`/`seeIt` i18n |
| C1 | #16 ✅ | Oil-pastel filter (`gw-oilpastel`) in study viewer + practice player |

**Counts at this writing:** 1,221 reference photographs · 43 collection chips ·
14 archive shortcuts · 12 technique guides (30 with business + lessons) ·
7 public-domain books · 1,041 head fits · 50 painting-age scenes · 23 masterwork
interpretations · 2 languages · 12 routes.

**In flight:** landing topic images (catalogue completeness), the rename to
*"Graphite & Wash by Prabhakar's Perspective"* with the owner's photography set
as credited references, and the oil-pastel painter's later stages.
