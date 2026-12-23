/* eslint-disable @next/next/no-img-element */
import { SafeThumb } from "@/components/SafeImage";
import Link from "next/link";
import { Clock, Flame, GraduationCap, Layers, NotebookPen, Star, Target, Timer, TrendingDown, TrendingUp } from "lucide-react";
import { DeleteButton } from "@/components/client-bits";
import { JournalBackup } from "@/components/JournalBackup";
import { EmptyState, PageHeader, RefCard } from "@/components/ui";
import { EvolutionStrip } from "@/components/studio/EvolutionStrip";
import { JournalFilters } from "@/components/studio/JournalFilters";
import { RubricBars } from "@/components/studio/Rubric";
import type { JournalFilter } from "@/lib/data";
import { hasImageFile } from "@/lib/ref-files";
import { DRILLS, getDrill } from "@/lib/drills";
import { buildInsights } from "@/lib/insights";
import { RUBRIC } from "@/lib/rubric";
import { ANGLES, STUDY_MEDIUMS, STUDY_TYPES, formatDuration, labelFor } from "@/lib/taxonomy";
import type { Store } from "@/lib/store";
import type { ViewInput } from "./types";

const fmtDate = (d: Date) => new Intl.DateTimeFormat("en", { month: "short", day: "numeric" }).format(d);

