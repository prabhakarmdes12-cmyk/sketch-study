"use client";

import { useEffect, useRef } from "react";
import { studioWord } from "@/lib/studio-words";

/** Asks before something is deleted. The native modal traps focus and closes on Esc. */
export function ConfirmDialog({
  title,
  body,
  action,
  busy = false,
  error,
  onConfirm,
  onClose,
  lang = "en",
}: {
  title: string;
  body: string;
  /** The verb on the button, such as "Delete class". */
  action: string;
  busy?: boolean;
  error?: string;
  onConfirm: () => void;
  onClose: () => void;
  lang?: "en" | "hi";
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    d?.showModal();
    return () => d?.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault();
        if (!busy) onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget && !busy) onClose();
      }}
      className="m-auto w-[min(92vw,420px)] rounded-xl border border-fg/10 bg-surface p-0 text-start text-fg shadow-2xl backdrop:bg-black/60"
    >
      <div className="p-6">
        <h2 className="font-display text-xl">{title}</h2>
        <p className="mt-2 text-sm text-muted">{body}</p>
        {error && (
          <p role="alert" className="notice-error mt-4">
            {error}
          </p>
        )}
        <div className="mt-6 flex flex-wrap justify-end gap-2">
          <button type="button" className="btn-outline" onClick={onClose} disabled={busy}>
            {studioWord("keepIt", lang)}
          </button>
          <button type="button" className="btn-danger" onClick={onConfirm} disabled={busy}>
            {busy ? studioWord("deleting", lang) : action}
          </button>
        </div>
      </div>
    </dialog>
  );
}
