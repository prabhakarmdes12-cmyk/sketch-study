/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { Metadata } from "next";
import { Clock, Flame, Layers, NotebookPen, Star, Timer } from "lucide-react";
import { DeleteButton } from "@/components/client-bits";
import { EmptyState, PageHeader, RefCard } from "@/components/ui";
import { getJournal } from "@/lib/data";
import { STUDY_MEDIUMS, STUDY_TYPES, formatDuration, labelFor } from "@/lib/taxonomy";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Study journal" };

const fmtDate = (d: Date) => new Intl.DateTimeFormat("en", { month: "short", day: "numeric" }).format(d);

export default async function JournalPage() {
  const j = await getJournal();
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
            Your <span className="text-sienna italic">sketchbook</span> of progress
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

      <div className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:px-6">
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="card p-5">
              <s.icon className="h-5 w-5 text-sienna" />
              <p className="mt-3 font-display text-3xl">{s.value}</p>
              <p className="text-sm text-graphite">{s.label}</p>
            </div>
          ))}
        </section>

        <section className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="card p-5">
            <h2 className="font-display text-xl">Last 28 days</h2>
            <div className="mt-4 grid grid-cols-14 gap-1.5" style={{ gridTemplateColumns: "repeat(14, minmax(0, 1fr))" }}>
              {j.last28.map((d) => (
                <div
                  key={d.day}
                  title={`${d.day}: ${d.sec ? formatDuration(d.sec) : "no practice"}`}
                  className="aspect-square rounded-md ring-1 ring-ink/5"
                  style={{ background: d.sec ? `rgba(160, 82, 45, ${0.2 + 0.8 * (d.sec / max)})` : "rgba(35,32,28,0.05)" }}
                />
              ))}
            </div>
            <p className="mt-3 text-xs text-graphite">
              {j.stats.activeDays} active day{j.stats.activeDays === 1 ? "" : "s"} in total. Short daily sessions beat long weekly ones.
            </p>
          </div>
          <div className="card p-5">
            <h2 className="flex items-center gap-2 font-display text-xl">
              <Layers className="h-4 w-4 text-sienna" /> By medium
            </h2>
            {j.byMedium.length === 0 ? (
              <p className="mt-3 text-sm text-graphite">Log a study to see your pencil vs watercolor balance.</p>
            ) : (
              <ul className="mt-4 space-y-3">
                {j.byMedium.map((m) => (
                  <li key={m.medium}>
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">{labelFor(STUDY_MEDIUMS, m.medium)}</span>
                      <span className="text-graphite">
                        {m.n} · {formatDuration(m.sec)}
                      </span>
                    </div>
                    <div className="mt-1 h-2 overflow-hidden rounded-full bg-ink/5">
                      <div className="h-full rounded-full bg-sienna" style={{ width: `${(m.n / mediumMax) * 100}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        <section>
          <h2 className="font-display text-2xl">Logged studies</h2>
          {j.studies.length === 0 ? (
            <div className="mt-5">
              <EmptyState title="No studies yet">
                Open any reference, run the timer in <b>Timer &amp; log</b>, and save your study with a photo of your drawing.
              </EmptyState>
            </div>
          ) : (
            <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {j.studies.map((s) => (
                <div key={s.id} className="card overflow-hidden">
                  <div className="grid grid-cols-2 gap-px bg-ink/10">
                    {s.imageId ? (
                      <img src={`/api/images/${s.imageId}`} alt="Your study" className="aspect-[4/5] w-full bg-paper-2 object-cover" loading="lazy" />
                    ) : (
                      <div className="flex aspect-[4/5] items-center justify-center bg-paper-2 p-3 text-center text-xs text-graphite">No photo attached</div>
                    )}
                    {s.refSrc ? (
                      <img src={s.refSrc} alt={s.refTitle ?? "Reference"} className="aspect-[4/5] w-full bg-paper-2 object-cover" loading="lazy" />
                    ) : (
                      <div className="flex aspect-[4/5] items-center justify-center bg-paper-2 text-xs text-graphite">Reference removed</div>
                    )}
                  </div>
                  <div className="p-4 text-sm">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-semibold">
                          {labelFor(STUDY_MEDIUMS, s.medium)} · {labelFor(STUDY_TYPES, s.studyType)}
                        </p>
                        {s.refSlug && (
                          <Link href={`/library/${s.refSlug}`} className="text-xs text-sienna hover:underline">
                            {s.refTitle}
                          </Link>
                        )}
                      </div>
                      <span className="flex shrink-0">
                        {Array.from({ length: 5 }, (_, i) => (
                          <Star key={i} className={`h-3.5 w-3.5 ${i < s.rating ? "fill-ochre text-ochre" : "text-ink/20"}`} />
                        ))}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-graphite">
                      {formatDuration(s.durationSec)} · {fmtDate(s.createdAt)}
                    </p>
                    {s.notes && <p className="mt-2 text-sm text-graphite">{s.notes}</p>}
                    <div className="mt-2 flex justify-end">
                      <DeleteButton url={`/api/studies?id=${s.id}`} confirmText="Delete this study from your journal?" />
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
            <p className="mt-3 text-sm text-graphite">
              No sessions yet. <Link href="/practice" className="text-sienna underline">Start a warm-up</Link>.
            </p>
          ) : (
            <div className="card mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-ink/10 text-xs text-graphite uppercase">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Date</th>
                    <th className="px-4 py-3 font-semibold">Session</th>
                    <th className="px-4 py-3 font-semibold">Poses</th>
                    <th className="px-4 py-3 font-semibold">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {j.sessions.map((s) => (
                    <tr key={s.id} className="border-b border-ink/5 last:border-0">
                      <td className="px-4 py-3 text-graphite">{fmtDate(s.createdAt)}</td>
                      <td className="px-4 py-3">
                        <span className="chip mr-2">{s.mode === "class" ? "Class" : "Fixed"}</span>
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
            <p className="mt-3 text-sm text-graphite">Tap “Favorite” on any reference to collect it here, then practice only your favorites.</p>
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
            <Link href="/upload" className="text-sm text-sienna hover:underline">
              + Add reference
            </Link>
          </div>
          {j.uploads.length === 0 ? (
            <p className="mt-3 text-sm text-graphite">Upload your own photos or AI-generated study references to use them with every tool.</p>
          ) : (
            <div className="mt-5 columns-2 gap-5 md:columns-4">
              {j.uploads.map((r) => (
                <div key={r.id} className="break-inside-avoid">
                  <RefCard r={r} />
                  <div className="-mt-4 mb-6 flex justify-end">
                    <DeleteButton url={`/api/refs?id=${r.id}`} confirmText="Delete this uploaded reference?" />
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
