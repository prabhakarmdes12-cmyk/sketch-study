import Link from "next/link";
import { ArrowLeft, ArrowRight, Timer } from "lucide-react";
import { ArchiveFilters } from "@/components/ArchiveFilters";
import { EmptyState, PageHeader, RefCard } from "@/components/ui";
import { archiveFilters, archivePage, archiveQuery, archiveSize } from "@/lib/archive";
import type { Store } from "@/lib/store";
import type { ViewInput } from "./types";

const PER_PAGE = 40;

const SHORTCUTS: [string, string][] = [
  ["Japanese actors", "region=east-asia&q=actor"],
  ["Buddhist sculpture", "kind=sculpture&q=buddha"],
  ["Indian portraits", "region=south-asia&kind=painting"],
  ["Ancient heads", "region=ancient&shot=head-shoulders"],
  ["Women in profile", "angle=profile&gender=woman"],
  ["Men in three-quarter view", "angle=three-quarter&gender=man&shot=head-shoulders"],
  ["Older faces", "shot=head-shoulders&older=1"],
  ["Turned away", "angle=lost-profile"],
  ["Hands in the pose", "shot=half-body&hands=1"],
  ["Sculptures from several sides", "views=1"],
  ["Early photographs", "kind=photograph"],
  ["Chalk drawings", "kind=drawing&q=chalk"],
  ["Rembrandt", "q=rembrandt"],
  ["Hats", "shot=head-shoulders&q=hat"],
];

export async function ArchiveView(store: Store, { query: sp }: ViewInput) {
  const query = archiveQuery(sp);
  const values = archiveFilters(query);
  const { rows, total, page, pages } = archivePage(values, Math.floor(Number(sp.page)) || 1, PER_PAGE);
  const favorites = new Set(await store.getFavoriteIds());
  const address = (n: number) => {
    const next = new URLSearchParams(query);
    if (n > 1) next.set("page", String(n));
    return `/archive${next.size ? `?${next}` : ""}`;
  };

  return (
    <>
      <PageHeader
        eyebrow="Museum archive"
        title={
          <>
            Study from <span className="text-brand-ink">{archiveSize().toLocaleString("en")} museum works</span>
          </>
        }
        actions={
          total > 0 && (
            <Link href={`/practice?archive=1${query.size ? `&${query}` : ""}`} className="btn-primary min-h-12">
              <Timer className="h-4 w-4" /> Draw these against the clock
            </Link>
          )
        }
      >
        Portraits and figures from the National Gallery of Art in Washington, the Met in New York and the Cleveland Museum of Art. Filter by head angle, framing and region. All are human-made and open access, so you may share or sell what you draw from them. Open one to use the grid, value and colour tools.
      </PageHeader>

      <div className="mx-auto max-w-shell px-4 py-8 sm:px-6">
        <div className="mb-5 flex flex-wrap items-center gap-2">
          <span className="label me-1 mb-0">Start with</span>
          {SHORTCUTS.map(([label, q]) => {
            const here = archiveQuery(Object.fromEntries(new URLSearchParams(q))).toString() === query.toString();
            return (
              <Link key={q} href={here ? "/archive" : `/archive?${q}`} aria-current={here ? "true" : undefined} className={`chip px-3 py-1 text-sm pointer-coarse:min-h-11 ${here ? "border-brand bg-brand text-white" : "hover:border-brand-ink hover:text-brand-ink"}`}>
                {label}
              </Link>
            );
          })}
        </div>
        <ArchiveFilters values={values} total={total} />

        {rows.length > 0 ? (
          <div className="mt-8 columns-2 gap-5 md:columns-3 xl:columns-4">
            {rows.map((r) => (
              <RefCard key={r.id} r={r} favorite={favorites.has(r.id)} />
            ))}
          </div>
        ) : (
          <div className="mt-12">
            <EmptyState title="No works match">Remove a filter or try a broader word. The search reads titles, artists, materials and descriptions.</EmptyState>
          </div>
        )}

        {pages > 1 && (
          <nav aria-label="Pages" className="mt-8 flex items-center justify-center gap-4 text-sm">
            {page > 1 && (
              <Link href={address(page - 1)} className="btn-outline">
                <ArrowLeft className="h-4 w-4" /> Previous
              </Link>
            )}
            <span className="text-muted">
              Page {page} of {pages}
            </span>
            {page < pages && (
              <Link href={address(page + 1)} className="btn-outline">
                Next <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </nav>
        )}

        <p className="mx-auto mt-10 max-w-3xl text-center text-xs text-muted">
          Angle, framing and sitter come from each museum&apos;s own text and were sorted automatically, so a few will be wrong. The Met and Cleveland lists give titles only, so most of their works have no angle and appear when that filter is off. Nude, violent and childhood subjects are filtered out by the same text, and one may slip through. This site is not connected with or endorsed by any of these museums.
        </p>
      </div>
    </>
  );
}
