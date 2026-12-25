# Learn upgrade plan: free Internet Archive books, pictures in the guides, an oil-pastel filter

Planning date: 2026-12-23. Three independent parts, each shippable as its own PR.
Everything marked *verified* was checked against the live Internet Archive search API or the repo source on that date.

## Part A — Free books from the Internet Archive

### Selection rules

- **Public domain only.** Every book must be pre-1931 in publication (US rule) and ideally carry
  "Possible copyright status: NOT_IN_COPYRIGHT" on its item page — checked with `fetch_page` at build time.
- **Link out for the book, keep only our own words.** We store metadata, a one-line teaching note and
  (in Part B) a few plate images with credit. No book text is republished.
- Lending items (Borrow-only) are never embedded — link only, and prefer PD scans over lending copies.
- Every card links with `target="_blank" rel="noreferrer"`, like the existing sources list in `guide.tsx`.

### Verified seed list

Identifiers confirmed via `archive.org/advancedsearch.php` on 2026-12-23:

| Book | Author | Year | IA identifier | Supports |
|---|---|---|---|---|
| Constructive Anatomy | George B. Bridgman | 1920 | `constructiveanat00briduoft` | figure-proportions, gesture |
| The Human Figure | John H. Vanderpoel | 1907 | `human-figure-john-vanderpoel` (alt: `humanfigure00vanduoft`, 1911) | figure-proportions, gesture |
| Drawing Course (Cours de dessin) | Charles Bargue / Jean-Léon Gérôme | 1868–71 | `CharlesBargueDrawingCourse` | pencil-workflow, features, the copy-a-master drill |
| The Book of a Hundred Hands | George B. Bridgman | 1920 | `TheBookOfAHundredHands` | drawing-hands |
| Free-hand Drawing, Light and Shade and Free-hand Perspective | Anson K. Cross | 1904 | `freehanddrawingl00cros` | light-and-value, pencil-workflow |
| Light and Shade (chapters on charcoal, pencil, brush) | Anson K. Cross | 1897 | `lightandshadewi01crosgoog` | light-and-value, portrait-lighting |
| Handbook of Light and Shade | Mary P. Merrifield | 1880 | `handbookoflights00merr` | light-and-value (reserve) |

Candidates to verify at build time (item page + copyright field): *Rendering in Pencil* (Guptill, 1930 —
PD only since 2026-01-01), *The Art of Sketching* (Fraipont), *Figure Drawing* (R. G. Hatton),
*Color Harmony and Contrast* (James Ward), *Artistic Anatomy* (Warren).

### Data shape — `src/lib/book-shelf.ts`

```ts
export type ShelfBook = {
  id: string;               // stable, e.g. "bridgman-constructive-anatomy"
  title: string;
  author: string;
  year: string;             // "1920" or "1868–71"
  identifier: string;       // Internet Archive item id
  why: string;              // one teaching line, our words
  related: string[];        // guide slugs
  startPage?: number;       // deep link target: /details/<id>/page/n<startPage>
};
```

`Guide` in `src/lib/guides.ts` gains `reading?: { id: string; note: string }[]`.

### UI

1. **Learn landing — "Free books" section** between Drills and the guide topics:
   responsive card grid (no fixed widths): cover (`SafeImage`, `src=https://archive.org/services/img/<identifier>`,
   `unoptimized` already set in `next.config.ts` so hotlinks need no config), title, author · year,
   `why`, related-guide links, "Open at Internet Archive" external link.
2. **Per-guide "Read" box** in `guide.tsx`, above the Sources section, following the existing
   `<figure className="card">` / sources patterns: small cover, book title, the note from `reading`,
   deep link to `startPage` when present.

### Acceptance (Part A)

- `/learn` shows the shelf with ≥ 6 verified books; every `identifier` opens a real IA item page.
- ≥ 4 guides render a Read box; Sources and Practice sections unchanged.
- No book text on our pages; covers are the only hotlinked assets, with alt text.
- `tsc`, `eslint`, `next build` green; cards stack on mobile.

## Part B — Pictures with the learning section

Three layers, cheapest first:

### B1 — Plates from the public-domain books

- New optional field on `GuideSection`: `plates?: { src: string; caption: string; credit: string }[]`.
- Images hotlinked from IA IIIF (verify the endpoint with `fetch_page` on an `info.json` at build time):
  `https://iiif.archive.org/iiif/<identifier>$<page>/full/600,/0/default.jpg`
  — fallback: `services/img` covers only.
- **Plate choice follows the standing rules**: cast/head/master plates only (Bargue Parts I–II,
  Bridgman figure/hand plates, Vanderpoel plates) — no life-class nudes on the site.
- Every caption: book, plate/page, author, year, "public domain — scan via Internet Archive".
- 2–4 plates per guide, only where the plate *is* the lesson:
  Bargue head plates → `features`; Bridgman hands → `drawing-hands`;
  Vanderpoel figures → `figure-proportions`; Cross light studies → `light-and-value`.
- Render with `SafeImage` so a dead link shows the "image missing" tile, never a broken icon.

### B2 — Our own references as live examples

- `Guide` gains `examples?: string[]` (reference slugs) → thumbnail row linking to `/library/<slug>`.
- Chosen where our own pictures already show the lesson (head-fitted portraits for
  `head-proportions`, loop/Rembrandt lighting refs for `portrait-lighting`, wash-edition studies
  for `watercolor-workflow`, varied-age portraits for `skin-tones`, hand refs if present — verify at build).
