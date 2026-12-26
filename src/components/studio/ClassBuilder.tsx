"use client";

import { studioWord, type StudioWordKey } from "@/lib/studio-words";
import { optionText, intervalText } from "@/lib/taxonomy-hi";
import { useState } from "react";
import { ArrowDown, ArrowUp, Coffee, Plus, Trash2 } from "lucide-react";
import { CLASS_PHASES, formatDuration, presetTotalSeconds, type ClassPreset, type Segment } from "@/lib/taxonomy";
import { saveRequest } from "@/lib/browser-store";

type Row = Segment & { key: number };
export type ClassDraft = { id?: number; label: string; description: string; segments: Segment[] };

const TIMES = [15, 30, 45, 60, 90, 120, 180, 300, 600, 900, 1200, 1500, 1800, 2700, 3600];
const timeLabel = (s: number) => (s < 60 ? `${s} sec` : s === 90 ? "1½ min" : `${s / 60} min`);

export const NEW_CLASS: ClassDraft = {
  label: "",
  description: "",
  segments: [
    { phase: "warmup", count: 5, seconds: 60, tip: "Tilt and silhouette only." },
    { phase: "main", count: 1, seconds: 1200, tip: "Proportions first, then values." },
    { phase: "cooldown", count: 2, seconds: 120, tip: "Loose gestures. No corrections." },
  ],
};

