import { ExternalLink } from "lucide-react";
import { GALLERIES, galleryLink } from "@/lib/galleries";

/** A row of links that run the same search on free photo sites. */
export function GalleryChips({ query, className = "" }: { query: string; className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-2 text-sm ${className}`}>
      <span>Look for “{query}” on</span>
      {GALLERIES.filter((g) => g.kind === "photo" && g.search).map((g) => (
        <a key={g.name} href={galleryLink(g, query)} target="_blank" rel="noreferrer" className="chip hover:text-brand-ink">
          {g.name} <ExternalLink className="h-3 w-3" aria-label="(opens in a new tab)" />
        </a>
      ))}
    </div>
  );
}
