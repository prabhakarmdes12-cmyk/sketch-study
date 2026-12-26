"use client";

import { studioWord, type StudioWordKey } from "@/lib/studio-words";
import { useState } from "react";
import { CircleAlert, CircleCheck, Download, Loader2, Upload } from "lucide-react";
import { makeBackup, restoreBackup, type RestoreResult } from "@/lib/browser-store";

const WORDS: [keyof RestoreResult, string, string][] = [
  ["studies", "study", "studies"],
  ["refs", "uploaded reference", "uploaded references"],
  ["sessions", "timed session", "timed sessions"],
  ["presets", "class", "classes"],
  ["favorites", "favorite", "favorites"],
];

function summary(added: RestoreResult): string {
  const parts = WORDS.filter(([key]) => added[key] > 0).map(([key, one, many]) => `${added[key]} ${added[key] === 1 ? one : many}`);
  if (!parts.length) return "Everything in this backup is already here. Nothing was changed.";
  return `Added ${new Intl.ListFormat("en").format(parts)}. Your other work was left as it was.`;
}

/** Saves the journal in this browser as one file, and brings such a file back. */
export function JournalBackup({ lang = "en" }: { lang?: "en" | "hi" } = {}) {
  const w = (key: StudioWordKey) => studioWord(key, lang);
  const [busy, setBusy] = useState<"save" | "restore" | null>(null);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  async function run(kind: "save" | "restore", work: () => Promise<string>) {
    setBusy(kind);
    setMessage(null);
    try {
      setMessage({ ok: true, text: await work() });
    } catch (err) {
      const text = err instanceof Error && err.constructor === Error ? err.message : kind === "save" ? w("backupSaveError") : w("backupRestoreError");
      setMessage({ ok: false, text });
    }
    setBusy(null);
  }

  async function save() {
    const { file, missing, empty } = await makeBackup();
    if (empty) return "There is nothing to back up yet. Log a study or add a favorite first.";
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    const now = new Date();
    link.download = `graphite-and-wash-journal-${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}.json`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
    const lost = missing ? ` ${missing} ${missing === 1 ? "picture was" : "pictures were"} missing from this browser and could not be included.` : "";
    return `Your backup is in your downloads. Keep a copy somewhere other than this device.${lost}`;
  }

  return (
    <div className="mt-4">
      <div className="flex flex-wrap gap-2">
        <button type="button" className="btn-primary" disabled={busy !== null} onClick={() => void run("save", save)}>
          {busy === "save" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />} {w("downloadJournal")}
        </button>
        <label className={`btn-outline cursor-pointer focus-within:ring-2 focus-within:ring-brand ${busy ? "pointer-events-none opacity-50" : ""}`}>
          {busy === "restore" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />} {w("restoreBackup")}
          <input
            type="file"
            accept=".json,application/json"
            className="sr-only"
            disabled={busy !== null}
            onChange={(e) => {
              const file = e.target.files?.[0];
              e.target.value = "";
              if (file) void run("restore", async () => summary(await restoreBackup(file)));
            }}
          />
        </label>
      </div>
      <div aria-live="polite">
        {message && (
          <p className="mt-3 flex items-start gap-2 text-sm text-fg">
            {message.ok ? <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-success" /> : <CircleAlert className="mt-0.5 h-4 w-4 shrink-0 text-error" />} {message.text}
          </p>
        )}
      </div>
    </div>
  );
}
