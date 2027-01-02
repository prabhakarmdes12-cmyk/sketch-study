import Link from "next/link";
import { CircleCheck, Clock } from "lucide-react";
import { MiniLoomis } from "@/components/diagrams";
import { PageHeader } from "@/components/ui";
import { SafeImage } from "@/components/SafeImage";
import { BOOK_SHELF, bookSrc, coverSrc } from "@/lib/book-shelf";
import { DRILLS } from "@/lib/drills";
import { FoundationTrack } from "@/components/FoundationTrack";
import { trackCards } from "@/lib/foundation-track";
import { LESSON_GUIDES } from "@/lib/artist-lessons";
import { BUSINESS_GUIDES, BUSINESS_PATH } from "@/lib/business-guides";
import { DRAWING_GUIDES } from "@/lib/guides";
import { RUBRIC } from "@/lib/rubric";
import type { Store } from "@/lib/store";

const TOPIC_TINT: Record<string, string> = {
  Face: "bg-brand",
  Figure: "bg-info",
  "Light & value": "bg-fg",
  Pencil: "bg-muted",
  Watercolor: "bg-rose",
  Details: "bg-amber",
};

/** One fixed library picture per topic. Chosen so the pair across sections shows photo → study
 * (Rembrandt light photo, then its graphite edition; Kundan bride photo, then her wash edition). */
const TOPIC_IMAGE: Record<string, string> = {
  Face: "laughter-lines",
  Figure: "photo-barre-black",
  "Light & value": "rembrandt-elder",
  Pencil: "graphite-edition-rembrandt-elder",
  Watercolor: "wash-edition-kundan-bride",
  Details: "kundan-bride",
};

const TOPIC_LINE: Record<string, string> = {
  Face: "Loomis proportions, the head as it turns, and the features.",
  Figure: "Head-count canon, gesture and the line of action — plus hands.",
  "Light & value": "Shadow shapes, halftones and the classic lighting patterns.",
  Pencil: "The graphite workflow, from envelope to accents.",
  Watercolor: "Warm-to-dark washes and mixing believable skin tones.",
  Details: "Jewelry, hair and fabric — the marks that finish a drawing.",
};

