"use client";

import { FIRST_BROWSER_ID, readSnapshot, type BrowserChange, type BrowserData, type BrowserSnapshot } from "./browser-data";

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

/** Takes a data: address. */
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

// ---------- Backup file ----------

const BACKUP_APP = "graphite-and-wash";
const NOT_A_BACKUP = "This file isn’t a journal backup from this site. Choose the .json file you downloaded from this page.";

const readDataUrl = (blob: Blob) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });

/** One file with every record and picture, and the number of pictures that could not be read. */
export async function makeBackup(): Promise<{ file: Blob; missing: number; empty: boolean }> {
  const { nextId: _nextId, ...data } = load();
  const parts: string[] = [];
  let missing = 0;
  const ids = new Set([...data.refs, ...data.studies].map((r) => r.imageId).filter((id): id is number => Boolean(id)));
  for (const id of ids) {
    const blob = await withImages<Blob | undefined>("readonly", (s) => s.get(id)).catch(() => undefined);
    const picture = blob && (await readDataUrl(blob).catch(() => null));
    if (picture) parts.push(`${parts.length ? "," : ""}"${id}":${JSON.stringify(picture)}`);
    else missing += 1;
  }
  const head = JSON.stringify({ app: BACKUP_APP, version: 1, savedAt: new Date().toISOString(), data });
  // Joined as pieces of a Blob, because one string can't hold a journal with hundreds of photos.
  const file = new Blob([head.slice(0, -1), ',"pictures":{', ...parts, "}}"], { type: "application/json" });
  return { file, missing, empty: Object.values(data).every((rows) => rows.length === 0) };
}

export type RestoreResult = { studies: number; refs: number; sessions: number; presets: number; favorites: number };

/**
 * Adds what a backup file holds and this browser doesn't. Nothing here is replaced or removed, so
 * restoring the same file twice changes nothing. Records get new IDs, because this browser may
 * already use the old ones.
 */
export async function restoreBackup(file: Blob): Promise<RestoreResult> {
  let raw: { app?: unknown; version?: unknown; data?: unknown; pictures?: unknown } | null;
  try {
    raw = JSON.parse(await file.text());
  } catch {
    throw new Error(NOT_A_BACKUP);
  }
  if (raw?.app !== BACKUP_APP || typeof raw.data !== "object") throw new Error(NOT_A_BACKUP);
  if (raw.version !== 1) throw new Error("This backup comes from a newer version of the site. Reload the page, then try again.");
  const pictures = new Map(Object.entries((raw.pictures ?? {}) as Record<string, unknown>).filter((e): e is [string, string] => typeof e[1] === "string" && /^data:image\/(jpeg|png|webp|gif);base64,/.test(e[1])));
  const saved = readSnapshot({ ...raw.data, images: Object.fromEntries([...pictures.keys()].map((id) => [id, "blob:"])) });

  const here = load();
  const same = (a: { createdAt: string }, b: { createdAt: string }) => a.createdAt === b.createdAt;
  const isNewRef = (r: BrowserData["refs"][number]) => !here.refs.some((x) => x.slug === r.slug);
  const isNewStudy = (s: BrowserData["studies"][number]) => !here.studies.some((x) => same(x, s) && x.studyType === s.studyType && x.durationSec === s.durationSec);

  // Pictures first: a record must never point at one that didn't fit.
  const stored = new Map<number, number>();
  const picture = async (id: number | null) => {
    const data = id === null ? undefined : pictures.get(String(id));
    if (id !== null && data && !stored.has(id)) stored.set(id, await storeImage(data));
  };
  try {
    for (const r of saved.refs.filter(isNewRef)) await picture(r.imageId);
    for (const s of saved.studies.filter(isNewStudy)) await picture(s.imageId);
    return update((d) => {
      const added: RestoreResult = { studies: 0, refs: 0, sessions: 0, presets: 0, favorites: 0 };
      const newId = (id: number | null) => (id === null ? null : (stored.get(id) ?? null));
      // Built-in references keep the same ID in every browser. Uploads don't.
      const refIds = new Map<number, number>();
      for (const r of saved.refs) {
        const twin = d.refs.find((x) => x.slug === r.slug);
        if (!twin) {
          const imageId = newId(r.imageId);
          d.refs.push({ ...r, id: d.nextId, imageId, src: `/api/images/${imageId ?? 0}` });
          added.refs += 1;
        }
        refIds.set(r.id, twin ? twin.id : d.nextId++);
      }
      const refId = (id: number | null) => (id === null || id < FIRST_BROWSER_ID ? id : (refIds.get(id) ?? null));
      for (const s of saved.studies.filter(isNewStudy)) {
        d.studies.push({ ...s, id: d.nextId++, refId: refId(s.refId), imageId: newId(s.imageId) });
        added.studies += 1;
      }
      for (const f of saved.favorites) {
        const id = refId(f.refId);
        if (id === null || d.favorites.some((x) => x.refId === id)) continue;
        d.favorites.push({ refId: id, createdAt: f.createdAt });
        added.favorites += 1;
      }
      for (const s of saved.sessions) {
        if (d.sessions.some((x) => same(x, s) && x.label === s.label)) continue;
        d.sessions.push({ ...s, id: d.nextId++, refIds: s.refIds.map(refId).filter((id): id is number => id !== null) });
        added.sessions += 1;
      }
      for (const p of saved.presets) {
        if (d.presets.some((x) => same(x, p) && x.label === p.label)) continue;
        d.presets.push({ ...p, id: d.nextId++ });
        added.presets += 1;
      }
      return added;
    });
  } catch (err) {
    for (const id of stored.values()) await dropImage(id);
    throw err;
  }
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
