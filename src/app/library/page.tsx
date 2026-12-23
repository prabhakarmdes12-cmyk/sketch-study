import Link from "next/link";
import type { Metadata } from "next";
import { Lightbulb, Plus } from "lucide-react";
import { LibraryFilters, type FilterValues } from "@/components/client-bits";
import { EmptyState, PageHeader, RefCard } from "@/components/ui";
import { getFavoriteIds, listRefs } from "@/lib/data";
import { ANGLES, CATEGORIES, DIFFICULTIES, GENDERS, LIGHTINGS, MEDIUMS, SHOTS, isOption, type Option } from "@/lib/taxonomy";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Reference library" };

type SP = Promise<Record<string, string | string[] | undefined>>;

const COLLECTIONS: [string, string][] = [
  ["Pencil & wash editions", "interpreted-ai-study"],
  ["Soft-light atelier", "soft-light-atelier"],
  ["Body types", "body-type"],
  ["Face types", "face-type"],
  ["Fashion poses", "fashion-portfolio"],
  ["Screen icons", "screen-icon"],
  ["Expressions", "expression"],
  ["Natural light", "natural-light-study"],
  ["Travel portraits", "travel-portrait"],
  ["Russian masters", "russian-masters"],
  ["Indian masters", "indian-masters"],
  ["Public domain", "public-domain"],
  ["Monochrome", "monochrome"],
];

export default async function LibraryPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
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
    q: get("q").slice(0, 60),
    favorites: get("favorites") === "1" ? "1" : "",
    sort: ["newest", "difficulty"].includes(get("sort")) ? get("sort") : "",
  };

  const [rows, favIds] = await Promise.all([
    listRefs({ ...values, favorites: values.favorites === "1" }),
    getFavoriteIds(),
  ]);
  const favSet = new Set(favIds);
  const lighting = LIGHTINGS.find((l) => l.value === values.lighting);
  const angle = ANGLES.find((a) => a.value === values.angle);

  return (
    <>
      <PageHeader
        eyebrow="Reference library"
        title={
          <>
            Faces &amp; figures <span className="text-sienna italic">to study</span>
          </>
        }
        actions={
          <Link href="/upload" className="btn-outline">
            <Plus className="h-4 w-4" /> Add your own reference
          </Link>
        }
      >
        Portrait, figure and hand references tagged by angle, lighting pattern and difficulty. Each one opens in a study workspace with value filters, proportion guides and watercolor mixes.
      </PageHeader>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="mb-5 flex flex-wrap items-center gap-2">
          <span className="label mb-0 mr-1">Collections</span>
          {COLLECTIONS.map(([label, q]) => (
            <Link
              key={q}
              href={values.q === q ? "/library" : `/library?q=${q}`}
              className={`chip px-3 py-1 text-sm hover:border-sienna hover:text-sienna ${values.q === q ? "border-sienna bg-sienna text-white hover:text-white" : ""}`}
            >
              {label}
            </Link>
          ))}
        </div>
        <LibraryFilters values={values} total={rows.length} />

        {values.q === "soft-light-atelier" && (
          <div className="mt-5 rounded-2xl border border-sienna/25 bg-sienna/5 px-4 py-3 text-sm text-graphite">
            <b className="text-ink">Soft-light atelier:</b> twelve face and half-figure studies cropped and gently colour-graded from Pexels-licensed photographs. Each reference credits its photographer and links to the original. These are edited stock photos, not AI-generated portraits or images from premium photography studios.
          </div>
        )}
        {values.q === "interpreted-ai-study" && (
          <div className="mt-5 rounded-2xl border border-ultramarine/25 bg-ultramarine/5 px-4 py-3 text-sm text-graphite">
            <b className="text-ink">Pencil &amp; wash editions:</b> eight digitally rendered tonal interpretations of earlier AI-generated Graphite &amp; Wash references. Each edition links to its original so you can compare value, colour and edges. The image-generation tool was unavailable for new images in this session.
          </div>
        )}

        {(lighting || angle) && (
          <div className="mt-5 flex items-start gap-3 rounded-2xl border border-ochre/30 bg-ochre/10 p-4 text-sm">
            <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-sienna" />
            <div className="space-y-1 text-graphite">
              {lighting && (
                <p>
                  <b className="text-ink">{lighting.label} lighting:</b> {lighting.description}
                </p>
              )}
              {angle && (
                <p>
                  <b className="text-ink">{angle.label}:</b> {angle.description}
                </p>
              )}
            </div>
          </div>
        )}

        {rows.length > 0 ? (
          <div className="mt-8 columns-2 gap-5 md:columns-3 xl:columns-4">
            {rows.map((r) => (
              <RefCard key={r.id} r={r} favorite={favSet.has(r.id)} />
            ))}
          </div>
        ) : (
          <div className="mt-12">
            <EmptyState title="No references match these filters">
              Try removing a filter, or{" "}
              <Link href="/upload" className="font-semibold text-sienna underline">
                upload your own reference
              </Link>
              .
            </EmptyState>
          </div>
        )}
      </div>
    </>
  );
}
