"use client";

import { useState } from "react";
import { Check, ClipboardCopy } from "lucide-react";
import { WORDS, type Lang } from "@/lib/i18n";

/** Ready-made words to copy. [Square brackets] mark the parts to fill in. Agreements, quotes and bills, which have several parts, are not read aloud. */
export function CopyText({ label, text, lang = "en" }: { label: string; text: string; lang?: Lang }) {
  const [state, setState] = useState<"" | "copied" | "failed">("");
  const t = WORDS[lang].copy;
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("failed");
    }
    setTimeout(() => setState(""), 2500);
  }
  return (
    <figure className="card mt-4 overflow-hidden">
      <figcaption className="flex items-center justify-between gap-3 border-b border-fg/10 bg-surface-2 px-4 py-2 text-sm font-semibold text-fg">
        {label}
        <button type="button" onClick={() => void copy()} className="tool-btn shrink-0" aria-label={`${t.copy}: ${label}`}>
          {state === "copied" ? <Check className="h-4 w-4" /> : <ClipboardCopy className="h-4 w-4" />}
          <span aria-live="polite">{state === "copied" ? t.copied : state === "failed" ? t.failed : t.copy}</span>
        </button>
      </figcaption>
      <blockquote data-silent={text.includes("\n\n") ? "" : undefined} className="px-4 py-3 text-sm leading-relaxed whitespace-pre-line text-fg">
        {text.split(/(\[[^\]]+\])/).map((part, i) => (part.startsWith("[") ? <mark key={i} className="rounded bg-amber/20 px-0.5 text-fg">{part}</mark> : part))}
      </blockquote>
    </figure>
  );
}