/** Builds a warm-up → main study → cool-down class and saves it. */
export function ClassBuilder({ draft, onSaved, onCancel, lang = "en" }: { draft: ClassDraft; onSaved: (preset: ClassPreset) => void; onCancel: () => void; lang?: "en" | "hi" }) {
  const w = (key: StudioWordKey) => studioWord(key, lang);
  const [label, setLabel] = useState(draft.label);
  const [description, setDescription] = useState(draft.description);
  const [rows, setRows] = useState<Row[]>(() => draft.segments.map((s, key) => ({ ...s, key })));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const patch = (key: number, change: Partial<Segment>) => setRows((rs) => rs.map((r) => (r.key === key ? { ...r, ...change } : r)));
  const add = (s: Segment) => setRows((rs) => [...rs, { ...s, key: Math.max(-1, ...rs.map((r) => r.key)) + 1 }]);
  const move = (i: number, by: number) =>
    setRows((rs) => {
      const next = [...rs];
      [next[i], next[i + by]] = [next[i + by], next[i]];
      return next;
    });

  async function save() {
    setBusy(true);
    setError("");
    try {
      const res = await saveRequest("/api/presets", {
        method: draft.id ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: draft.id, label, description, segments: rows.map(({ key: _key, ...s }) => s) }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string; preset?: { id: number; label: string; description: string; segments: Segment[] } };
      if (!res.ok || !data.preset) throw new Error(data.error ?? "We couldn’t save this class because the server did not respond. Check your connection and save again.");
      onSaved({ ...data.preset, id: `custom-${data.preset.id}` });
    } catch (err) {
      setError(err instanceof Error ? err.message : "We couldn’t save this class because the server did not respond. Check your connection and save again.");
      setBusy(false);
    }
  }

  const iconBtn = "rounded-lg p-2 text-muted hover:bg-fg/5 hover:text-fg disabled:opacity-25 pointer-coarse:p-3";
  const total = presetTotalSeconds({ segments: rows });

  return (
    <div className="mt-4 rounded-2xl border border-brand/30 bg-brand/5 p-4" data-testid="class-builder">
      <div className="grid gap-3 sm:grid-cols-2">
        <label>
          <span className="label">{w("className")}</span>
          <input className="field-sm" value={label} maxLength={80} placeholder={w("classNamePlaceholder")} onChange={(e) => setLabel(e.target.value)} />
        </label>
        <label>
          <span className="label">{w("goal")}</span>
          <input className="field-sm" value={description} maxLength={200} placeholder={w("goalPlaceholder")} onChange={(e) => setDescription(e.target.value)} />
        </label>
      </div>
      <ol className="mt-4 space-y-2">
        {rows.map((r, i) => (
          <li key={r.key} className="flex flex-wrap items-center gap-2 rounded-xl border border-fg/10 bg-surface p-2">
            {r.kind === "break" ? (
              <span className="flex w-28 items-center gap-1.5 px-2 text-sm font-medium">
                <Coffee className="h-4 w-4 text-brand-ink" /> Break
              </span>
            ) : (
              <>
                <select aria-label={`${w("block")} ${i + 1} ${w("blockPhase")}`} className="field-sm w-32" value={r.phase ?? "main"} onChange={(e) => patch(r.key, { phase: e.target.value as Segment["phase"] })}>
                  {CLASS_PHASES.map((p) => (
                    <option key={p.value} value={p.value}>
                      {optionText("phase", p.value, p.label, lang)}
                    </option>
                  ))}
                </select>
                <input
                  aria-label={`${w("block")} ${i + 1} ${w("blockPoses")}`}
                  type="number"
                  min={1}
                  max={50}
                  className="field-sm w-16"
                  value={r.count ?? 1}
                  onChange={(e) => patch(r.key, { count: Math.min(50, Math.max(1, Math.round(Number(e.target.value)) || 1)) })}
                />
                <span className="text-sm text-muted">×</span>
              </>
            )}
            <select aria-label={`${w("block")} ${i + 1} ${w("blockTime")}`} className="field-sm w-24" value={r.seconds} onChange={(e) => patch(r.key, { seconds: Number(e.target.value) })}>
              {[...new Set([...TIMES, r.seconds])]
                .sort((a, b) => a - b)
                .map((s) => (
                  <option key={s} value={s}>
                    {timeLabel(s)}
                  </option>
                ))}
            </select>
            {r.kind !== "break" && (
              <select aria-label={`${w("block")} ${i + 1} ${w("blockView")}`} className="field-sm w-28" value={r.view ?? ""} onChange={(e) => patch(r.key, { view: (e.target.value || undefined) as Segment["view"] })}>
                <option value="">{w("fullColor")}</option>
                <option value="gray">{w("grayscaleOpt")}</option>
                <option value="values3">{w("threeValues")}</option>
              </select>
            )}
            <input aria-label={`${w("block")} ${i + 1} ${w("blockTip")}`} className="field-sm min-w-40 flex-1" maxLength={200} placeholder={w("tipPlaceholder")} value={r.tip ?? ""} onChange={(e) => patch(r.key, { tip: e.target.value })} />
            <div className="flex">
              <button type="button" className={iconBtn} disabled={i === 0} onClick={() => move(i, -1)} aria-label={`${w("moveUp")} ${w("block")} ${i + 1}`}>
                <ArrowUp className="h-4 w-4" />
              </button>
              <button type="button" className={iconBtn} disabled={i === rows.length - 1} onClick={() => move(i, 1)} aria-label={`${w("moveDown")} ${w("block")} ${i + 1}`}>
                <ArrowDown className="h-4 w-4" />
              </button>
              <button type="button" className={iconBtn} disabled={rows.length === 1} onClick={() => setRows((rs) => rs.filter((x) => x.key !== r.key))} aria-label={`${w("removeBlock")} ${w("block")} ${i + 1}`}>
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" className="tool-btn" disabled={rows.length >= 20} onClick={() => add({ phase: rows.at(-1)?.phase ?? "main", count: 1, seconds: 300 })}>
          <Plus className="h-3.5 w-3.5" /> {w("drawingBlock")}
        </button>
        <button type="button" className="tool-btn" disabled={rows.length >= 20} onClick={() => add({ kind: "break", seconds: 300 })}>
          <Coffee className="h-3.5 w-3.5" /> Break
        </button>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button type="button" className="btn-primary" disabled={busy || !label.trim()} onClick={() => void save()}>
          {busy ? w("saving") : draft.id ? w("saveChanges") : w("saveClass")}
        </button>
        <button type="button" className="btn-ghost" onClick={onCancel}>
          {w("cancel")}
        </button>
        <span className="ms-auto text-sm text-muted">Total {formatDuration(total)}</span>
      </div>
      {error && (
        <p role="alert" className="mt-2 text-sm text-error">
          {error}
        </p>
      )}
    </div>
  );
}
