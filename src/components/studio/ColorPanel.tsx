"use client";

import { memo } from "react";
import { Pipette } from "lucide-react";
import { PIGMENTS, analyzeColor, grayHex } from "@/lib/colors";

const ColorRow = memo(function ColorRow({ hex }: { hex: string }) {
  const a = analyzeColor(hex);
  return (
    <li className="flex gap-3 rounded-xl border border-fg/10 bg-surface p-2.5">
      <div className="flex shrink-0 flex-col gap-1">
        <span className="h-10 w-10 rounded-lg ring-1 ring-fg/10" style={{ background: hex }} />
        <span className="h-3 w-10 rounded ring-1 ring-fg/10" style={{ background: grayHex(hex) }} title="Value (grayscale)" />
      </div>
      <div className="min-w-0 flex-1 text-xs">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono font-semibold">{hex}</span>
          <span className="chip capitalize">{a.temperature}</span>
        </div>
        <p className="mt-0.5 text-muted">
          Value {a.valueStep}/9 · Pencil <b className="text-fg">{a.grade}</b> · <span title={a.consistency.note}>{a.consistency.label}</span>
        </p>
        <p className="mt-1 font-semibold text-fg">{a.recipe.name}</p>
        {a.recipe.pigments.length > 0 && (
          <div className="mt-1 flex flex-wrap gap-1">
            {a.recipe.pigments.map((p) => (
              <span key={p} className="inline-flex items-center gap-1 rounded-full bg-surface-2 px-1.5 py-0.5 text-xs">
                <span className="h-2 w-2 rounded-full" style={{ background: PIGMENTS[p]?.hex ?? "#999" }} />
                {p}
              </span>
            ))}
          </div>
        )}
        <p className="mt-1 text-muted">{a.recipe.note}</p>
      </div>
    </li>
  );
});

export const ColorPanel = memo(function ColorPanel({
  picker,
  setPicker,
  picked,
  setPicked,
  palette,
}: {
  picker: boolean;
  setPicker: (update: (v: boolean) => boolean) => void;
  picked: string[];
  setPicked: (next: string[]) => void;
  palette: string[];
}) {
  return (
    <div className="space-y-5">
      <section>
        <div className="mb-2 flex items-center justify-between">
          <p className="label mb-0">Eyedropper samples</p>
          <button type="button" className={`tool-btn ${picker ? "tool-btn-on" : ""}`} onClick={() => setPicker((p) => !p)}>
            <Pipette className="h-3.5 w-3.5" /> {picker ? "Picking…" : "Pick"}
          </button>
        </div>
        {picked.length === 0 ? (
          <p className="rounded-xl bg-surface-2/70 p-3 text-xs text-muted">
            Turn on the eyedropper and tap any spot (a cheek, a shadow, a jewel) to get its value, pencil grade and a watercolor mix.
          </p>
        ) : (
          <ul className="space-y-2">
            {picked.map((h, i) => (
              <ColorRow key={`${h}-${i}`} hex={h} />
            ))}
            <li>
              <button type="button" className="text-xs text-muted underline" onClick={() => setPicked([])}>
                Clear samples
              </button>
            </li>
          </ul>
        )}
      </section>
      <section>
        <p className="label">Image palette · light → dark</p>
        <div className="mb-2 flex h-6 overflow-hidden rounded-lg ring-1 ring-fg/10">
          {palette.map((c, i) => (
            <span key={`${c}-v-${i}`} className="flex-1" style={{ background: grayHex(c) }} title={`Value of ${c}`} />
          ))}
        </div>
        <ul className="max-h-[46vh] space-y-2 overflow-y-auto pe-1">
          {palette.map((c, i) => (
            <ColorRow key={`${c}-${i}`} hex={c} />
          ))}
        </ul>
        <p className="mt-2 text-xs text-muted">
          Mixes are starting points from a split-primary portrait palette. Keep to three pigments or fewer per mix, and test on scrap paper.
        </p>
      </section>
    </div>
  );
});
