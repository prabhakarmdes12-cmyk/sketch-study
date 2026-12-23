"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Search, X } from "lucide-react";
import { ARCHIVE_KINDS, ARCHIVE_PERIODS, ARCHIVE_REGIONS, MUSEUMS } from "@/lib/archive-types";
import { ANGLES, GENDERS, SHOTS } from "@/lib/taxonomy";

type Values = Record<string, string | undefined>;

const SELECTS = [
  { key: "angle", label: "Head angle", options: ANGLES.filter((a) => a.value !== "multi") },
  { key: "shot", label: "Framing", options: SHOTS.filter((s) => ["head-shoulders", "half-body", "full-body"].includes(s.value)) },
  { key: "gender", label: "Sitter", options: GENDERS },
  { key: "kind", label: "Made as", options: ARCHIVE_KINDS },
  { key: "region", label: "Region", options: ARCHIVE_REGIONS },
  { key: "period", label: "Period", options: ARCHIVE_PERIODS },
  { key: "museum", label: "Museum", options: MUSEUMS },
];
const SWITCHES = [
  { key: "hands", label: "Hands mentioned" },
  { key: "older", label: "Older sitters" },
  { key: "views", label: "Several sides" },
];

export function ArchiveFilters({ values, total }: { values: Values; total: number }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [q, setQ] = useState(values.q ?? "");
  // A shortcut or the back button changes the search from outside this box.
  const [seen, setSeen] = useState(values.q ?? "");
  if (seen !== (values.q ?? "")) {
    setSeen(values.q ?? "");
    setQ(values.q ?? "");
  }

  const push = (patch: Values) => {
    const next = new URLSearchParams();
    for (const [k, v] of Object.entries({ ...values, ...patch })) if (v) next.set(k, v);
    startTransition(() => router.push(`/archive${next.size ? `?${next}` : ""}`, { scroll: false }));
  };

  return (
    <div className="card grid gap-3 p-4">
      <form
        role="search"
        className="relative"
        onSubmit={(e) => {
          e.preventDefault();
          push({ q: q.trim() });
        }}
      >
        <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        <input value={q} onChange={(e) => setQ(e.target.value)} type="search" enterKeyHint="search" aria-label="Search the museum archive" placeholder="Try Rembrandt, red chalk, turban, kabuki or lute" className="field-sm ps-9" />
      </form>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
        {SELECTS.map((s) => (
          <select key={s.key} aria-label={s.label} value={values[s.key] ?? ""} onChange={(e) => push({ [s.key]: e.target.value })} className="field-sm">
            <option value="">{s.label}: any</option>
            {s.options.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {SWITCHES.map((s) => (
          <button key={s.key} type="button" aria-pressed={Boolean(values[s.key])} onClick={() => push({ [s.key]: values[s.key] ? "" : "1" })} className={`tool-btn rounded-full px-3 py-1.5 text-sm ${values[s.key] ? "tool-btn-on" : ""}`}>
            {s.label}
          </button>
        ))}
        {Object.values(values).some(Boolean) && (
          <button type="button" onClick={() => startTransition(() => router.push("/archive", { scroll: false }))} className="btn-ghost text-sm">
            <X className="h-4 w-4" /> Clear filters
          </button>
        )}
        <span role="status" aria-busy={pending} className={`ms-auto text-sm text-muted ${pending ? "opacity-60" : ""}`}>
          {pending ? "Updating…" : `${total.toLocaleString("en")} work${total === 1 ? "" : "s"}`}
        </span>
      </div>
    </div>
  );
}
