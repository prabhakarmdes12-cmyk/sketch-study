"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { downloadStudyCard, paletteFrom, type StudyCard } from "@/lib/study-card";
import type { RubricKey } from "@/lib/rubric";

type Props = {
  title: string;
  referenceSrc: string;
  drawingSrc?: string;
  medium: string;
  studyType: string;
  durationSec: number;
  rubric: Partial<Record<RubricKey, number>>;
  /** ISO date string, so the prop serialises cleanly from the server. */
  createdAt: string;
  label: string;
  busyLabel: string;
  failedText: string;
  className?: string;
  /** Palette already known (the workspace has it). When absent, it is read from the reference picture. */
  palette?: string[];
};

/** One click: builds the study card in the browser and downloads it as a PNG. */
export function StudyCardButton({ palette, label, busyLabel, failedText, className, createdAt, ...card }: Props) {
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  async function go() {
    setBusy(true);
    setFailed(false);
    try {
      const colours = palette ?? (await paletteFrom(card.referenceSrc));
      const data: StudyCard = { ...card, palette: colours, date: new Date(createdAt) };
      const slug = card.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "study";
      await downloadStudyCard(data, `study-card-${slug}.png`);
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className={className}>
      <button type="button" onClick={() => void go()} disabled={busy} className="btn-ghost min-h-11 w-full justify-center">
        <Download className="h-4 w-4" /> {busy ? busyLabel : label}
      </button>
      {failed && (
        <p role="alert" className="mt-2 text-xs text-error">
          {failedText}
        </p>
      )}
    </div>
  );
}