export async function JournalView(store: Store, { query: sp }: ViewInput) {
  const facets = await store.getJournalFacets();
  const pick = (key: string, choices: { value: string | null }[]) => (choices.some((c) => c.value === sp[key]) ? (sp[key] as string) : undefined);
  const filter: JournalFilter = { ref: pick("ref", facets.refs), drill: pick("drill", facets.drills), angle: pick("angle", facets.angles) };
  const filtered = Boolean(filter.ref || filter.drill || filter.angle);
  // With no filter, show the subject drawn most often: the clearest before-and-after.
  const mostDrawn = facets.refs[0]?.n >= 2 ? facets.refs[0].value : undefined;
  const stripFilter = filtered ? filter : mostDrawn ? { ref: mostDrawn } : null;
  const [j, evolution, profile, trends, library] = await Promise.all([store.getJournal(filter), stripFilter ? store.getEvolution(stripFilter) : [], store.getPracticeProfile(), store.getRubricTrends(), store.listRefs()]);
  const insights = buildInsights(profile, trends, library.filter(hasImageFile));
  const rated = trends.filter((t) => t.count > 0);
  const stripRef = stripFilter?.ref && evolution[0]?.refSrc ? { src: evolution[0].refSrc, title: evolution[0].refTitle ?? "Reference", slug: stripFilter.ref } : undefined;
  const stripLabel = [stripRef?.title, stripFilter?.angle && labelFor(ANGLES, stripFilter.angle), stripFilter?.drill && getDrill(stripFilter.drill)?.title].filter(Boolean).join(" · ");
  const max = Math.max(1, ...j.last28.map((d) => d.sec));
  const mediumMax = Math.max(1, ...j.byMedium.map((m) => m.n));

  const stats = [
    { label: "Total study time", value: formatDuration(j.stats.totalSec), icon: Clock },
    { label: "Studies logged", value: String(j.stats.studyCount), icon: NotebookPen },
    { label: "Timed sessions", value: `${j.stats.sessionCount} · ${j.stats.poses} poses`, icon: Timer },
    { label: "Day streak", value: `${j.stats.streak} day${j.stats.streak === 1 ? "" : "s"}`, icon: Flame },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Study journal"
        title={
          <>
            Your <span className="text-brand-ink">sketchbook</span> of progress
          </>
        }
        actions={
          <>
            <Link href="/practice" className="btn-primary">
              <Timer className="h-4 w-4" /> Timed practice
            </Link>
            <Link href="/library" className="btn-outline">
              Find a reference
            </Link>
          </>
        }
      >
        Every study you log and every timed session you finish lands here. Review your drawings side by side with the references and watch the hours add up.
      </PageHeader>

      <div className="mx-auto max-w-shell space-y-12 px-4 py-10 sm:px-6">
        {store.savedInBrowser && (
          <div className="rounded-xl border border-info/25 bg-info/5 p-4 text-sm text-muted">
            <p>
              <b className="text-fg">Saved in this browser.</b> Your studies, photos, favorites, classes and uploads stay on this device. They don’t appear in other browsers, and clearing this site’s data deletes them. Download a backup now and then, or to move your journal to another device.
            </p>
            <JournalBackup />
          </div>
        )}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="card p-6">
              <s.icon className="h-5 w-5 text-brand-ink" />
              <p className="mt-3 font-display text-3xl">{s.value}</p>
              <p className="text-sm text-muted">{s.label}</p>
            </div>
          ))}
        </section>

        <section className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="card p-6">
            <h2 className="font-display text-xl">Last 28 days</h2>
            <div className="mt-4 grid grid-cols-14 gap-1.5" style={{ gridTemplateColumns: "repeat(14, minmax(0, 1fr))" }}>
              {j.last28.map((d) => (
                <div
                  key={d.day}
                  title={`${d.day}: ${d.sec ? formatDuration(d.sec) : "no practice"}`}
                  className="aspect-square rounded-md ring-1 ring-fg/5"
                  style={{ background: d.sec ? `color-mix(in srgb, var(--brand) ${Math.round(30 + 70 * (d.sec / max))}%, var(--surface-2))` : "var(--surface-2)" }}
                />
              ))}
            </div>
            <p className="mt-3 text-xs text-muted">
              {j.stats.activeDays} active day{j.stats.activeDays === 1 ? "" : "s"} in total. Short daily sessions beat long weekly ones.
            </p>
          </div>
          <div className="card p-6">
            <h2 className="flex items-center gap-2 font-display text-xl">
              <Layers className="h-4 w-4 text-brand-ink" /> By medium
            </h2>
            {j.byMedium.length === 0 ? (
              <p className="mt-3 text-sm text-muted">Log a study to see your pencil vs watercolor balance.</p>
            ) : (
              <ul className="mt-4 space-y-3">
                {j.byMedium.map((m) => (
                  <li key={m.medium}>
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">{labelFor(STUDY_MEDIUMS, m.medium)}</span>
                      <span className="text-muted">
                        {m.n} · {formatDuration(m.sec)}
                      </span>
                    </div>
                    <div className="mt-1 h-2 overflow-hidden rounded-full bg-fg/5">
                      <div className="h-full rounded-full bg-brand" style={{ width: `${(m.n / mediumMax) * 100}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        <section className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div>
            <h2 className="flex items-center gap-2 font-display text-2xl">
              <Target className="h-5 w-5 text-brand-ink" /> What to work on
            </h2>
            {insights.length === 0 ? (
              <div className="card mt-4 p-5 text-sm text-muted">
                {j.stats.studyCount < 3 ? (
                  <>
                    Log at least three studies and this section will point out your gaps. Until then,{" "}
                    <Link href="/learn#drills" className="text-brand-ink underline">
                      start with the first drill
                    </Link>
                    .
                  </>
                ) : (
                  <>
                    Your practice is well balanced so far.{" "}
                    <Link href="/practice?focus=weak" className="text-brand-ink underline">
                      Run a Focus weaknesses session
                    </Link>{" "}
                    to keep it that way.
                  </>
                )}
              </div>
            ) : (
              <ul className="mt-4 grid gap-4 sm:grid-cols-2" data-testid="insights">
                {insights.map((i) => (
                  <li key={i.id} className="card flex flex-col p-5">
                    <h3 className="font-display text-lg">{i.title}</h3>
                    <p className="mt-1 flex-1 text-sm text-muted">{i.detail}</p>
                    <Link href={i.href} className="btn-outline mt-4 self-start">
                      {i.action}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="card h-fit p-5">
            <h2 className="font-display text-xl">Self-critique</h2>
            {rated.length === 0 ? (
              <p className="mt-3 text-sm text-muted">Rate proportions, values, edges or likeness when you log a study to see which one lags.</p>
            ) : (
              <ul className="mt-4 space-y-3">
                {rated.map((t) => (
                  <li key={t.key}>
                    <div className="flex justify-between gap-2 text-sm">
                      <span className="font-medium">{RUBRIC.find((r) => r.key === t.key)?.label}</span>
                      <span className="flex items-center gap-1.5 text-muted">
                        {t.average.toFixed(1)}
                        {t.change !== null && Math.abs(t.change) >= 0.1 && (
                          <span className={`flex items-center gap-0.5 text-xs font-semibold ${t.change > 0 ? "text-success" : "text-error"}`} title="Last 5 ratings compared with earlier ones">
                            {t.change > 0 ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
                            {t.change > 0 ? "+" : "−"}
                            {Math.abs(t.change).toFixed(1)}
                          </span>
                        )}
                      </span>
                    </div>
                    <div className="mt-1 h-2 overflow-hidden rounded-full bg-fg/5">
                      <div className="h-full rounded-full bg-amber" style={{ width: `${(t.average / 5) * 100}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        <section>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="font-display text-2xl">Logged studies</h2>
            {j.stats.studyCount > 0 && (
              <JournalFilters
                groups={[
                  { name: "ref", label: "Filter by reference", all: "All references", value: filter.ref ?? "", choices: facets.refs },
                  { name: "angle", label: "Filter by angle", all: "All angles", value: filter.angle ?? "", choices: facets.angles.map((a) => ({ ...a, label: labelFor(ANGLES, a.value) })) },
                  {
                    name: "drill",
                    label: "Filter by drill",
                    all: "All drills",
                    value: filter.drill ?? "",
                    choices: facets.drills.flatMap((d) => {
                      const drill = DRILLS.find((x) => x.id === d.value);
                      return drill ? [{ value: drill.id, label: drill.title, n: d.n }] : [];
                    }),
                  },
                ]}
              />
            )}
          </div>
          {filtered && (
            <p className="mt-2 text-sm text-muted">
              {j.studies.length} {j.studies.length === 1 ? "study" : "studies"} for {stripLabel}.{" "}
              <Link href="/journal" scroll={false} className="text-brand-ink underline">
                Clear filters
              </Link>
            </p>
          )}
          {evolution.length > 1 && (
            <div className="card mt-5 p-5">
              <h3 className="font-display text-xl">Evolution: {stripLabel}</h3>
              <EvolutionStrip studies={evolution} reference={stripRef} imageSrc={store.imageSrc} />
            </div>
          )}
          {j.studies.length === 0 ? (
            <div className="mt-5">
              {filtered ? (
                <EmptyState title="No studies match">Clear a filter to see more.</EmptyState>
              ) : (
                <EmptyState title="No studies yet">
                  Open any reference, run the timer in <b>Timer &amp; log</b>, and save your study with a photo of your drawing.
                </EmptyState>
              )}
            </div>
          ) : (
            <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {j.studies.map((s) => (
                <div key={s.id} className="card overflow-hidden">
                  <div className="grid grid-cols-2 gap-px bg-fg/10">
                    {s.imageId ? (
                      <img src={store.imageSrc(s.imageId)} alt="Your study" className="aspect-[4/5] w-full bg-surface-2 object-cover" loading="lazy" />
                    ) : (
                      <div className="flex aspect-[4/5] items-center justify-center bg-surface-2 p-3 text-center text-xs text-muted">No photo attached</div>
                    )}
                    {s.refSrc ? (
                      <SafeThumb src={s.refSrc} alt={s.refTitle ?? "Reference"} className="aspect-[4/5] w-full bg-surface-2 object-cover" />
                    ) : (
                      <div className="flex aspect-[4/5] items-center justify-center bg-surface-2 text-xs text-muted">Reference removed</div>
                    )}
                  </div>
                  <div className="p-4 text-sm">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-semibold">
                          {labelFor(STUDY_MEDIUMS, s.medium)} · {labelFor(STUDY_TYPES, s.studyType)}
                        </p>
                        {s.refSlug && (
                          <Link href={`/library/${s.refSlug}`} className="text-xs text-brand-ink hover:underline">
                            {s.refTitle}
                          </Link>
                        )}
                      </div>
                      {s.rating === null ? (
                        <span className="shrink-0 text-xs text-muted">Not rated</span>
                      ) : (
                        <span className="flex shrink-0" role="img" aria-label={`${s.rating} of 5`}>
                          {Array.from({ length: 5 }, (_, i) => (
                            <Star key={i} className={`h-3.5 w-3.5 ${i < (s.rating ?? 0) ? "fill-amber text-amber" : "text-fg/20"}`} />
                          ))}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-muted">
                      {formatDuration(s.durationSec)} · {fmtDate(s.createdAt)}
                    </p>
                    {getDrill(s.drillId) && (
                      <Link href={`/learn/drills/${s.drillId}`} className="chip mt-2 hover:text-brand-ink">
                        <GraduationCap className="h-3.5 w-3.5" /> {getDrill(s.drillId)?.title}
                      </Link>
                    )}
                    {s.rubric && <RubricBars rubric={s.rubric} className="mt-3" />}
                    {s.notes && <p className="mt-2 text-sm text-muted">{s.notes}</p>}
                    <div className="mt-2 flex justify-end">
                      <DeleteButton url={`/api/studies?id=${s.id}`} title="Delete this study?" label="Delete study" confirmText="Its photo, notes and ratings will be removed from your journal. This can’t be undone." />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section>
          <h2 className="font-display text-2xl">Timed sessions</h2>
          {j.sessions.length === 0 ? (
            <p className="mt-3 text-sm text-muted">
              No sessions yet. <Link href="/practice" className="text-brand-ink underline">Start a warm-up</Link>.
            </p>
          ) : (
            <div className="card mt-4 overflow-x-auto">
              <table className="w-full text-start text-sm">
                <thead className="border-b border-fg/10 text-xs text-muted uppercase">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Date</th>
                    <th className="px-4 py-3 font-semibold">Session</th>
                    <th className="px-4 py-3 font-semibold">Poses</th>
                    <th className="px-4 py-3 font-semibold">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {j.sessions.map((s) => (
                    <tr key={s.id} className="border-b border-fg/5 last:border-0">
                      <td className="px-4 py-3 text-muted">{fmtDate(s.createdAt)}</td>
                      <td className="px-4 py-3">
                        <span className="chip me-2">{s.mode === "class" ? "Class" : "Fixed"}</span>
                        {s.label}
                      </td>
                      <td className="px-4 py-3">{s.poses}</td>
                      <td className="px-4 py-3">{formatDuration(s.totalSec)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section>
          <h2 className="font-display text-2xl">Favorites</h2>
          {j.favorites.length === 0 ? (
            <p className="mt-3 text-sm text-muted">Tap “Favorite” on any reference to collect it here, then practice only your favorites.</p>
          ) : (
            <div className="mt-5 columns-2 gap-5 md:columns-4">
              {j.favorites.map((r) => (
                <RefCard key={r.id} r={r} favorite />
              ))}
            </div>
          )}
        </section>

        <section>
          <div className="flex items-end justify-between">
            <h2 className="font-display text-2xl">Your uploaded references</h2>
            <Link href="/upload" className="text-sm text-brand-ink hover:underline">
              + Add reference
            </Link>
          </div>
          {j.uploads.length === 0 ? (
            <p className="mt-3 text-sm text-muted">Upload your own photos or AI-generated study references to use them with every tool.</p>
          ) : (
            <div className="mt-5 columns-2 gap-5 md:columns-4">
              {j.uploads.map((r) => (
                <div key={r.id} className="break-inside-avoid">
                  <RefCard r={r} />
                  <div className="-mt-4 mb-6 flex justify-end">
                    <DeleteButton url={`/api/refs?id=${r.id}`} title="Delete this reference?" label="Delete reference" confirmText="The image leaves the library. Studies you made from it stay in your journal. This can’t be undone." />
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </>
  );
}
