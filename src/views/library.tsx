import { studioWord, type StudioWordKey } from "@/lib/studio-words";
import { COLLECTION_NOTES_HI } from "@/lib/collection-notes";
import Link from "next/link";
import { BookOpen, Lightbulb, Plus } from "lucide-react";
import { LibraryFilters, type FilterValues } from "@/components/client-bits";
import { AiSwitch } from "@/components/AiSwitch";
import { GalleryChips } from "@/components/GalleryLinks";
import { EmptyState, PageHeader, RefCard } from "@/components/ui";
import { hasImageFile } from "@/lib/ref-files";
import { AGE_GROUPS, ANGLES, CATEGORIES, DIFFICULTIES, GENDERS, LIGHTINGS, MEDIUMS, SHOTS, isOption, type Option } from "@/lib/taxonomy";
import { archiveSize } from "@/lib/archive";
import { COLLECTIONS } from "@/lib/collections";
import { libraryLanding } from "@/lib/seo";
import type { Store } from "@/lib/store";
import type { ViewInput } from "./types";

export async function LibraryView(store: Store, { query: sp, noAi = false, lang }: ViewInput) {
  const w = (key: StudioWordKey) => studioWord(key, lang === "hi" ? "hi" : "en");
  const get = (k: string) => (typeof sp[k] === "string" ? (sp[k] as string) : "");
  const valid = (k: string, opts: Option[]) => (isOption(opts, get(k)) ? get(k) : "");

  const values: FilterValues = {
    category: valid("category", CATEGORIES),
    angle: valid("angle", ANGLES),
    lighting: valid("lighting", LIGHTINGS),
    shot: valid("shot", SHOTS),
    difficulty: valid("difficulty", DIFFICULTIES),
    medium: valid("medium", MEDIUMS),
    gender: valid("gender", GENDERS),
    ageGroup: valid("ageGroup", AGE_GROUPS),
    q: get("q").slice(0, 60),
    favorites: get("favorites") === "1" ? "1" : "",
    sort: ["newest", "difficulty"].includes(get("sort")) ? get("sort") : "",
  };

  const [rows, favIds, library] = await Promise.all([
    store.listRefs({ ...values, favorites: values.favorites === "1" }),
    store.getFavoriteIds(),
    noAi ? store.listRefs() : null,
  ]);
  // Some collections hold only AI pictures, so hiding those would leave a chip that leads nowhere.
  const collections = library ? COLLECTIONS.filter(([, tag]) => library.some((r) => r.tags.includes(tag))) : COLLECTIONS;
  const favSet = new Set(favIds);
  const lighting = LIGHTINGS.find((l) => l.value === values.lighting);
  const angle = ANGLES.find((a) => a.value === values.angle);

  return (
    <>
      <PageHeader
        eyebrow={w("referenceLibrary")}
        title={
          libraryLanding(sp).heading ?? (
            <>
              {w("libTitleLead")} <span className="text-brand-ink">{w("libTitleEm")}</span>
            </>
          )
        }
        actions={
          <Link href="/upload" className="btn-outline">
            <Plus className="h-4 w-4" /> {w("addOwnRef")}
          </Link>
        }
      >
        {w("libIntro")}
      </PageHeader>

      <div className="mx-auto max-w-shell px-4 py-8 sm:px-6">
        <div className="mb-5 flex flex-wrap items-center gap-2">
          <span className="label me-1 mb-0">{w("collections")}</span>
          {collections.map(([label, q]) => (
            <Link
              key={q}
              href={values.q === q ? "/library" : `/library?q=${q}`}
              aria-current={values.q === q ? "true" : undefined}
              className={`chip px-3 py-1 text-sm pointer-coarse:min-h-11 ${values.q === q ? "border-brand bg-brand text-white" : "hover:border-brand-ink hover:text-brand-ink"}`}
            >
              {label}
            </Link>
          ))}
        </div>
        <p className="mb-5 text-sm text-muted">
          {lang === "hi" ? "और चेहरे चाहिए? " : "Need more faces? The "}
          <Link href={`/archive${values.angle && values.angle !== "multi" ? `?angle=${values.angle}` : ""}`} className="font-semibold text-brand-ink hover:underline">
            {w("museumArchiveLower")}
          </Link>{" "}
          {w("hasCount")} {archiveSize().toLocaleString("en")} {w("openAccess")}
        </p>
        <LibraryFilters values={values} total={rows.length} noAi={noAi} lang={lang === "hi" ? "hi" : "en"} />

        {values.q === "soft-light-atelier" && (
          <div className="mt-5 rounded-xl border border-brand/25 bg-brand/5 px-4 py-3 text-sm text-muted">
            {lang === "hi" ? (
              <><b className="text-fg">{COLLECTION_NOTES_HI["soft-light-atelier"][0]}</b> {COLLECTION_NOTES_HI["soft-light-atelier"][1]}</>
            ) : (
              <><b className="text-fg">Soft-light atelier:</b> twelve portraits and seated figures in window light and warm shadow. Eleven are Pexels photographs, each linked to its original page. One, seen through a teal curtain, is AI-generated and labelled.</>
            )}
          </div>
        )}
        {values.q === "interpreted-ai-study" && (
          <div className="mt-5 rounded-xl border border-info/25 bg-info/5 px-4 py-3 text-sm text-muted">
            {lang === "hi" ? (
              <><b className="text-fg">{COLLECTION_NOTES_HI["interpreted-ai-study"][0]}</b> {COLLECTION_NOTES_HI["interpreted-ai-study"][1]}</>
            ) : (
              <><b className="text-fg">Pencil &amp; wash editions:</b> drawn and painted versions of our own AI-generated references. All of them are digital, not made by hand. Each edition links to its original so you can compare value, colour and edges.</>
            )}
          </div>
        )}

        {values.q === "my-pick" && (
          <div className="mt-5 rounded-xl border border-amber/30 bg-amber/10 px-4 py-3 text-sm text-muted">
            {lang === "hi" ? (
              <><b className="text-fg">{COLLECTION_NOTES_HI["my-pick"][0]}</b> {COLLECTION_NOTES_HI["my-pick"][1]}</>
            ) : (
              <><b className="text-fg">My picks:</b> pictures added by the owner of this library. All are AI-generated, and each credit names the tool. AI pictures can get hands, jewellery and folds slightly wrong, so check them against a real one before you copy the detail.</>
            )}
          </div>
        )}
        {values.q === "model-turnaround" && (
          <div className="mt-5 rounded-xl border border-amber/30 bg-amber/10 px-4 py-3 text-sm text-muted">
            {lang === "hi" ? (
              <><b className="text-fg">{COLLECTION_NOTES_HI["model-turnaround"][0]}</b> {COLLECTION_NOTES_HI["model-turnaround"][1]}</>
            ) : (
              <><b className="text-fg">Model turnarounds:</b> original AI-generated sheets in the style of the plain photos model agencies ask for: fitted clothes, a relaxed stance and even light, from front to back. They do not show real people. Small details can still change between views, so trust the big shapes first.</>
            )}
          </div>
        )}
        {values.q === "uncommon-face" && (
          <div className="mt-5 rounded-xl border border-brand/25 bg-brand/5 px-4 py-3 text-sm text-muted">
            {lang === "hi" ? (
              <><b className="text-fg">{COLLECTION_NOTES_HI["uncommon-face"][0]}</b> {COLLECTION_NOTES_HI["uncommon-face"][1]}</>
            ) : (
              <><b className="text-fg">Uncommon faces:</b> portfolio-style portraits of women from smaller free galleries, and lesser-known performers and royals from the 1890s to the 1940s. Each credit links to the page that states the licence. Some old photos are public domain only in certain countries, so check that page before you publish or sell a study. These are real people, so don&apos;t use their likeness to advertise anything.</>
            )}
          </div>
        )}
        {values.q === "world-face" && (
          <div className="mt-5 rounded-xl border border-brand/25 bg-brand/5 px-4 py-3 text-sm text-muted">
            {lang === "hi" ? (
              <><b className="text-fg">{COLLECTION_NOTES_HI["world-face"][0]}</b> {COLLECTION_NOTES_HI["world-face"][1]}</>
            ) : (
              <><b className="text-fg">World faces:</b> portraits of actresses and models from many countries, from the 1910s to today. Each picture is public domain, Creative Commons or under the Pexels License, and its credit links to the source. Pictures are resized. If you share a study of a Creative Commons photo, name the photographer and the licence. These are real people, so don&apos;t use their likeness to advertise anything.</>
            )}
          </div>
        )}
        {values.q === "rare-archive" && (
          <div className="mt-5 rounded-xl border border-brand/25 bg-brand/5 px-4 py-3 text-sm text-muted">
            {lang === "hi" ? (
              <><b className="text-fg">{COLLECTION_NOTES_HI["rare-archive"][0]}</b> {COLLECTION_NOTES_HI["rare-archive"][1]}</>
            ) : (
              <><b className="text-fg">Rare archive:</b> photographs from the 1860s to the 1910s, held by libraries and museums and listed as public domain or without known restrictions. Each one links to a source record. Some surviving scans are small, so they suit gesture and value studies better than fine detail.</>
            )}
          </div>
        )}
        {values.q === "showpiece" && (
          <div className="mt-5 rounded-xl border border-amber/30 bg-amber/10 px-4 py-3 text-sm text-muted">
            {lang === "hi" ? (
              <><b className="text-fg">{COLLECTION_NOTES_HI["showpiece"][0]}</b> {COLLECTION_NOTES_HI["showpiece"][1]}</>
            ) : (
              <><b className="text-fg">Showpieces:</b> original AI-generated references with bold light and a strong silhouette, for drawings you want to finish and share. They do not show real people. If you post your work, say that the reference was AI-generated.</>
            )}
          </div>
        )}
        {values.q === "painted-pose" && (
          <div className="mt-5 rounded-xl border border-info/25 bg-info/5 px-4 py-3 text-sm text-muted">
            {lang === "hi" ? (
              <><b className="text-fg">{COLLECTION_NOTES_HI["painted-pose"][0]}</b> {COLLECTION_NOTES_HI["painted-pose"][1]}</>
            ) : (
              <><b className="text-fg">Painted poses:</b> original AI-generated portraits that borrow a pose, light or palette from painting. They do not show real people. Check costume and instrument details against real sources before you copy them.</>
            )}
          </div>
        )}

        {!Object.values(values).some(Boolean) && (
          <div className="mt-5 flex items-start gap-3 rounded-xl border border-brand/25 bg-brand/5 p-4 text-sm">
            <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-brand-ink" />
            <div className="space-y-1 text-muted">
              <p>
                <b className="text-fg">{w("newToDrawing")}</b> {w("pressWord")} <b className="text-fg">{w("startHere")}</b> {w("beginnerRest")}
              </p>
              <p>
                Read the basics in{" "}
                <Link href="/learn" className="font-semibold text-brand-ink underline">
                  Learn
                </Link>{" "}
                before you move on to the harder angles.
              </p>
            </div>
          </div>
        )}

        {(lighting || angle) && (
          <div className="mt-5 flex items-start gap-3 rounded-xl border border-amber/30 bg-amber/10 p-4 text-sm">
            <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-brand-ink" />
            <div className="space-y-1 text-muted">
              {lighting && (
                <p>
                  <b className="text-fg">{lighting.label} lighting:</b> {lighting.description}
                </p>
              )}
              {angle && (
                <p>
                  <b className="text-fg">{angle.label}:</b> {angle.description}
                </p>
              )}
            </div>
          </div>
        )}

        {rows.length > 0 ? (
          [true, false].map((ready) => {
            // Masonry fills one column at a time, so references without a picture need their own block to stay last.
            const group = rows.filter((r) => hasImageFile(r) === ready);
            return group.length > 0 ? (
              <section key={String(ready)} className={ready ? "mt-8" : "mt-12 border-t border-fg/10 pt-8"}>
                {!ready && (
                  <>
                    <h2 className="font-display text-2xl font-semibold">{w("waitingPictures")}</h2>
                    <p className="mt-1 text-muted">{w("noteA")} {group.length}{w("noteB")}</p>
                  </>
                )}
                <div className={ready ? "columns-2 gap-5 md:columns-3 xl:columns-4" : "mt-6 columns-2 gap-5 md:columns-3 xl:columns-4"}>
                  {group.map((r) => (
                    <RefCard key={r.id} r={r} favorite={favSet.has(r.id)} lang={lang === "hi" ? "hi" : "en"} />
                  ))}
                </div>
              </section>
            ) : null;
          })
        ) : (
          <div className="mt-12">
            <EmptyState title={w("noRefsMatch")}>
              <p>
                {w("tryRemoving")}{" "}
                <Link href="/upload" className="font-semibold text-brand-ink underline">
                  {w("uploadOwnRef")}
                </Link>
                .
              </p>
              {noAi && (
                <div className="mt-4 flex flex-col items-center gap-2">
                  <p>{w("aiHidden")}</p>
                  <AiSwitch on lang={lang === "hi" ? "hi" : "en"} />
                </div>
              )}
              <GalleryChips query={values.q || "portrait"} lang={lang === "hi" ? "hi" : "en"} className="mt-6 justify-center border-t border-fg/10 pt-5" />
            </EmptyState>
          </div>
        )}
      </div>
    </>
  );
}
