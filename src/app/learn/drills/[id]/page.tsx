import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Play } from "lucide-react";
import { DrillReferences } from "@/components/studio/DrillReferences";
import { EvolutionStrip } from "@/components/studio/EvolutionStrip";
import { EmptyState, PageHeader } from "@/components/ui";
import { getDrilledRefIds, getEvolution, getSessionsForDrill, listRefs, toLite } from "@/lib/data";
import { hasImageFile } from "@/lib/ref-files";
import { DRILLS, drillHref, getDrill, matchesDrill } from "@/lib/drills";
import { RUBRIC, rubricAverage } from "@/lib/rubric";
import { CLASS_PHASES, STUDY_MEDIUMS, formatDuration, intervalLabel, labelFor } from "@/lib/taxonomy";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: getDrill((await params).id)?.title ?? "Drill" };
}

const fmtDate = (d: Date) => new Intl.DateTimeFormat("en", { month: "short", day: "numeric" }).format(d);

export default async function DrillPage({ params }: Props) {
  const drill = getDrill((await params).id);
  if (!drill) notFound();
  const [rows, usedIds, attempts, sessions] = await Promise.all([listRefs(), getDrilledRefIds(drill.id), getEvolution({ drill: drill.id }), drill.segments ? getSessionsForDrill(drill.id) : []]);
  const used = new Set(usedIds);
  // Fresh subjects first, so repeating a drill means a new face by default.
  const refs = rows.filter((r) => hasImageFile(r) && matchesDrill(drill, r)).sort((a, b) => Number(used.has(a.id)) - Number(used.has(b.id)));
  const nextDrill = DRILLS[DRILLS.indexOf(drill) + 1];

  return (
    <>
      <PageHeader
        eyebrow={`Drill ${DRILLS.indexOf(drill) + 1} of ${DRILLS.length}`}
        title={drill.title}
        actions={
          refs.length > 0 && (
            <Link href={drillHref(drill, refs[0].slug)} className="btn-primary px-6 py-3 text-base">
              <Play className="h-4 w-4" /> Start drill
            </Link>
          )
        }
      >
        <p>{drill.why}</p>
        <p className="mt-3 flex flex-wrap items-center gap-2 text-xs">
          <span className="chip">
            <Clock className="h-3.5 w-3.5" /> {drill.minutes} min
          </span>
          <span className="chip capitalize">{drill.level}</span>
          <span className="chip">{labelFor(STUDY_MEDIUMS, drill.medium)}</span>
        </p>
      </PageHeader>
      <div className="mx-auto max-w-shell space-y-12 px-4 py-10 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-2">
          <section>
            <h2 className="font-display text-2xl">How to do it</h2>
            <ol className="mt-4 space-y-3">
              {drill.steps.map((s, i) => (
                <li key={s} className="flex gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-semibold text-white">{i + 1}</span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
            {drill.segments && (
              <p className="mt-4 text-sm text-muted">
                Timing: {drill.segments.map((s) => `${s.phase ? `${labelFor(CLASS_PHASES, s.phase)} ` : ""}${s.count ?? 1} × ${intervalLabel(s.seconds)}`).join(", then ")}
              </p>
            )}
            {drill.guide && (
              <Link href={`/learn/${drill.guide.slug}`} className="mt-4 inline-block text-sm font-semibold text-brand-ink hover:underline">
                Read first: {drill.guide.label} →
              </Link>
            )}
          </section>
          <section className="card h-fit p-5">
            <h2 className="font-display text-2xl">What good looks like</h2>
            <dl className="mt-4 space-y-3 text-sm">
              {RUBRIC.filter((r) => drill.criteria[r.key]).map((r) => (
                <div key={r.key}>
                  <dt className="font-semibold">{r.label}</dt>
                  <dd className="text-muted">{drill.criteria[r.key]}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>

        {refs.length === 0 ? (
          <EmptyState title="No picture to draw from yet" as="h2">
            <p>
              The references for this drill can’t be shown because their image files are missing.
              {drill.filters.tags && ` Add your own with the tag “${drill.filters.tags[0]}” and the drill opens again.`}
            </p>
            <Link href="/upload" className="btn-primary mt-5">
              Add a reference
            </Link>
          </EmptyState>
        ) : drill.segments ? (
          <p className="text-sm text-muted">Start drill deals poses at random from {refs.length} suitable references.</p>
        ) : (
          <section>
            <h2 className="font-display text-2xl">Or pick the subject yourself</h2>
            <p className="mt-1 text-sm text-muted">{refs.length} {refs.length === 1 ? "reference suits" : "references suit"} this drill. Ones you haven’t drawn for it come first.</p>
            <DrillReferences items={refs.map((r) => ({ ref: toLite(r), href: drillHref(drill, r.slug), used: used.has(r.id) }))} />
          </section>
        )}

        <section>
          <h2 className="font-display text-2xl">Your attempts</h2>
          {attempts.length + sessions.length === 0 ? (
            <p className="mt-2 text-sm text-muted">Nothing yet. {drill.segments ? "Finish a session" : "Save a study"} and it shows up here, oldest to newest.</p>
          ) : (
            <>
              {attempts.length > 0 && <EvolutionStrip studies={attempts} />}
              {sessions.length > 0 && (
                <ul className="mt-4 space-y-2">
                  {sessions.map((s) => {
                    const score = rubricAverage(s.rubric);
                    return (
                      <li key={s.id} className="card flex flex-wrap justify-between gap-2 px-4 py-3 text-sm">
                        <span>
                          {fmtDate(s.createdAt)} · {s.poses} pose{s.poses === 1 ? "" : "s"}
                        </span>
                        <span className="text-muted">
                          {formatDuration(s.totalSec)}
                          {score !== null && ` · ${score.toFixed(1)}/5`}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              )}
            </>
          )}
        </section>

        <div className="flex flex-wrap justify-between gap-3 border-t border-fg/10 pt-6 text-sm font-semibold text-brand-ink">
          <Link href="/learn#drills" className="inline-flex items-center gap-1 hover:underline">
            <ArrowLeft className="h-4 w-4" /> All drills
          </Link>
          {nextDrill && (
            <Link href={`/learn/drills/${nextDrill.id}`} className="hover:underline">
              Next: {nextDrill.title} →
            </Link>
          )}
        </div>
      </div>
    </>
  );
}
