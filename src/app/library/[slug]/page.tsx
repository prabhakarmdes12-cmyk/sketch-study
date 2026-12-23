/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, Crosshair, ExternalLink, Lightbulb, Paintbrush, Pencil, Star, Timer } from "lucide-react";
import StudyWorkspace from "@/components/StudyWorkspace";
import { DeleteButton, FavoriteButton } from "@/components/client-bits";
import { RefCard } from "@/components/ui";
import { getFavoriteIds, getRefBySlug, getRelated, getStudiesForRef } from "@/lib/data";
import {
  AGE_GROUPS,
  ANGLES,
  CATEGORIES,
  DIFFICULTIES,
  LIGHTINGS,
  SHOTS,
  STUDY_MEDIUMS,
  STUDY_TYPES,
  formatDuration,
  labelFor,
} from "@/lib/taxonomy";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const ref = await getRefBySlug(slug);
  return { title: ref ? `${ref.title}: study` : "Reference" };
}

const fmtDate = (d: Date) => new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(d);

export default async function ReferencePage({ params, searchParams }: Props) {
  const { slug } = await params;
  const sp = await searchParams;
  const ref = await getRefBySlug(slug);
  if (!ref) notFound();

  const [related, favIds, myStudies] = await Promise.all([getRelated(ref), getFavoriteIds(), getStudiesForRef(ref.id)]);
  const favSet = new Set(favIds);
  const timerParam = Number(typeof sp.timer === "string" ? sp.timer : "");
  const initialTimerSec = Number.isFinite(timerParam) && timerParam >= 60 && timerParam <= 4 * 3600 ? Math.round(timerParam) : undefined;
  const lighting = LIGHTINGS.find((l) => l.value === ref.lighting);
  const notes = ref.notes;

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <Link href="/library" className="inline-flex items-center gap-1.5 text-sm text-graphite hover:text-sienna">
        <ArrowLeft className="h-4 w-4" /> Library
      </Link>

      <div className="mt-3 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-3xl">
          <div className="flex flex-wrap gap-1.5">
            <span className="chip">{labelFor(CATEGORIES, ref.category)}</span>
            <span className="chip">{labelFor(SHOTS, ref.shot)}</span>
            <span className="chip">{labelFor(ANGLES, ref.angle)}</span>
            <span className="chip">{labelFor(LIGHTINGS, ref.lighting)} light</span>
            <span className="chip">{labelFor(AGE_GROUPS, ref.ageGroup)}</span>
            <span className="chip border-sienna/30 text-sienna">{labelFor(DIFFICULTIES, ref.difficulty)}</span>
          </div>
          <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">{ref.title}</h1>
          {ref.description && <p className="mt-2 text-graphite">{ref.description}</p>}
          <p className="mt-2 text-xs text-graphite/80">
            {ref.creditUrl ? (
              <a href={ref.creditUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 underline hover:text-sienna">
                {ref.credit} <ExternalLink className="h-3 w-3" />
              </a>
            ) : (
              ref.credit
            )}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <FavoriteButton refId={ref.id} initial={favSet.has(ref.id)} />
          <Link href={`/practice?category=${ref.category}`} className="btn-outline">
            <Timer className="h-4 w-4" /> Timed practice
          </Link>
          {ref.source === "upload" && (
            <DeleteButton url={`/api/refs?id=${ref.id}`} confirmText="Delete this uploaded reference? Studies stay in your journal." label="Delete upload" redirectTo="/library" />
          )}
        </div>
      </div>

      {initialTimerSec && (
        <div className="mt-4 rounded-2xl border border-sienna/25 bg-sienna/10 px-4 py-3 text-sm text-sienna-dark">
          <b>Daily challenge:</b> a {Math.round(initialTimerSec / 60)}-minute countdown is ready in <i>Timer &amp; log</i>. Press Space to start.
        </div>
      )}

      <div className="mt-6">
        <StudyWorkspace
          refData={{ id: ref.id, slug: ref.slug, title: ref.title, src: ref.src, width: ref.width, height: ref.height, category: ref.category, palette: ref.palette }}
          initialTimerSec={initialTimerSec}
        />
      </div>

      {notes && (
        <section className="mt-10">
          <div className="card relative overflow-hidden p-6">
            <div className="wash -top-16 -right-10 h-48 w-48 bg-ochre/40" />
            <p className="eyebrow flex items-center gap-1.5">
              <Crosshair className="h-3.5 w-3.5" /> Study focus
            </p>
            <p className="relative mt-2 font-display text-xl leading-relaxed sm:text-2xl">{notes.focus}</p>
            {lighting && (
              <p className="relative mt-3 flex items-start gap-2 text-sm text-graphite">
                <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-sienna" />
                <span>
                  <b className="text-ink">{lighting.label}:</b> {lighting.description}
                </span>
              </p>
            )}
          </div>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {[
              { title: "Key landmarks", icon: Crosshair, items: notes.landmarks, tint: "bg-ultramarine/10 text-ultramarine" },
              { title: "Pencil approach", icon: Pencil, items: notes.pencil, tint: "bg-ink/10 text-ink" },
              { title: "Watercolor approach", icon: Paintbrush, items: notes.watercolor, tint: "bg-sienna/10 text-sienna" },
            ].map((col) => (
              <div key={col.title} className="card p-5">
                <h2 className="flex items-center gap-2 font-display text-lg">
                  <span className={`rounded-lg p-1.5 ${col.tint}`}>
                    <col.icon className="h-4 w-4" />
                  </span>
                  {col.title}
                </h2>
                <ol className="mt-3 space-y-2.5 text-sm text-graphite">
                  {col.items.map((item, i) => (
                    <li key={i} className="flex gap-2.5">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-paper-2 text-[11px] font-semibold text-ink">
                        {i + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="mt-12">
        <div className="flex items-end justify-between">
          <h2 className="font-display text-2xl">Your studies of this reference</h2>
          <Link href="/journal" className="text-sm text-sienna hover:underline">
            Open journal →
          </Link>
        </div>
        {myStudies.length === 0 ? (
          <p className="mt-3 text-sm text-graphite">
            Nothing logged yet. Use <b>Timer &amp; log</b> above to record your first study and attach a photo of your drawing.
          </p>
        ) : (
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {myStudies.map((s) => (
              <div key={s.id} className="card overflow-hidden">
                {s.imageId ? (
                  <img src={`/api/images/${s.imageId}`} alt="Study" className="aspect-[4/5] w-full object-cover" loading="lazy" />
                ) : (
                  <div className="flex aspect-[4/5] items-center justify-center bg-paper-2 text-xs text-graphite">No photo attached</div>
                )}
                <div className="p-3 text-xs text-graphite">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-ink">
                      {labelFor(STUDY_MEDIUMS, s.medium)} · {labelFor(STUDY_TYPES, s.studyType)}
                    </span>
                    <span className="flex">
                      {Array.from({ length: s.rating }, (_, i) => (
                        <Star key={i} className="h-3 w-3 fill-ochre text-ochre" />
                      ))}
                    </span>
                  </div>
                  <p className="mt-0.5">
                    {formatDuration(s.durationSec)} · {fmtDate(s.createdAt)}
                  </p>
                  {s.notes && <p className="mt-1 line-clamp-3 text-graphite/90">{s.notes}</p>}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-2xl">Keep studying</h2>
          <div className="mt-5 columns-2 gap-5 md:columns-4">
            {related.map((r) => (
              <RefCard key={r.id} r={r} favorite={favSet.has(r.id)} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
