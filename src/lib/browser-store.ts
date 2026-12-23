"use client";

import { FIRST_BROWSER_ID, type BrowserChange, type BrowserData, type BrowserSnapshot } from "./browser-data";

// Saved work for a studio without a database: records in localStorage, pictures in IndexedDB.

const KEY = "gw-studio";
const FULL = "This browser couldn’t store it. Its storage is full, or it blocks site data. Free some space or allow site data, then try again.";

type Stored = BrowserData & { nextId: number };

// ---------- Records ----------

const listeners = new Set<() => void>();

/** For useSyncExternalStore. Also hears changes made in other tabs. */
export function subscribeToStudio(listener: () => void): () => void {
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY || e.key === null) listener();
  };
  listeners.add(listener);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/** The raw saved text, which doubles as a version stamp. Null when nothing was ever saved here. */
export function readStudio(): string | null {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

function load(): Stored {
  let raw: Partial<Stored> = {};
  try {
    raw = (JSON.parse(readStudio() ?? "{}") ?? {}) as Partial<Stored>;
  } catch {
    // Unreadable text is treated as empty.
  }
  const list = <T>(v: T[] | undefined): T[] => (Array.isArray(v) ? v.filter((row) => row && typeof row === "object") : []);
  return {
    nextId: Math.max(FIRST_BROWSER_ID, Number(raw.nextId) || 0),
    refs: list(raw.refs),
    studies: list(raw.studies),
    favorites: list(raw.favorites),
    sessions: list(raw.sessions),
    presets: list(raw.presets),
  };
}

/** Reads, changes and writes in one synchronous step, so two tabs can't overwrite each other. */
function update<T>(change: (data: Stored) => T): T {
  const data = load();
  const result = change(data);
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    throw new Error(FULL);
  }
  for (const listener of listeners) listener();
  return result;
}

// ---------- Pictures ----------

function withImages<T>(mode: IDBTransactionMode, run: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    const open = indexedDB.open(KEY, 1);
    open.onupgradeneeded = () => open.result.createObjectStore("images", { autoIncrement: true });
    open.onerror = () => reject(open.error);
    open.onsuccess = () => {
      const db = open.result;
      const tx = db.transaction("images", mode);
      const request = run(tx.objectStore("images"));
      tx.oncomplete = () => {
        db.close();
        resolve(request.result);
      };
      tx.onabort = tx.onerror = () => {
        db.close();
        reject(tx.error);
      };
    };
  });
}

/** Addresses of stored pictures, made once and valid until the page is closed. */
const urls = new Map<number, string>();

async function storeImage(dataUrl: string): Promise<number> {
  const blob = await (await fetch(dataUrl)).blob();
  const id = await withImages("readwrite", (s) => s.add(blob)).catch(() => {
    throw new Error(FULL);
  });
  // Asks the browser not to clear this site first when the device runs low on space.
  void navigator.storage?.persist?.().catch(() => false);
  return Number(id);
}

async function dropImage(id: number | null | undefined) {
  if (!id) return;
  const url = urls.get(id);
  if (url) URL.revokeObjectURL(url);
  urls.delete(id);
  await withImages("readwrite", (s) => s.delete(id)).catch(() => {});
}

/** Stores the picture first, then the record that points to it. Neither stays without the other. */
async function withStoredImage<T>(image: string | null, write: (imageId: number | null) => T): Promise<T> {
  const imageId = image ? await storeImage(image) : null;
  try {
    return write(imageId);
  } catch (err) {
    await dropImage(imageId);
    throw err;
  }
}

/** Everything saved here, ready to send to the server to have a page rendered. Pictures stay behind. */
export async function exportStudio(): Promise<BrowserSnapshot> {
  const { nextId: _nextId, ...data } = load();
  const images: Record<string, string> = {};
  await Promise.all(
    [...data.refs, ...data.studies].map(async ({ imageId }) => {
      if (!imageId) return;
      const blob = urls.has(imageId) ? null : await withImages<Blob | undefined>("readonly", (s) => s.get(imageId)).catch(() => undefined);
      if (blob && !urls.has(imageId)) urls.set(imageId, URL.createObjectURL(blob));
      const url = urls.get(imageId);
      if (url) images[imageId] = url;
    }),
  );
  return { ...data, images };
}