- **Zero new pictures required**; any new illustration is capped at the standing ≤ 10 per message
  (plan reserve: ≤ 4, only for topics with no suitable picture at all).

### B3 — Learn landing visuals

- Each topic card (Face, Figure, Light & value, Pencil, Watercolor, Details) gets one image:
  a plate or a library thumbnail, fixed per topic, lazy-loaded, decorative where appropriate.
- Keep the MiniLoomis hero as-is.

### Acceptance (Part B)

- ≥ 6 guides carry plates, ≥ 8 carry example thumbnails; every image has alt + credit line.
- PD attribution present on all plate captions; our AI pictures keep their existing AI credit.
- Missing images degrade to the SafeImage tile; no layout shift (width/height set).

## Part C — Oil-pastel filter

### Current architecture (verified in source)

- `MediaMode = "none" | "charcoal" | "watercolor"` — `src/lib/taxonomy.ts` L280.
- `mediaView()` — `src/lib/media-view.ts` (15 lines) builds the `MediaView` union consumed by
  `PaintedLayer`, which paints via `drawCharcoal` / `paintWatercolor` canvas painters and falls back to
  `<img style="filter: url(#gw-${medium})">` (PaintedLayer L82).
- SVG filter defs `gw-charcoal` / `gw-watercolor` live in `src/components/filters.tsx`
  (`MediaFilterDefs`), rendered by StudyWorkspace L650 and PracticePlayer L318.
- Toolbar toggles: StudyWorkspace L816/819, PracticePlayer L391/394 (aria-pressed buttons);
  style segmented control + steps + PaintMixer at StudyWorkspace L888–926.

### C1 — The filter itself (this request)

1. Add **`gw-oilpastel`** to `filters.tsx`:
   - `feColorMatrix saturate 1.35` → gentle contrast slope (~1.25),
   - **posterize**: `feComponentTransfer` with `discrete` tables ≈ 7 levels per channel (waxy flat colour),
   - **crayon wobble**: `feTurbulence fractalNoise` baseFrequency ≈ 0.03, numOctaves 4, seed fixed,
     into `feDisplacementMap` scale ≈ 6,
   - **paper tooth**: coarser noise (baseFrequency ≈ 0.35) greyed and `feBlend mode=overlay` at ~0.45,
   - optional light **wax ridge**: `feMorphology dilate` + arithmetic composite (same trick as the
     watercolor pigment pooling, weaker opacity).
2. Extend `MediaMode` with `"oilpastel"`; `mediaView()` returns a filter-only view for it
   (no canvas painter yet — PaintedLayer renders the `url(#gw-oilpastel)` img path it already supports).
3. Third toolbar button in StudyWorkspace + PracticePlayer (lucide `Highlighter`, title
   "See it as an oil pastel", aria-pressed pattern identical to charcoal/watercolor);
   add the option to the segmented control; hint line for the view.

### C2 — Canvas painter for full parity (optional follow-up)

- `src/lib/oilpastel.ts`: `OILPASTEL_STYLES` ("smooth" | "scumbled" | "impasto"),
  `OILPASTEL_STEPS` (stage labels like charcoal's), `drawOilPastel(data, w, h, style, stage, tune)` —
  direction-sampled short strokes inside luminance regions, wax buildup, tooth holes.
- Wire through `mediaView` / `MEDIA_STEPS` / the PaintedLayer medium switch; PaintMixer gets
  stroke-length, tooth and wax tune params (existing `PaintTune`).

### C3 — Offline export (optional)

- `scripts/render-oilpastel.mjs` using sharp, patterned on `render-interpretations.mjs`, if we ever
  want saved oil-pastel editions of references.

### Performance & testing

- `feTurbulence` is the cost: numOctaves ≤ 4, one turbulence node, fixed seed; toggle must feel instant
  (CSS filter on an existing img). Test on a full-body reference and a dark dramatic portrait.
- Reduced motion: filter is static — nothing to disable. Keyboard/aria: pressed state + title text match
  the two existing buttons.
- Visual check against charcoal and watercolor on the same reference before merging.

### Acceptance (Part C)

- Oil-pastel toggle in Study Workspace and Practice Player applies `gw-oilpastel`, shows pressed state,
  and turns off cleanly back to `none`.
- `tsc`, `eslint`, `next build` green; no jank when toggling on a full-size reference.

## Phasing (one PR each)

1. **PR A** — `book-shelf.ts`, Free books section on `/learn`, Read boxes in guides (6–7 verified books).
2. **PR B1** — guide plates (IIIF endpoint verified first) + example-ref thumbnails.
3. **PR B2** — topic images on the landing page (+ ≤ 4 generated illustrations only if a gap remains).
4. **PR C1** — oil-pastel SVG filter + toolbar wiring.
5. **PR C2** (optional) — oil-pastel canvas painter with styles, steps and mixer.

## Open questions

1. Hindi labels for the new shelf/Read boxes now, or English first (i18n exists)?
2. Oil pastel: filter only (fast, this plan's C1) or straight to full painted styles (C1 + C2)?
3. First guides to dress with plates: I suggest `head-proportions`, `light-and-value`, `drawing-hands`.
4. Covers: hotlink `archive.org/services/img` (zero config, needs network) or download into
   `public/books/` for offline reliability (sandbox cannot reach archive.org — would need a local step)?
