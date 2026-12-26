import { TextbookEntry } from '../types';

const CUSTOM_TEXTBOOKS_KEY = 'birhan_custom_textbooks_v1';
const DELETED_IDS_KEY = 'birhan_deleted_textbooks_v1';
const DB_NAME = 'birhan_textbook_files';
const DB_VERSION = 1;
const STORE_NAME = 'blobs';

export function isSafeHttpUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function loadCustomTextbooks(): TextbookEntry[] {
  try {
    const raw = window.localStorage.getItem(CUSTOM_TEXTBOOKS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as TextbookEntry[]) : [];
  } catch {
    return [];
  }
}

export function saveCustomTextbooks(entries: TextbookEntry[]): void {
  try {
    window.localStorage.setItem(CUSTOM_TEXTBOOKS_KEY, JSON.stringify(entries));
  } catch {
    throw new Error('Unable to save textbook metadata in browser storage.');
  }
}

export function loadDeletedSeedIds(): string[] {
  try {
    const raw = window.localStorage.getItem(DELETED_IDS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as string[]) : [];
  } catch {
    return [];
  }
}

export function saveDeletedSeedIds(ids: string[]): void {
  try {
    window.localStorage.setItem(DELETED_IDS_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage error
  }
}

function openFileDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB is not available in this browser.'));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error('Failed to open local file storage.'));
  });
}

export async function saveStoredBlob(key: string, blob: Blob): Promise<void> {
  const db = await openFileDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(blob, key);
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error ?? new Error('Failed to store uploaded file.'));
    };
  });
}

export async function getStoredBlob(key: string): Promise<Blob | null> {
  const db = await openFileDb();
  return new Promise<Blob | null>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly');
    const req = tx.objectStore(STORE_NAME).get(key);
    req.onsuccess = () => {
      db.close();
      resolve((req.result as Blob) ?? null);
    };
    req.onerror = () => {
      db.close();
      reject(req.error ?? new Error('Failed to load stored file.'));
    };
  });
}

export async function deleteStoredBlob(key: string): Promise<void> {
  const db = await openFileDb();
  await new Promise<void>((resolve) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).delete(key);
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      resolve();
    };
  });
}
