"use client";

import { startTransition, useEffect, useEffectEvent, useState, useSyncExternalStore, type ReactNode } from "react";
import { PageSkeleton } from "@/components/Skeleton";
import type { BrowserSnapshot } from "@/lib/browser-data";
import { exportStudio, readStudio, subscribeToStudio } from "@/lib/browser-store";
import type { ViewInput } from "@/views/types";

/**
 * Wraps a page when there is no database. `children` is the page as the server knows it, with no
 * saved work. If this browser has some, `render` rebuilds the page with it, and again after each save.
 */
export function BrowserPage({
  input,
  render,
  waits,
  onlyHere,
  children,
}: {
  input: ViewInput;
  render: (input: ViewInput, snapshot: BrowserSnapshot) => Promise<ReactNode>;
  /** Show a placeholder, not the page without saved work, while that work loads. */
  waits: boolean;
  /** The server has nothing at this address, but this browser might. */
  onlyHere: boolean;
  children: ReactNode;
}) {
  // Undefined until the browser takes over from the server's HTML; null when nothing is saved.
  const saved = useSyncExternalStore<string | null | undefined>(subscribeToStudio, readStudio, () => undefined);
  const [atStart, setAtStart] = useState<string | null | undefined>(undefined);
  if (atStart === undefined && saved !== undefined) setAtStart(saved);
  const [page, setPage] = useState<{ address: string; node: ReactNode } | null>(null);
  const [failed, setFailed] = useState(false);
  const address = JSON.stringify(input);

  const load = useEffectEvent(async () => render(input, await exportStudio()));
  useEffect(() => {
    if (typeof saved !== "string") return;
    let current = true;
    load().then(
      (node) => {
        if (current)
          startTransition(() => {
            setPage({ address, node });
            setFailed(false);
          });
      },
      () => {
        if (current) setFailed(true);
      },
    );
    return () => {
      current = false;
    };
  }, [saved, address]);

  const ready = page?.address === address;
  // The first save on an open page must not swap that page for a placeholder.
  const waiting = !ready && !failed && (saved === undefined ? onlyHere : waits && saved !== null && atStart !== null);

  return (
    <>
      {failed && (
        <div role="alert" className="border-b border-error/25 bg-error/5 px-4 py-3 text-center text-sm">
          We couldn’t show your saved work. It is still in this browser.{" "}
          <button type="button" className="font-semibold text-brand-ink underline" onClick={() => location.reload()}>
            Reload the page
          </button>
        </div>
      )}
      {waiting ? <PageSkeleton label="Loading your saved work" /> : ready ? page.node : children}
    </>
  );
}
