"use client";

import { useState } from "react";
import { ExternalLink, Search, X } from "lucide-react";
import { GALLERIES, TOPICS, galleryLink, type Gallery } from "@/lib/galleries";

const GROUPS = [
  { kind: "photo", title: "Photographs", text: "People today, in modern light and clothes." },
  { kind: "art", title: "Museums and archives", text: "Paintings, drawings and historic photographs to copy." },
] as const;

/** One search, opened in whichever free gallery you pick. Nothing is fetched from those sites here. */
export function GalleryFinder() {
  const [topic, setTopic] = useState<string | null>("Profile");
  const [own, setOwn] = useState("");
  const chosen = TOPICS.find((t) => t.label === topic);
  const words = (g: Gallery) => own.trim() || chosen?.[g.short ? "short" : g.kind] || "";

  return (
    <div className="space-y-6">
      <div className="card p-5">
        <label htmlFor="gallery-words" className="label">What do you want to draw?</label>
        <div className="relative max-w-xl">
          <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input id="gallery-words" className="field ps-9 pe-11" value={own} onChange={(e) => setOwn(e.target.value)} maxLength={80} placeholder="Your own words, or pick a topic below" />
          {own && (
            <button type="button" onClick={() => setOwn("")} aria-label="Clear your words" className="absolute end-1 top-1/2 -translate-y-1/2 p-2.5 text-muted hover:text-fg">
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Topics">
          {TOPICS.map((t) => {
            const on = !own.trim() && t.label === topic;
            return (
              <button
                key={t.label}
                type="button"
                aria-pressed={on}
                className={`tool-btn rounded-full px-3.5 py-2 text-sm ${on ? "tool-btn-on" : ""}`}
                onClick={() => {
                  setOwn("");
                  setTopic(on ? null : t.label);
                }}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </div>
      {GROUPS.map((group) => (
        <div key={group.kind}>
          <h3 className="font-display text-xl">{group.title}</h3>
          <p className="mt-1 text-sm text-muted">{group.text}</p>
          <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {GALLERIES.filter((g) => g.kind === group.kind).map((g) => {
              const text = g.search ? words(g) : "";
              return (
                <article key={g.name} className="card flex flex-col p-5">
                  <p className="eyebrow">{g.licence}</p>
                  <h4 className="mt-2 font-display text-lg">{g.name}</h4>
                  <p className="mt-2 flex-1 text-sm text-muted">{g.note}</p>
                  <a href={galleryLink(g, text)} target="_blank" rel="noreferrer" className="mt-4 text-sm font-semibold text-brand-ink hover:underline pointer-coarse:py-2">
                    {text ? `Search for “${text}”` : `Open ${g.name}`} <ExternalLink className="inline h-3.5 w-3.5" aria-label="(opens in a new tab)" />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
