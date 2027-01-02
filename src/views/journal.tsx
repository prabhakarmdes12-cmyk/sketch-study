/* eslint-disable @next/next/no-img-element */
import { studioWord, type StudioWordKey } from "@/lib/studio-words";
import { StudyCardButton } from "@/components/StudyCardButton";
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
import { optionText, rubricLabel } from "@/lib/taxonomy-hi";
import { ANGLES, STUDY_MEDIUMS, STUDY_TYPES, formatDuration, labelFor } from "@/lib/taxonomy";
import type { Store } from "@/lib/store";
import type { ViewInput } from "./types";

const fmtDate = (d: Date, lang: "en" | "hi" = "en") => new Intl.DateTimeFormat(lang === "hi" ? "hi-IN" : "en", { month: "short", day: "numeric" }).format(d);

export async function JournalView(store: Store, { query: sp, lang }: ViewInput) {
  const L = lang === "hi" ? "hi" : "en";
  const w = (key: StudioWordKey) => studioWord(key, L);
  const facets = await store.getJournalFacets();
  const pick = (key: string, choices: { value: string | null }[]) => (choices.some((c) => c.value === sp[key]) ? (sp[key] as string) : undefined);
  const filter: JournalFilter = { ref: pick("ref", facets.refs), drill: pick("drill", facets.drills), angle: pick("angle", facets.angles) };
  const filtered = Boolean(filter.ref || filter.drill || filter.angle);
  // With no filter, show the subject drawn most often: the clearest before-and-after.
  const mostDrawn = facets.refs[0]?.n >= 2 ? facets.refs[0].value : undefined;
  const stripFilter = filtered ? filter : mostDrawn ? { ref: mostDrawn } : null;
  const [j, evolution, profile, trends, library] = await Promise.all([store.getJournal(filter), stripFilter ? store.getEvolution(stripFilter) : [], store.getPracticeProfile(), store.getRubricTrends(), store.listRefs()]);
  const insights = buildInsights(profile, trends, library.filter(hasImageFile), L);
  const rated = trends.filter((t) => t.count > 0);
  const stripRef = stripFilter?.ref && evolution[0]?.refSrc ? { src: evolution[0].refSrc, title: evolution[0].refTitle ?? studioWord("referenceWord", L), slug: stripFilter.ref } : undefined;
  const stripLabel = [stripRef?.title, stripFilter?.angle && optionText("angle", stripFilter.angle, labelFor(ANGLES, stripFilter.angle), L), stripFilter?.drill && getDrill(stripFilter.drill)?.title].filter(Boolean).join(" · ");
  const max = Math.max(1, ...j.last28.map((d) => d.sec));
  const mediumMax = Math.max(1, ...j.byMedium.map((m) => m.n));

  const stats = [
    { label: w("totalStudyTime"), value: formatDuration(j.stats.totalSec), icon: Clock },
    { label: w("studiesLogged"), value: String(j.stats.studyCount), icon: NotebookPen },
    { label: w("timedSessions"), value: `${j.stats.sessionCount} · ${j.stats.poses} ${w("poses")}`, icon: Timer },
    { label: w("dayStreak"), value: `${j.stats.streak} ${lang === "hi" ? w("days") : `day${j.stats.streak === 1 ? "" : "s"}`}`, icon: Flame },
  ];

  return (
    <>
      <PageHeader
        eyebrow={w("studyJournal")}
        title={
          <>
            {lang === "hi" ? (
              <>
                आपकी <span className="text-brand-ink">स्केचबुक</span> प्रगति की
              </>
            ) : (
              <>
                Your <span className="text-brand-ink">sketchbook</span> of progress
              </>
            )}
          </>
        }
        actions={
          <>
            <Link href="/practice" className="btn-primary">
              <Timer className="h-4 w-4" /> {w("timedPractice")}
            </Link>
            <Link href="/library" className="btn-outline">
              {w("findReference")}
            </Link>
          </>
        }
      >
        {w("journalIntro")}
      </PageHeader>

      <div className="mx-auto max-w-shell space-y-12 px-4 py-10 sm:px-6">
        {store.savedInBrowser && (
          <div className="rounded-xl border border-info/25 bg-info/5 p-4 text-sm text-muted">
            <p>
              <b className="text-fg">{w("savedInBrowser")}</b> {w("savedInBrowserRest")}
            </p>
            <JournalBackup lang={lang === "hi" ? "hi" : "en"} />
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
            <h2 className="font-display text-xl">{w("last28")}</h2>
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
              {L === "hi" ? `${j.stats.activeDays} सक्रिय दिन कुल मिलाकर। रोज़ थोड़ा अभ्यास, हफ़्ते में एक लंबे सत्र से बेहतर है।` : `${j.stats.activeDays} active day${j.stats.activeDays === 1 ? "" : "s"} in total. Short daily sessions beat long weekly ones.`}
            </p>
          </div>
          <div className="card p-6">
            <h2 className="flex items-center gap-2 font-display text-xl">
              <Layers className="h-4 w-4 text-brand-ink" /> {w("byMedium")}
            </h2>
            {j.byMedium.length === 0 ? (
              <p className="mt-3 text-sm text-muted">{w("byMediumHint")}</p>
            ) : (
              <ul className="mt-4 space-y-3">
                {j.byMedium.map((m) => (
                  <li key={m.medium}>
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">{optionText("medium", m.medium, labelFor(STUDY_MEDIUMS, m.medium), L)}</span>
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
              <Target className="h-5 w-5 text-brand-ink" /> {w("whatToWorkOn")}
            </h2>
            {insights.length === 0 ? (
              <div className="card mt-4 p-5 text-sm text-muted">
                {j.stats.studyCount < 3 ? (
                  <>
                    {w("logThreeFirst")}{" "}
                    <Link href="/learn#drills" className="text-brand-ink underline">
                      {w("startFirstDrill")}
                    </Link>
                    .
                  </>
                ) : (
                  <>
                    {w("balancedSoFar")}{" "}
                    <Link href="/practice?focus=weak" className="text-brand-ink underline">
                      {w("runFocusWeak")}
                    </Link>{" "}
                    {w("keepItThatWay")}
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
            <h2 className="font-display text-xl">{w("selfCritique")}</h2>
            {rated.length === 0 ? (
              <p className="mt-3 text-sm text-muted">{w("selfCritiqueHint")}</p>
            ) : (
              <ul className="mt-4 space-y-3">
                {rated.map((t) => (
                  <li key={t.key}>
                    <div className="flex justify-between gap-2 text-sm">
                      <span className="font-medium">{rubricLabel(t.key, RUBRIC.find((r) => r.key === t.key)?.label ?? "", L)}</span>
                      <span className="flex items-center gap-1.5 text-muted">
                        {t.average.toFixed(1)}
                        {t.change !== null && Math.abs(t.change) >= 0.1 && (
                          <span className={`flex items-center gap-0.5 text-xs font-semibold ${t.change > 0 ? "text-success" : "text-error"}`} title={w("lastFiveTitle")}>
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
            <h2 className="font-display text-2xl">{w("loggedStudies")}</h2>
            {j.stats.studyCount > 0 && (
              <JournalFilters
                groups={[
                  { name: "ref", label: w("filterRef"), all: w("allRefs"), value: filter.ref ?? "", choices: facets.refs },
                  { name: "angle", label: w("filterAngle"), all: w("allAngles"), value: filter.angle ?? "", choices: facets.angles.map((a) => ({ ...a, label: optionText("angle", a.value, labelFor(ANGLES, a.value), L) })) },
                  {
                    name: "drill",
                    label: w("filterDrill"),
                    all: w("allDrills"),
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
              {L === "hi" ? <>{j.studies.length} अभ्यास {stripLabel} के लिए।{" "}</> : <>{j.studies.length} {j.studies.length === 1 ? "study" : "studies"} for {stripLabel}.{" "}</>}
              <Link href="/journal" scroll={false} className="text-brand-ink underline">
                {w("clearFilters")}
              </Link>
            </p>
          )}
          {evolution.length > 1 && (
            <div className="card mt-5 p-5">
              <h3 className="font-display text-xl">{w("evolution")}: {stripLabel}</h3>
              <EvolutionStrip studies={evolution} reference={stripRef} imageSrc={store.imageSrc} lang={L} />
            </div>
          )}
          {j.studies.length === 0 ? (
            <div className="mt-5">
              {filtered ? (
                <EmptyState title={w("noStudiesMatch")}>{w("clearFilter")}</EmptyState>
              ) : (
                <EmptyState title={w("noStudiesYet")}>
                  {w("noStudiesHint1")} <b>{w("timerLog")}</b>{w("noStudiesHint2")}
                </EmptyState>
              )}
            </div>
          ) : (
            <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {j.studies.map((s) => (
                <div key={s.id} className="card overflow-hidden">
                  <div className="grid grid-cols-2 gap-px bg-fg/10">
                    {s.imageId ? (
                      <img src={store.imageSrc(s.imageId)} alt={w("yourStudy")} className="aspect-[4/5] w-full bg-surface-2 object-cover" loading="lazy" />
                    ) : (
                      <div className="flex aspect-[4/5] items-center justify-center bg-surface-2 p-3 text-center text-xs text-muted">{w("noPhoto")}</div>
                    )}
                    {s.refSrc ? (
                      <SafeThumb src={s.refSrc} alt={s.refTitle ?? w("referenceWord")} className="aspect-[4/5] w-full bg-surface-2 object-cover" />
                    ) : (
                      <div className="flex aspect-[4/5] items-center justify-center bg-surface-2 text-xs text-muted">{w("refRemoved")}</div>
                    )}
                  </div>
                  <div className="p-4 text-sm">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-semibold">
                          {optionText("medium", s.medium, labelFor(STUDY_MEDIUMS, s.medium), L)} · {optionText("studyType", s.studyType, labelFor(STUDY_TYPES, s.studyType), L)}
                        </p>
                        {s.refSlug && (
                          <Link href={`/library/${s.refSlug}`} className="text-xs text-brand-ink hover:underline">
                            {s.refTitle}
                          </Link>
                        )}
                      </div>
                      {s.rating === null ? (
                        <span className="shrink-0 text-xs text-muted">{w("notRated")}</span>
                      ) : (
                        <span className="flex shrink-0" role="img" aria-label={lang === "hi" ? `5 में से ${s.rating}` : `${s.rating} of 5`}>
                          {Array.from({ length: 5 }, (_, i) => (
                            <Star key={i} className={`h-3.5 w-3.5 ${i < (s.rating ?? 0) ? "fill-amber text-amber" : "text-fg/20"}`} />
                          ))}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-muted">
                      {formatDuration(s.durationSec)} · {fmtDate(s.createdAt, L)}
                    </p>
                    {s.refSrc && (
                      <StudyCardButton
                        className="mt-3"
                        title={s.refTitle ?? w("yourStudy")}
                        referenceSrc={s.refSrc}
                        drawingSrc={s.imageId ? store.imageSrc(s.imageId) : undefined}
                        medium={labelFor(STUDY_MEDIUMS, s.medium)}
                        studyType={labelFor(STUDY_TYPES, s.studyType)}
                        durationSec={s.durationSec}
                        rubric={s.rubric ?? {}}
                        createdAt={s.createdAt.toISOString()}
                        label={w("exportCard")}
                        busyLabel={w("exportingCard")}
                        failedText={w("exportCardFailed")}
                      />
                    )}
                    {getDrill(s.drillId) && (
                      <Link href={`/learn/drills/${s.drillId}`} className="chip mt-2 hover:text-brand-ink">
                        <GraduationCap className="h-3.5 w-3.5" /> {getDrill(s.drillId)?.title}
                      </Link>
                    )}
                    {s.rubric && <RubricBars rubric={s.rubric} className="mt-3" lang={L} />}
                    {s.notes && <p className="mt-2 text-sm text-muted">{s.notes}</p>}
                    <div className="mt-2 flex justify-end">
                      <DeleteButton url={`/api/studies?id=${s.id}`} title={w("deleteStudyTitle")} label={w("deleteStudy")} confirmText={w("deleteStudyBody")} lang={L} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section>
          <h2 className="font-display text-2xl">{w("timedSessions")}</h2>
          {j.sessions.length === 0 ? (
            <p className="mt-3 text-sm text-muted">
              {w("noSessions")} <Link href="/practice" className="text-brand-ink underline">{w("startWarmup")}</Link>.
            </p>
          ) : (
            <div className="card mt-4 overflow-x-auto">
              <table className="w-full text-start text-sm">
                <thead className="border-b border-fg/10 text-xs text-muted uppercase">
                  <tr>
                    <th className="px-4 py-3 font-semibold">{w("date")}</th>
                    <th className="px-4 py-3 font-semibold">{w("session")}</th>
                    <th className="px-4 py-3 font-semibold">{w("poses")}</th>
                    <th className="px-4 py-3 font-semibold">{w("time")}</th>
                  </tr>
                </thead>
                <tbody>
                  {j.sessions.map((s) => (
                    <tr key={s.id} className="border-b border-fg/5 last:border-0">
                      <td className="px-4 py-3 text-muted">{fmtDate(s.createdAt, L)}</td>
                      <td className="px-4 py-3">
                        <span className="chip me-2">{s.mode === "class" ? w("sessionClass") : w("sessionFixed")}</span>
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
          <h2 className="font-display text-2xl">{w("favorites")}</h2>
          {j.favorites.length === 0 ? (
            <p className="mt-3 text-sm text-muted">{w("favoritesHint")}</p>
          ) : (
            <div className="mt-5 columns-2 gap-5 md:columns-4">
              {j.favorites.map((r) => (
                <RefCard key={r.id} r={r} favorite lang={L} />
              ))}
            </div>
          )}
        </section>

        <section>
          <div className="flex items-end justify-between">
            <h2 className="font-display text-2xl">{w("uploadedRefs")}</h2>
            <Link href="/upload" className="text-sm text-brand-ink hover:underline">
              {w("addReference")}
            </Link>
          </div>
          {j.uploads.length === 0 ? (
            <p className="mt-3 text-sm text-muted">{w("uploadsHint")}</p>
          ) : (
            <div className="mt-5 columns-2 gap-5 md:columns-4">
              {j.uploads.map((r) => (
                <div key={r.id} className="break-inside-avoid">
                  <RefCard r={r} lang={L} />
                  <div className="-mt-4 mb-6 flex justify-end">
                    <DeleteButton url={`/api/refs?id=${r.id}`} title={w("deleteUploadTitle")} label={w("deleteReference")} confirmText={w("deleteUploadBody")} lang={L} />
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