export async function LearnView(store: Store) {
  const progress = await store.getDrillProgress();
  const all = await store.listRefs();
  const done = DRILLS.filter((d) => progress[d.id]).length;
  const next = DRILLS.find((d) => !progress[d.id]);
  const track = trackCards(all);
  const topics = Array.from(new Set(DRAWING_GUIDES.map((g) => g.topic)));
  return (
    <>
      <PageHeader
        eyebrow="Curriculum"
        title={
          <>
            Learn to <span className="text-brand-ink">see</span>, then draw
          </>
        }
      >
        Drills that open with the right tools, timer and self-critique, plus short guides to proportion, light, graphite and watercolor.
      </PageHeader>
      <div className="mx-auto max-w-shell space-y-12 px-4 py-10 sm:px-6">
        <section id="foundation">
          <h2 className="font-display text-3xl">30-day Portrait Foundation</h2>
          <p className="mt-1 text-sm text-muted">One drill a day, in order. Each day opens with its mode set, and you tick it off when it is done.</p>
          <div className="mt-5">
            <FoundationTrack days={track} variant="checklist" />
          </div>
        </section>

        <section id="drills">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-3xl">Drills</h2>
              <p className="mt-1 text-sm text-muted">Work through them in order: measure, construct, light, edges, then copy a master.</p>
            </div>
            <div className="w-full sm:w-56">
              <p className="text-sm font-medium">
                {done} of {DRILLS.length} tried
              </p>
              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-fg/10">
                <div className="h-full rounded-full bg-brand" style={{ width: `${(done / DRILLS.length) * 100}%` }} />
              </div>
            </div>
          </div>
          <ol className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {DRILLS.map((d, i) => {
              const p = progress[d.id];
              return (
                <li key={d.id}>
                  <Link href={`/learn/drills/${d.id}`} className={`card group flex h-full flex-col p-5 transition hover:-translate-y-0.5 ${d === next ? "ring-2 ring-brand/50" : ""}`}>
                    <span className="flex items-center justify-between text-xs text-muted">
                      <span>
                        {i + 1} · <span className="capitalize">{d.level}</span>
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" /> {d.minutes} min
                      </span>
                    </span>
                    <h3 className="mt-2 font-display text-xl leading-snug group-hover:text-brand-ink">{d.title}</h3>
                    <p className="mt-2 flex-1 text-sm text-muted">{d.summary}</p>
                    <span className="mt-4 flex items-center justify-between gap-2 text-xs">
                      <span className="chip">{RUBRIC.find((r) => r.key === d.focus)?.label}</span>
                      {p ? (
                        <span className="flex items-center gap-1 font-semibold text-success">
                          <CircleCheck className="h-4 w-4" /> {p.times}×{p.best ? ` · best ${p.best}/5` : ""}
                        </span>
                      ) : (
                        <span className="font-semibold text-brand-ink">{d === next ? "Up next →" : "Start →"}</span>
                      )}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </section>
        <Link href="/learn/head-proportions" className="card group grid items-center gap-6 overflow-hidden p-6 md:grid-cols-[1fr_320px]">
          <div>
            <p className="eyebrow">Read first</p>
            <h2 className="mt-2 font-display text-3xl group-hover:text-brand-ink">Head Proportions: The Loomis Canon</h2>
            <p className="mt-2 max-w-xl text-muted">
              Eyes on the halfway line, the face in thirds, five eyes across. Learn the measurements, then check them live with the Loomis overlay on any front-view reference.
            </p>
            <p className="mt-4 text-sm font-semibold text-brand-ink">Read the guide →</p>
          </div>
          <MiniLoomis className="mx-auto w-full max-w-[300px]" />
        </Link>
        <Link href={BUSINESS_PATH} className="card group block p-6">
          <p className="eyebrow">New · {BUSINESS_GUIDES.length} chapters and {LESSON_GUIDES.length} lessons from artists</p>
          <h2 className="mt-2 font-display text-3xl group-hover:text-brand-ink">Earn from your art</h2>
          <p className="mt-2 max-w-2xl text-muted">
            Pricing, portfolio, finding clients, commissions, agreements, packing and tax, for new artists in India. With messages to copy, a price calculator and a 90-day plan.
          </p>
          <p className="mt-4 text-sm font-semibold text-brand-ink">Open the guide →</p>
        </Link>
        <section id="books">
          <div>
            <h2 className="font-display text-3xl">Free books</h2>
            <p className="mt-1 text-sm text-muted">
              Public-domain drawing books on the Internet Archive. Open one beside a guide — every scan is free to read.
            </p>
          </div>
          <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {BOOK_SHELF.map((b) => (
              <li key={b.id}>
                <article className="card flex h-full gap-4 p-5">
                  <SafeImage
                    src={coverSrc(b)}
                    alt={`Cover of ${b.title} by ${b.author}`}
                    width={64}
                    height={96}
                    sizes="64px"
                    className="h-24 w-16 shrink-0 rounded-sm object-cover"
                  />
                  <div className="min-w-0">
                    <h3 className="font-display text-lg leading-snug">{b.title}</h3>
                    <p className="mt-0.5 text-xs text-muted">
                      {b.author} · {b.year}
                    </p>
                    <p className="mt-2 text-sm text-muted">{b.why}</p>
                    <p className="mt-2 text-xs text-muted">
                      Goes with:{" "}
                      {b.related.map((slug, i) => (
                        <span key={slug}>
                          <Link href={`/learn/${slug}`} className="font-medium text-brand-ink underline hover:text-brand">
                            {DRAWING_GUIDES.find((g) => g.slug === slug)?.title ?? slug}
                          </Link>
                          {i < b.related.length - 1 ? ", " : ""}
                        </span>
                      ))}
                    </p>
                    <a
                      href={bookSrc(b)}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-block text-xs font-semibold text-brand-ink underline"
                    >
                      Open at Internet Archive ↗
                    </a>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </section>
        {topics.map((t) => {
          const img = all.find((r) => r.slug === TOPIC_IMAGE[t]);
          return (
            <section key={t}>
              <div className="card flex items-center gap-4 overflow-hidden p-4 sm:p-5">
                {img && (
                  <SafeImage
                    src={img.src}
                    alt={`${t}: ${img.title}`}
                    width={img.width}
                    height={img.height}
                    sizes="96px"
                    loading="lazy"
                    className="h-32 w-24 shrink-0 rounded-lg object-cover object-[50%_25%]"
                  />
                )}
                <div className="min-w-0">
                  <h2 className="font-display text-2xl">{t}</h2>
                  <p className="mt-1 text-sm text-muted">{TOPIC_LINE[t]}</p>
                  {img && <p className="mt-2 text-xs text-muted">{img.credit}</p>}
                </div>
              </div>
            <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {DRAWING_GUIDES.filter((g) => g.topic === t).map((g) => (
                <Link key={g.slug} href={`/learn/${g.slug}`} className="card group relative overflow-hidden p-5 transition hover:-translate-y-0.5">
                  <span className={`absolute inset-x-0 top-0 h-1 ${TOPIC_TINT[t] ?? "bg-brand"}`} />
                  <div className="flex items-center justify-between text-xs text-muted">
                    <span className="chip">{t}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" /> {g.minutes} min
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-xl group-hover:text-brand-ink">{g.title}</h3>
                  <p className="mt-2 text-sm text-muted">{g.summary}</p>
                  <p className="mt-4 text-sm font-semibold text-brand-ink">Read guide →</p>
                </Link>
              ))}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
