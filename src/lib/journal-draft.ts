import { moodKeys, type MoodKey } from "@/data/demo";

/**
 * Unsaved journal work lives only on the user's device: the form in
 * localStorage, the recorded file in IndexedDB. Nothing here reaches the server.
 */
export type DraftMode = "video" | "audio";

export type DraftForm = {
  mood: MoodKey | null;
  level: number;
  note: string;
};

export type DraftRecording = {
  blob: Blob;
  mimeType: string;
  durationSeconds: number;
  thumbnail: Blob | null;
  mode: DraftMode;
  savedAt: number;
};

/** A forgotten recording is dropped after three days. */
export const DRAFT_MAX_AGE_MS = 3 * 24 * 60 * 60 * 1000;

const DB_NAME = "nur-journal-draft";
const STORE = "recordings";

const formKey = (userId: string) => `nur-journal-draft:${userId}`;

export function isEmptyDraftForm(form: DraftForm) {
  return form.mood === null && form.note.trim() === "";
}

export function parseDraftForm(raw: string | null): DraftForm | null {
  if (!raw) return null;
  try {
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== "object") return null;
    const o = value as Record<string, unknown>;
    const rawMood = o["mood"];
    const mood = moodKeys.find((k) => k === rawMood) ?? null;
    const rawLevel = o["level"];
    const level =
      typeof rawLevel === "number" && Number.isInteger(rawLevel) && rawLevel >= 1 && rawLevel <= 5
        ? rawLevel
        : 3;
    const rawNote = o["note"];
    const note = typeof rawNote === "string" ? rawNote.slice(0, 2000) : "";
    const form = { mood, level, note };
    return isEmptyDraftForm(form) ? null : form;
  } catch {
    return null;
  }
}

export function isDraftExpired(savedAt: number, now = Date.now()) {
  return now - savedAt > DRAFT_MAX_AGE_MS;
}

export function loadDraftForm(userId: string): DraftForm | null {
  if (typeof window === "undefined") return null;
  try {
    return parseDraftForm(window.localStorage.getItem(formKey(userId)));
  } catch {
    return null;
  }
}

export function saveDraftForm(userId: string, form: DraftForm) {
  if (typeof window === "undefined") return;
  try {
    if (isEmptyDraftForm(form)) window.localStorage.removeItem(formKey(userId));
    else window.localStorage.setItem(formKey(userId), JSON.stringify(form));
  } catch {
    // Private browsing may block storage; the form simply is not kept.
  }
}

export function clearDraftForm(userId: string) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(formKey(userId));
  } catch {
    // Ignore storage errors.
  }
}

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("IndexedDB is unavailable"));
      return;
    }
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains(STORE)) req.result.createObjectStore(STORE);
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error("IndexedDB open failed"));
    req.onblocked = () => reject(new Error("IndexedDB is blocked"));
  });
}

async function withStore<T>(
  mode: IDBTransactionMode,
  run: (store: IDBObjectStore) => IDBRequest<T>,
): Promise<T> {
  const db = await openDb();
  try {
    return await new Promise<T>((resolve, reject) => {
      const tx = db.transaction(STORE, mode);
      const req = run(tx.objectStore(STORE));
      tx.oncomplete = () => resolve(req.result);
      tx.onerror = () => reject(tx.error ?? new Error("IndexedDB write failed"));
      tx.onabort = () => reject(tx.error ?? new Error("IndexedDB write aborted"));
    });
  } finally {
    db.close();
  }
}

/** Returns false when the device could not keep the file (no space, private mode). */
export async function saveDraftRecording(userId: string, draft: DraftRecording): Promise<boolean> {
  try {
    await withStore("readwrite", (s) => s.put(draft, userId));
    return true;
  } catch (err) {
    console.warn("journal draft was not kept on the device", err);
    return false;
  }
}

export async function loadDraftRecording(userId: string): Promise<DraftRecording | null> {
  try {
    const value = await withStore<unknown>("readonly", (s) => s.get(userId));
    if (!value || typeof value !== "object") return null;
    const d = value as Partial<DraftRecording>;
    if (
      !(d.blob instanceof Blob) ||
      !d.blob.size ||
      typeof d.mimeType !== "string" ||
      typeof d.durationSeconds !== "number" ||
      typeof d.savedAt !== "number" ||
      (d.mode !== "video" && d.mode !== "audio")
    ) {
      return null;
    }
    if (isDraftExpired(d.savedAt)) {
      await clearDraftRecording(userId);
      return null;
    }
    return {
      blob: d.blob,
      mimeType: d.mimeType,
      durationSeconds: d.durationSeconds,
      thumbnail: d.thumbnail instanceof Blob ? d.thumbnail : null,
      mode: d.mode,
      savedAt: d.savedAt,
    };
  } catch {
    return null;
  }
}

export async function clearDraftRecording(userId: string) {
  try {
    await withStore("readwrite", (s) => s.delete(userId));
  } catch {
    // Nothing to clear.
  }
}
