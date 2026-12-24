import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Columns2,
  Droplets,
  FlipHorizontal2,
  Grid3x3,
  Layers,
  NotebookPen,
  Paintbrush,
  Pencil,
  Pipette,
  ScanFace,
  Timer,
} from "lucide-react";
import { RefCard, RefImage } from "@/components/ui";
import { BUSINESS_PATH } from "@/lib/business-guides";
import { GUIDES } from "@/lib/guides";
import { CATEGORIES, CLASS_PRESETS, SITTER_CATEGORIES, formatDuration, presetTotalSeconds } from "@/lib/taxonomy";
import { archiveSearch, archiveSize } from "@/lib/archive";
import type { Store } from "@/lib/store";

const TOOLS = [
  { icon: Layers, title: "Value posterize", text: "Reduce any reference to 2, 3 or 5 values and see the notan design underneath." },
  { icon: Droplets, title: "Squint blur", text: "Blur away the details to judge big shapes, just like squinting at the model." },
  { icon: ScanFace, title: "Head lines that turn", text: "Loomis construction lines placed on the sitter’s head and turned to match it, plus 7–8-head figure guides." },
  { icon: Grid3x3, title: "Transfer grids", text: "3×3 to 8×8 grids with diagonals for accurate grid-method drawing." },
  { icon: Pipette, title: "Eyedropper → mixes", text: "Click a cheek or a jewel to get its value, pencil grade and watercolor recipe." },
  { icon: FlipHorizontal2, title: "Mirror check", text: "Flip the reference to catch asymmetry, an old atelier trick." },
  { icon: Columns2, title: "Compare your drawing", text: "Put a photo of your drawing side by side with, or over, the reference." },
  { icon: NotebookPen, title: "Study journal", text: "Log time, medium, rating and photos. Watch the streaks and hours add up." },
];

const MASTER_ANGLES = [
  { angle: "front", label: "Facing you" },
  { angle: "three-quarter", label: "Three-quarter" },
  { angle: "profile", label: "Profile" },
  { angle: "lost-profile", label: "Turned away" },
];

