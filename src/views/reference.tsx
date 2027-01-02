/* eslint-disable @next/next/no-img-element */
import { optionText } from "@/lib/taxonomy-hi";
import { studioWord, type StudioWordKey } from "@/lib/studio-words";
import Link from "next/link";
import { ArrowLeft, Crosshair, ExternalLink, Lightbulb, Paintbrush, Pencil, Star, Timer } from "lucide-react";
import StudyWorkspace from "@/components/StudyWorkspace";
import { DeleteButton, FavoriteButton } from "@/components/client-bits";
import { RubricBars } from "@/components/studio/Rubric";
import { RefCard } from "@/components/ui";
import { SafeThumb } from "@/components/SafeImage";
import { archiveSearch, archiveViews, pickFor } from "@/lib/archive";
import { getDrill } from "@/lib/drills";
import { isModeChoice } from "@/lib/study-modes";
import { headFitFor } from "@/lib/head-fits";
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
import { altFor } from "@/lib/seo";
import { editionsOf } from "@/lib/interpretation-seeds";
import { samePerson } from "@/lib/same-person";
import type { Store } from "@/lib/store";
import type { ViewInput } from "./types";

const fmtDate = (d: Date) => new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(d);

export async function ReferenceView(store: Store, { slug = "", query: sp, lang }: ViewInput) {
  const w = (key: StudioWordKey) => studioWord(key, lang === "hi" ? "hi" : "en");
  const ref = await store.getRefBySlug(slug);
  if (!ref) return null;

  const [related, favIds, myStudies] = await Promise.all([store.getRelated(ref), store.getFavoriteIds(), store.getStudiesForRef(ref.id)]);
  const favSet = new Set(favIds);
  const requested = getDrill(typeof sp.drill === "string" ? sp.drill : null);
  const drill = requested && !requested.segments ? requested : undefined;
  const timerParam = Number(typeof sp.timer === "string" ? sp.timer : "");
  const initialTimerSec = Number.isFinite(timerParam) && timerParam >= 60 && timerParam <= 4 * 3600 ? Math.round(timerParam) : drill ? drill.minutes * 60 : undefined;
  const lighting = LIGHTINGS.find((l) => l.value === ref.lighting);
  const notes = ref.notes;
  const museum = ref.source === "archive";
  const views = museum ? archiveViews(ref.slug) : [];
  const find = async (slugs: string[]) => (await Promise.all(slugs.map((s) => store.getRefBySlug(s)))).filter((r) => r !== undefined && r !== null);
  const [person, editions] = await Promise.all([find(samePerson(ref.slug)), find(editionsOf(ref.slug))]);
  const sides = museum
    ? { list: views, title: `${w("sculptureA")} ${views.length} ${w("photographsWord")}`, text: w("sculptureText") }
    : editions.length > 1
    ? { list: editions, title: w("editionsTitle"), text: w("editionsText") }
    : { list: person, title: `${w("personA")} ${person.length} ${w("photographsWord")}`, text: w("personText") };
  // Paintings, prints and photographs of a head at the same angle, for a face that has one.
  const twins = !museum && ref.category === "face" ? archiveSearch({ angle: ref.angle, shot: "head-shoulders", gender: ref.gender }) : [];

  return (
    <div className="mx-auto max-w-shell px-4 py-6 sm:px-6">
      <Link href={museum ? "/archive" : "/library"} className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-brand-ink">
        <ArrowLeft className="h-4 w-4" /> {museum ? w("museumArchive") : w("library")}
      </Link>

      <div className="mt-3 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-3xl">
          <div className="flex flex-wrap gap-1.5">
            <span className="chip">{optionText("category", ref.category, labelFor(CATEGORIES, ref.category), lang)}</span>
            {ref.shot && <span className="chip">{optionText("shot", ref.shot, labelFor(SHOTS, ref.shot), lang)}</span>}
            {ref.angle && <span className="chip">{optionText("angle", ref.angle, labelFor(ANGLES, ref.angle), lang)}</span>}
            {ref.lighting && <span className="chip">{lang === "hi" ? optionText("lighting", ref.lighting, labelFor(LIGHTINGS, ref.lighting), "hi") : /light$/i.test(lighting?.label ?? "") ? lighting?.label : `${labelFor(LIGHTINGS, ref.lighting)} light`}</span>}
            {ref.ageGroup !== "none" && <span className="chip">{optionText("ageGroup", ref.ageGroup, labelFor(AGE_GROUPS, ref.ageGroup), lang)}</span>}
            <span className="chip border-brand/30 text-brand-ink">{optionText("difficulty", ref.difficulty, labelFor(DIFFICULTIES, ref.difficulty), lang)}</span>
          </div>
          <h1 className="mt-3 font-display text-3xl sm:text-4xl">{ref.title}</h1>
          {ref.description && <p className="mt-2 text-muted">{ref.description}</p>}
          <p className="mt-2 text-xs text-muted">
            {ref.creditUrl ? (
              <a href={ref.creditUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 underline hover:text-brand-ink">
                {ref.credit} <ExternalLink className="h-3 w-3" />
              </a>
            ) : (
              ref.credit
            )}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <FavoriteButton refId={ref.id} initial={favSet.has(ref.id)} />
          <Link href={museum ? `/practice?${new URLSearchParams({ archive: "1", ...(ref.shot && { shot: ref.shot }), ...(ref.angle && { angle: ref.angle }) })}` : `/practice?category=${ref.category}`} className="btn-outline">
            <Timer className="h-4 w-4" /> {w("timedPractice")}
          </Link>
          {ref.source === "upload" && (
            <DeleteButton url={`/api/refs?id=${ref.id}`} title={w("deleteUploadTitle")} confirmText={w("deleteUploadBody")} label={w("deleteUpload")} redirectTo="/library" lang={lang === "hi" ? "hi" : "en"} />
          )}
        </div>
      </div>

      {initialTimerSec && !drill && (
        <div className="mt-4 rounded-xl border border-brand/25 bg-brand/10 px-4 py-3 text-sm text-brand-ink">
          <b>{w("dailyChallenge")}:</b> {lang === "hi" ? <>{Math.round(initialTimerSec / 60)}{w("countdownHi")} <i>{w("timerLog")}</i> {w("countdownHiEnd")} {w("pressSpace")}</> : <>a {Math.round(initialTimerSec / 60)}-minute countdown is ready in <i>{w("timerLog")}</i>. {w("pressSpace")}</>}
        </div>
      )}

      {sides.list.length > 1 && (
        <section className="mt-6">
          <h2 className="font-display text-xl">{sides.title}</h2>
          <p className="mt-1 text-sm text-muted">{sides.text}</p>
          <div className="mt-3 flex gap-3 overflow-x-auto pb-2">
            {sides.list.map((v, i) => (
              <Link key={v.slug} href={`/library/${v.slug}`} aria-current={v.slug === ref.slug ? "page" : undefined} className={`w-24 shrink-0 overflow-hidden rounded-xl bg-surface-3 ring-2 ${v.slug === ref.slug ? "ring-brand" : "ring-transparent hover:ring-brand/50"}`}>
                <SafeThumb src={v.src} alt={museum ? `${v.title}, photograph ${i + 1} of ${sides.list.length}` : v.title} className="aspect-[3/4] w-full object-cover" compact />
              </Link>
            ))}
          </div>
        </section>
      )}

      <div className="mt-6">
        <StudyWorkspace
          key={`${ref.id}-${drill?.id ?? ""}-${isModeChoice(sp.mode) ? sp.mode : ""}`}
          lang={lang === "hi" ? "hi" : "en"}
          drill={drill}
          startMode={isModeChoice(sp.mode) ? sp.mode : undefined}
          refData={{ id: ref.id, slug: ref.slug, title: ref.title, alt: altFor(ref), src: ref.src, width: ref.width, height: ref.height, category: ref.category, palette: ref.palette, angle: ref.angle, fit: headFitFor(ref.src) }}
          initialTimerSec={initialTimerSec}
        />
      </div>

      {notes && (
        <section className="mt-10">
          <div className="card relative overflow-hidden p-6">
            <div className="wash -top-16 -right-10 h-48 w-48 bg-amber/40" />
            <p className="eyebrow flex items-center gap-1.5">
              <Crosshair className="h-3.5 w-3.5" /> {w("studyFocus")}
            </p>
            <p className="relative mt-2 font-display text-xl leading-relaxed sm:text-2xl">{notes.focus}</p>
            {lighting && (
              <p className="relative mt-3 flex items-start gap-2 text-sm text-muted">
                <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-brand-ink" />
                <span>
                  <b className="text-fg">{lighting.label}:</b> {lighting.description}
                </span>
              </p>
            )}
          </div>
          <div className="mt-5 grid gap-5 md:auto-cols-fr md:grid-flow-col">
            {[
              { title: w("keyLandmarks"), icon: Crosshair, items: notes.landmarks, tint: "bg-info/10 text-info" },
              { title: w("pencilApproach"), icon: Pencil, items: notes.pencil, tint: "bg-fg/10 text-fg" },
              { title: w("watercolorApproach"), icon: Paintbrush, items: notes.watercolor, tint: "bg-brand/10 text-brand-ink" },
            ].filter((col) => col.items.length > 0).map((col) => (
              <div key={col.title} className="card p-6">
                <h2 className="flex items-center gap-2 font-display text-lg">
                  <span className={`rounded-lg p-1.5 ${col.tint}`}>
                    <col.icon className="h-4 w-4" />
                  </span>
                  {col.title}
                </h2>
                <ol className="mt-3 space-y-2.5 text-sm text-muted">
                  {col.items.map((item, i) => (
                    <li key={i} className="flex gap-2.5">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-surface-2 text-xs font-semibold text-fg">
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
          <h2 className="font-display text-2xl">{w("yourStudiesRef")}</h2>
          <Link href={myStudies.length > 1 ? `/journal?ref=${ref.slug}` : "/journal"} className="text-sm text-brand-ink hover:underline">
            {myStudies.length > 1 ? w("seeEvolved") : w("openJournal")} →
          </Link>
        </div>
        {myStudies.length === 0 ? (
          <p className="mt-3 text-sm text-muted">
            {w("nothingLogged1")} <b>{w("timerLog")}</b>{w("nothingLogged2")}
          </p>
        ) : (
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {myStudies.map((s) => (
              <div key={s.id} className="card overflow-hidden">
                {s.imageId ? (
                  <img src={store.imageSrc(s.imageId)} alt={w("studyAlt")} className="aspect-[4/5] w-full object-cover" loading="lazy" />
                ) : (
                  <div className="flex aspect-[4/5] items-center justify-center bg-surface-2 text-xs text-muted">{w("noPhoto")}</div>
                )}
                <div className="p-3 text-xs text-muted">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-fg">
                      {optionText("medium", s.medium, labelFor(STUDY_MEDIUMS, s.medium), lang)} · {optionText("studyType", s.studyType, labelFor(STUDY_TYPES, s.studyType), lang)}
                    </span>
                    <span className="flex">
                      {Array.from({ length: s.rating ?? 0 }, (_, i) => (
                        <Star key={i} className="h-3 w-3 fill-amber text-amber" />
                      ))}
                    </span>
                  </div>
                  <p className="mt-0.5">
                    {formatDuration(s.durationSec)} · {fmtDate(s.createdAt)}
                  </p>
                  {s.rubric && <RubricBars rubric={s.rubric} className="mt-2" lang={lang === "hi" ? "hi" : "en"} />}
                  {s.notes && <p className="mt-1 line-clamp-3 text-muted">{s.notes}</p>}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {twins.length > 0 && (
        <section className="mt-12">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <h2 className="font-display text-2xl">{w("pastArtists")}</h2>
            <Link href={`/archive?angle=${ref.angle}&shot=head-shoulders${ref.gender === "none" ? "" : `&gender=${ref.gender}`}`} className="text-sm text-brand-ink hover:underline">
              {w("seeAll")} {twins.length.toLocaleString(lang === "hi" ? "hi" : "en")} →
            </Link>
          </div>
          <div className="mt-5 columns-2 gap-5 md:columns-4">
            {pickFor(ref.slug, twins, 4).map((r) => (
              <RefCard key={r.id} r={r} favorite={favSet.has(r.id)} lang={lang === "hi" ? "hi" : "en"} />
            ))}
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-2xl">{w("keepStudying")}</h2>
          <div className="mt-5 columns-2 gap-5 md:columns-4">
            {related.map((r) => (
              <RefCard key={r.id} r={r} favorite={favSet.has(r.id)} lang={lang === "hi" ? "hi" : "en"} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