// ---------- Writes ----------

const gone = (error: string) => Response.json({ error }, { status: 404 });

/** Applies a checked change and answers the way the API does when it has a database. */
async function apply(change: BrowserChange): Promise<Response> {
  const createdAt = new Date().toISOString();
  switch (change.type) {
    case "add-ref": {
      const { creditUrl } = change.ref;
      const imported = change.ref.tags.some((t) => t === "commons" || t === "open-access");
      const existing = imported && load().refs.find((r) => r.creditUrl === creditUrl);
      if (existing) return Response.json({ slug: existing.slug, existing: true });
      await withStoredImage(change.image, (imageId) =>
        update((d) => d.refs.push({ ...change.ref, id: d.nextId++, imageId, src: `/api/images/${imageId}`, featured: false, sortOrder: 0, createdAt })),
      );
      return Response.json({ slug: change.ref.slug });
    }
    case "delete-ref": {
      const ref = load().refs.find((r) => r.id === change.id);
      if (!ref) return gone("Only your own uploads can be deleted.");
      update((d) => {
        d.refs = d.refs.filter((r) => r.id !== ref.id);
        d.favorites = d.favorites.filter((f) => f.refId !== ref.id);
        for (const s of d.studies) if (s.refId === ref.id) s.refId = null;
      });
      await dropImage(ref.imageId);
      return Response.json({ ok: true });
    }
    case "add-study": {
      const id = await withStoredImage(change.image, (imageId) =>
        update((d) => {
          d.studies.push({ ...change.study, id: d.nextId, imageId, createdAt });
          return d.nextId++;
        }),
      );
      return Response.json({ id });
    }
    case "delete-study": {
      const study = load().studies.find((s) => s.id === change.id);
      if (!study) return gone("This study was already deleted. Reload the page to update your journal.");
      update((d) => (d.studies = d.studies.filter((s) => s.id !== study.id)));
      await dropImage(study.imageId);
      return Response.json({ ok: true });
    }
    case "toggle-favorite": {
      const favorite = update((d) => {
        const rest = d.favorites.filter((f) => f.refId !== change.refId);
        const added = rest.length === d.favorites.length;
        d.favorites = added ? [...rest, { refId: change.refId, createdAt }] : rest;
        return added;
      });
      return Response.json({ favorite });
    }
    case "add-session": {
      const id = update((d) => {
        d.sessions.push({ ...change.session, id: d.nextId, rubric: null, createdAt });
        return d.nextId++;
      });
      return Response.json({ id });
    }
    case "rate-session": {
      const found = update((d) => {
        const session = d.sessions.find((s) => s.id === change.id);
        if (session) session.rubric = change.rubric;
        return Boolean(session);
      });
      return found ? Response.json({ ok: true }) : gone("We couldn’t find this session. Reload the page and try again.");
    }
    case "save-preset": {
      const preset = update((d) => {
        if (change.id === null) {
          const row = { ...change.preset, id: d.nextId++, createdAt, updatedAt: createdAt };
          d.presets.push(row);
          return row;
        }
        const row = d.presets.find((p) => p.id === change.id);
        return row && Object.assign(row, change.preset, { updatedAt: createdAt });
      });
      return preset ? Response.json({ preset }) : gone("That class no longer exists.");
    }
    case "delete-preset": {
      const found = update((d) => {
        const before = d.presets.length;
        d.presets = d.presets.filter((p) => p.id !== change.id);
        return d.presets.length < before;
      });
      return found ? Response.json({ ok: true }) : gone("This class was already deleted. Reload the page to update the list.");
    }
  }
}

/**
 * fetch() for requests that save or delete something. With a database, the server has done the work
 * and its answer passes through. Without one, it returns the checked change, which is stored here.
 */
export async function saveRequest(url: string, init: RequestInit): Promise<Response> {
  const res = await fetch(url, init);
  if (!res.ok) return res;
  const data = (await res.clone().json().catch(() => null)) as { savedIn?: string; change?: BrowserChange } | null;
  if (data?.savedIn !== "browser" || !data.change) return res;
  try {
    return await apply(data.change);
  } catch (err) {
    return Response.json({ error: err instanceof Error ? err.message : FULL }, { status: 507 });
  }
}