export async function HomeView(store: Store) {
  const [all, counts, daily, favIds] = await Promise.all([store.listRefs(), store.getCategoryCounts(), store.getDailyChallenge(), store.getFavoriteIds()]);
  const favSet = new Set(favIds);
  const featured = all.filter((r) => r.featured).slice(0, 8);
  const total = all.length;
  // Every turnaround sheet is AI-generated, so with those hidden the backgrounds take that place.
  const subjects = counts.turnaround ? SITTER_CATEGORIES : CATEGORIES.filter((c) => c.value !== "turnaround");
  const tiles = subjects.map((c) => ({ ...c, cover: all.find((r) => r.category === c.value && r.featured) ?? all.find((r) => r.category === c.value), n: counts[c.value] ?? 0 }));

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="wash top-10 -left-20 h-80 w-80 bg-brand/40" />
        <div className="wash top-40 right-0 h-96 w-96 bg-ochre/30" />
        <div className="wash -bottom-20 left-1/3 h-72 w-72 bg-brand/25" />
        <div className="relative mx-auto grid max-w-shell items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:py-20">
          <div className="animate-in">
            <p className="eyebrow">Portrait &amp; figure study</p>
            <h1 className="mt-4 font-display text-5xl leading-[1.05] sm:text-6xl">
              Study faces <span className="text-muted">in graphite</span>, <br className="hidden sm:block" />
              paint them <span className="text-brand-ink">in wash</span>.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted">
              Curated face and figure references with the tools artists actually use: value filters, Loomis guides, watercolor mixing suggestions, timed class sessions and a journal for every study.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/library" className="btn-primary min-h-12 text-base">
                Browse {total} references <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/practice" className="btn-outline min-h-12 px-6 text-base">
                <Timer className="h-4 w-4" /> Start timed practice
              </Link>
              <Link href="/archive" className="btn-ghost min-h-12 text-base">
                Search the museum archive →
              </Link>
            </div>
            <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-fg/10 pt-6">
              <div>
                <dt className="text-xs text-muted">References</dt>
                <dd className="font-display text-3xl">{total}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Study guides</dt>
                <dd className="font-display text-3xl">{GUIDES.length}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Museum works</dt>
                <dd className="font-display text-3xl">{archiveSize().toLocaleString("en")}</dd>
              </div>
            </dl>
          </div>
          <div className="relative">
            <div className="relative overflow-hidden rounded-xl shadow-2xl ring-1 ring-fg/10">
              <Image src="/refs/px-36030736.jpg" alt="Portrait of a woman in a rust-red head wrap and white beads, lit by low warm sun" width={500} height={625} priority className="aspect-[4/3] h-auto w-full object-cover object-[50%_26%]" sizes="(max-width: 1024px) 100vw, 55vw" />
              <a href="https://www.pexels.com/photo/36030736/" target="_blank" rel="noreferrer" className="absolute start-3 top-3 rounded-full bg-stage/85 px-2.5 py-1 text-xs font-semibold text-white hover:underline">Photograph via Pexels</a>
            </div>
            <div className="card absolute -bottom-6 -left-4 hidden w-60 p-3 sm:block">
              <p className="label">Eyedropper · cheek shadow</p>
              <div className="flex items-center gap-2">
                <span className="h-9 w-9 rounded-lg" style={{ background: "#4f1d0e" }} />
                <div className="text-xs">
                  <p className="font-semibold">Deep skin, in shadow</p>
                  <p className="text-muted">Burnt Umber + Burnt Sienna · Pencil 8B</p>
                </div>
              </div>
            </div>
            <div className="card absolute -top-4 right-4 hidden px-3 py-2 text-xs font-semibold sm:block">
              <span className="text-brand-ink">●</span> 3-value notan · Loomis guide on
            </div>
          </div>
        </div>
      </section>

      {/* Daily challenge */}
      {daily.ref && (
        <section className="mx-auto max-w-shell px-4 sm:px-6">
          <div className="card grid items-center gap-6 overflow-hidden p-4 sm:p-6 md:grid-cols-[200px_1fr_auto]">
            <Link href={`/library/${daily.ref.slug}`} className="overflow-hidden rounded-xl">
              <RefImage src={daily.ref.src} alt={daily.ref.title} width={daily.ref.width} height={daily.ref.height} sizes="200px" className="h-48 w-full object-cover object-[50%_20%] md:h-40" />
            </Link>
            <div>
              <p className="eyebrow flex items-center gap-1.5">
                <CalendarDays className="h-3.5 w-3.5" /> Today&apos;s challenge
              </p>
              <h2 className="mt-1 font-display text-2xl">
                {daily.prompt.title} <span className="text-muted">· {daily.ref.title}</span>
              </h2>
              <p className="mt-1 text-muted">{daily.prompt.text}</p>
              <div className="mt-2 flex gap-2">
                <span className="chip">
                  {daily.prompt.medium === "pencil" ? <Pencil className="h-3 w-3" /> : <Paintbrush className="h-3 w-3" />} {daily.prompt.medium}
                </span>
                <span className="chip">
                  <Timer className="h-3 w-3" /> {daily.prompt.minutes} min
                </span>
              </div>
            </div>
            <Link href={`/library/${daily.ref.slug}?timer=${daily.prompt.minutes * 60}`} className="btn-primary min-h-12">
              Start challenge <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      )}

      {/* Subjects */}
      <section className="mx-auto mt-20 max-w-shell px-4 sm:px-6">
        <div className="flex items-end justify-between">
          <div>
            <p className="eyebrow">Study by subject</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl">Faces, figures, hands &amp; {counts.turnaround ? "turnarounds" : "settings"}</h2>
          </div>
          <Link href="/library" className="hidden text-sm font-semibold text-brand-ink hover:underline sm:block">
            Full library →
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {tiles.map((t) => (
            <Link key={t.value} href={`/library?category=${t.value}`} className="group relative overflow-hidden rounded-xl bg-surface-3">
              {t.cover && (
                <RefImage src={t.cover.src} alt={t.label} width={t.cover.width} height={t.cover.height} sizes="(max-width: 1024px) 50vw, 25vw" className="aspect-[4/5] h-auto w-full object-cover transition duration-300 group-hover:scale-105" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                <p className="font-display text-xl">{t.label}</p>
                <p className="text-xs text-white/80">
                  {t.n} references · {t.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Museum archive */}
      <section className="mx-auto mt-24 max-w-shell px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="max-w-2xl">
            <p className="eyebrow">Museum archive</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl">Pick a head angle, then see how the masters drew it</h2>
            <p className="mt-3 text-muted">{archiveSize().toLocaleString("en")} open access works from the National Gallery of Art, the Met and Cleveland. Every one opens in the study workspace and can be dealt into a timed session.</p>
          </div>
          <Link href="/archive" className="text-sm font-semibold text-brand-ink hover:underline">
            Open the archive →
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {MASTER_ANGLES.map(({ angle, label }) => {
            const works = archiveSearch({ angle, shot: "head-shoulders" });
            const cover = works.find((r) => r.tags.includes("painting"));
            return (
              <Link key={angle} href={`/archive?angle=${angle}&shot=head-shoulders`} className="group relative overflow-hidden rounded-xl bg-surface-3">
                {cover && <RefImage src={cover.src} alt={cover.title} width={cover.width} height={cover.height} className="aspect-[4/5] h-auto w-full object-cover transition duration-300 group-hover:scale-105" />}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <p className="font-display text-xl">{label}</p>
                  <p className="text-xs text-white/80">{works.length.toLocaleString("en")} heads</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Tools */}
      <section className="mx-auto mt-24 max-w-shell px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="eyebrow">The study workspace</p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl">Tools that train your eye, not just show a picture</h2>
          <p className="mt-3 text-muted">Every reference opens in a workspace built around how portraitists actually study: measure, simplify values, check, and compare.</p>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TOOLS.map((t) => (
            <div key={t.title} className="card p-6">
              <span className="inline-flex rounded-xl bg-brand/10 p-2.5 text-brand-ink">
                <t.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-3 font-display text-lg">{t.title}</h3>
              <p className="mt-1 text-sm text-muted">{t.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Two mediums */}
      <section className="mx-auto mt-24 grid max-w-shell gap-5 px-4 sm:px-6 md:grid-cols-2">
        <div className="card relative overflow-hidden p-7">
          <div className="wash -top-16 -right-16 h-48 w-48 bg-ochre/30" />
          <Pencil className="h-6 w-6" />
          <h3 className="mt-3 font-display text-2xl">Pencil: dark to light</h3>
          <ol className="mt-3 space-y-1.5 text-sm text-muted">
            <li>1. Envelope &amp; Loomis construction (2H)</li>
            <li>2. Shadow map as one connected shape (HB–2B)</li>
            <li>3. Halftones that turn the form (2B–4B)</li>
            <li>4. Accents and lifted highlights (6B + kneaded eraser)</li>
          </ol>
          <Link href="/learn/pencil-workflow" className="mt-4 inline-block text-sm font-semibold text-brand-ink hover:underline">
            Graphite workflow →
          </Link>
        </div>
        <div className="card relative overflow-hidden p-7">
          <div className="wash -top-16 -right-16 h-48 w-48 bg-brand/40" />
          <Paintbrush className="h-6 w-6 text-brand-ink" />
          <h3 className="mt-3 font-display text-2xl">Watercolor: light to dark</h3>
          <ol className="mt-3 space-y-1.5 text-sm text-muted">
            <li>1. Warm first wash, highlights reserved (tea)</li>
            <li>2. Cooler midtone shadows wet-on-dry (milk)</li>
            <li>3. Small darkest accents (cream to butter)</li>
            <li>4. Lift, soften, stop early</li>
          </ol>
          <Link href="/learn/watercolor-workflow" className="mt-4 inline-block text-sm font-semibold text-brand-ink hover:underline">
            Watercolor workflow →
          </Link>
        </div>
      </section>

      {/* Featured */}
      <section className="mx-auto mt-24 max-w-shell px-4 sm:px-6">
        <div className="flex items-end justify-between">
          <div>
            <p className="eyebrow">Featured references</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl">Start with these</h2>
          </div>
          <Link href="/library" className="text-sm font-semibold text-brand-ink hover:underline">
            See all →
          </Link>
        </div>
        <div className="mt-6 columns-2 gap-5 md:columns-3 lg:columns-4">
          {featured.map((r) => (
            <RefCard key={r.id} r={r} favorite={favSet.has(r.id)} />
          ))}
        </div>
      </section>

      {/* Practice presets */}
      <section className="mt-20 on-stage border-y border-white/10 bg-stage-2 py-16 text-white">
        <div className="mx-auto max-w-shell px-4 sm:px-6">
          <p className="eyebrow">Timed practice</p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl">A live studio session, on demand</h2>
          <p className="mt-2 max-w-2xl text-muted">
            Class mode steps from 30-second gestures to long studies, with beeps, a fade-out warning and a review of every pose at the end.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {CLASS_PRESETS.map((p) => (
              <Link key={p.id} href={`/practice?preset=${p.id}`} className="group rounded-xl border border-white/15 bg-white/5 p-5 transition hover:border-white/40 hover:bg-white/10">
                <p className="font-display text-lg">{p.label}</p>
                <p className="mt-1 text-xs text-muted">{p.description}</p>
                <p className="mt-3 text-sm font-semibold text-amber">{formatDuration(presetTotalSeconds(p))} →</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Guides */}
      <section className="mx-auto mt-20 max-w-shell px-4 sm:px-6">
        <div className="flex items-end justify-between">
          <div>
            <p className="eyebrow">Learn</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl">Study guides</h2>
          </div>
          <Link href="/learn" className="text-sm font-semibold text-brand-ink hover:underline">
            All {GUIDES.length} guides →
          </Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {GUIDES.filter((g) => ["head-proportions", "portrait-lighting", "skin-tones", "figure-proportions"].includes(g.slug)).map((g) => (
            <Link key={g.slug} href={`/learn/${g.slug}`} className="card group p-6 transition hover:-translate-y-0.5">
              <span className="chip">{g.topic}</span>
              <h3 className="mt-3 font-display text-lg group-hover:text-brand-ink">{g.title}</h3>
              <p className="mt-1 text-sm text-muted">{g.summary}</p>
            </Link>
          ))}
        </div>
        <Link href={BUSINESS_PATH} className="card group mt-4 flex flex-wrap items-center justify-between gap-3 p-6 transition hover:-translate-y-0.5">
          <span>
            <span className="block font-display text-xl group-hover:text-brand-ink">Earn from your art</span>
            <span className="mt-1 block text-sm text-muted">For new artists: price, clients, agreements and a 90-day plan, with lessons from artists who did it.</span>
          </span>
          <span className="text-sm font-semibold text-brand-ink">Open the guide →</span>
        </Link>
      </section>
    </>
  );
}
