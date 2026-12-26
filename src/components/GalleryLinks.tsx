import { ExternalLink } from "lucide-react";
import { GALLERIES, galleryLink } from "@/lib/galleries";
import { studioWord } from "@/lib/studio-words";

/** A row of links that run the same search on free photo sites. */
export function GalleryChips({ query, className = "", lang = "en" }: { query: string; className?: string; lang?: "en" | "hi" }) {
  return (
    <div className={`flex flex-wrap items-center gap-2 text-sm ${className}`}>
      <span>{studioWord("lookFor", lang)} “{query}” {studioWord("lookForOn", lang)}</span>
      {GALLERIES.filter((g) => g.kind === "photo" && g.search).map((g) => (
        <a key={g.name} href={galleryLink(g, query)} target="_blank" rel="noreferrer" className="chip hover:text-brand-ink">
          {g.name} <ExternalLink className="h-3 w-3" aria-label="(opens in a new tab)" />
        </a>
      ))}
    </div>
  );
}
