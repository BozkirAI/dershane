import type {
  AdaptiveRating,
  CommunityQuestionDraft,
  ErrorBoxEntry,
  ExamSession,
  FSRSCardState,
  LocalDuelMatch,
  LocalQAItem,
  OpenEndedSubmission,
  PomodoroSession,
  QuestionTelemetry,
  SkillTreeNode,
} from '../types';

export const DB_NAME = 'dershane_db';
export const DB_VERSION = 1;

export interface StoreMap {
  userQuestions: CommunityQuestionDraft;
  examSessions: ExamSession;
  errorBox: ErrorBoxEntry;
  flashcardStates: FSRSCardState;
  telemetry: QuestionTelemetry;
  adaptiveRatings: AdaptiveRating;
  openEndedSubmissions: OpenEndedSubmission;
  pomodoroSessions: PomodoroSession;
  duelMatches: LocalDuelMatch;
  qaItems: LocalQAItem;
  skillProgress: SkillTreeNode;
}

export type StoreName = keyof StoreMap;

export const ALL_STORE_NAMES: readonly StoreName[] = [
  'userQuestions',
  'examSessions',
  'errorBox',
  'flashcardStates',
  'telemetry',
  'adaptiveRatings',
  'openEndedSubmissions',
  'pomodoroSessions',
  'duelMatches',
  'qaItems',
  'skillProgress',
] as const;

interface StoreSchema {
  keyPath: string;
  indexes: Array<{ name: string; keyPath: string; unique?: boolean }>;
}

const STORE_SCHEMAS: Record<StoreName, StoreSchema> = {
  userQuestions: {
    keyPath: 'id',
    indexes: [
      { name: 'status', keyPath: 'status' },
      { name: 'createdAt', keyPath: 'createdAt' },
    ],
  },
  examSessions: {
    keyPath: 'id',
    indexes: [
      { name: 'status', keyPath: 'status' },
      { name: 'startedAt', keyPath: 'startedAt' },
    ],
  },
  errorBox: {
    keyPath: 'id',
    indexes: [
      { name: 'questionId', keyPath: 'questionId' },
      { name: 'grade', keyPath: 'grade' },
      { name: 'subjectId', keyPath: 'subjectId' },
      { name: 'topicId', keyPath: 'topicId' },
      { name: 'kazanimCode', keyPath: 'kazanimCode' },
      { name: 'status', keyPath: 'status' },
    ],
  },
  flashcardStates: {
    keyPath: 'id',
    indexes: [
      { name: 'due', keyPath: 'due' },
      { name: 'state', keyPath: 'state' },
    ],
  },
  telemetry: {
    keyPath: 'id',
    indexes: [
      { name: 'sessionId', keyPath: 'sessionId' },
      { name: 'questionId', keyPath: 'questionId' },
      { name: 'grade', keyPath: 'grade' },
      { name: 'subjectId', keyPath: 'subjectId' },
      { name: 'topicId', keyPath: 'topicId' },
      { name: 'kazanimCode', keyPath: 'kazanimCode' },
    ],
  },
  adaptiveRatings: {
    keyPath: 'id',
    indexes: [
      { name: 'grade', keyPath: 'grade' },
      { name: 'subjectId', keyPath: 'subjectId' },
      { name: 'topicId', keyPath: 'topicId' },
    ],
  },
  openEndedSubmissions: {
    keyPath: 'id',
    indexes: [
      { name: 'questionId', keyPath: 'questionId' },
      { name: 'grade', keyPath: 'grade' },
      { name: 'subjectId', keyPath: 'subjectId' },
      { name: 'topicId', keyPath: 'topicId' },
    ],
  },
  pomodoroSessions: {
    keyPath: 'id',
    indexes: [
      { name: 'startedAt', keyPath: 'startedAt' },
      { name: 'phase', keyPath: 'phase' },
    ],
  },
  duelMatches: {
    keyPath: 'id',
    indexes: [
      { name: 'shareCode', keyPath: 'shareCode' },
      { name: 'grade', keyPath: 'grade' },
      { name: 'status', keyPath: 'status' },
    ],
  },
  qaItems: {
    keyPath: 'id',
    indexes: [
      { name: 'grade', keyPath: 'grade' },
      { name: 'subjectId', keyPath: 'subjectId' },
      { name: 'solved', keyPath: 'solved' },
    ],
  },
  skillProgress: {
    keyPath: 'id',
    indexes: [
      { name: 'grade', keyPath: 'grade' },
      { name: 'subjectId', keyPath: 'subjectId' },
      { name: 'topicId', keyPath: 'topicId' },
      { name: 'mastery', keyPath: 'mastery' },
    ],
  },
};

function cloneValue<T>(value: T): T {
  if (typeof structuredClone === 'function') {
    return structuredClone(value);
  }
  return JSON.parse(JSON.stringify(value)) as T;
}

class MemoryFallbackStore {
  private stores = new Map<StoreName, Map<string, unknown>>();

  constructor() {
    for (const name of ALL_STORE_NAMES) {
      this.stores.set(name, new Map());
    }
  }

  private getStore(name: StoreName): Map<string, unknown> {
    let store = this.stores.get(name);
    if (!store) {
      store = new Map();
      this.stores.set(name, store);
    }
    return store;
  }

  get<K extends StoreName>(store: K, id: string): StoreMap[K] | undefined {
    const val = this.getStore(store).get(id);
    return val === undefined ? undefined : cloneValue(val as StoreMap[K]);
  }

  getAll<K extends StoreName>(store: K): StoreMap[K][] {
    return Array.from(this.getStore(store).values()).map((item) =>
      cloneValue(item as StoreMap[K])
    );
  }

  put<K extends StoreName>(store: K, value: StoreMap[K]): StoreMap[K] {
    const cloned = cloneValue(value);
    this.getStore(store).set(cloned.id, cloned);
    return cloneValue(cloned);
  }

  putMany<K extends StoreName>(store: K, values: StoreMap[K][]): number {
    const map = this.getStore(store);
    for (const item of values) {
      map.set(item.id, cloneValue(item));
    }
    return values.length;
  }

  delete<K extends StoreName>(store: K, id: string): void {
    this.getStore(store).delete(id);
  }

  clear<K extends StoreName>(store: K): void {
    this.getStore(store).clear();
  }

  clearAll(): void {
    for (const name of ALL_STORE_NAMES) {
      this.getStore(name).clear();
    }
  }

  count<K extends StoreName>(store: K): number {
    return this.getStore(store).size;
  }

  queryByIndex<K extends StoreName>(
    store: K,
    indexName: string,
    value: IDBValidKey | boolean
  ): StoreMap[K][] {
    const schema = STORE_SCHEMAS[store];
    const indexDef = schema.indexes.find((idx) => idx.name === indexName);
    const keyPath = indexDef ? indexDef.keyPath : indexName;

    return this.getAll(store).filter((record) => {
      const rec = record as unknown as Record<string, unknown>;
      return rec[keyPath] === value;
    });
  }
}

const memoryFallback = new MemoryFallbackStore();
let dbPromise: Promise<IDBDatabase | null> | null = null;
let usingMemoryFallback = false;

function hasNativeIndexedDb(): boolean {
  try {
    return (
      typeof globalThis !== 'undefined' &&
      typeof globalThis.indexedDB !== 'undefined' &&
      globalThis.indexedDB !== null &&
      typeof globalThis.indexedDB.open === 'function'
    );
  } catch {
    return false;
  }
}

export function isUsingMemoryFallback(): boolean {
  return usingMemoryFallback || !hasNativeIndexedDb();
}

export function resetMemoryFallback(): void {
  memoryFallback.clearAll();
}

export function closeDatabase(): void {
  if (dbPromise) {
    dbPromise
      .then((db) => {
        if (db) {
          db.close();
        }
      })
      .catch(() => {
        // ignore close errors
      });
  }
  dbPromise = null;
}

export function openDatabase(): Promise<IDBDatabase | null> {
  if (!hasNativeIndexedDb()) {
    usingMemoryFallback = true;
    return Promise.resolve(null);
  }

  if (dbPromise) {
    return dbPromise;
  }

  dbPromise = new Promise<IDBDatabase | null>((resolve) => {
    try {
      const request = globalThis.indexedDB.open(DB_NAME, DB_VERSION);

      request.onupgradeneeded = () => {
        const db = request.result;
        for (const storeName of ALL_STORE_NAMES) {
          const schema = STORE_SCHEMAS[storeName];
          let objectStore: IDBObjectStore;

          if (!db.objectStoreNames.contains(storeName)) {
            objectStore = db.createObjectStore(storeName, {
              keyPath: schema.keyPath,
            });
          } else {
            const tx = request.transaction;
            if (!tx) continue;
            objectStore = tx.objectStore(storeName);
          }

          for (const idx of schema.indexes) {
            if (!objectStore.indexNames.contains(idx.name)) {
              objectStore.createIndex(idx.name, idx.keyPath, {
                unique: Boolean(idx.unique),
              });
            }
          }
        }
      };

      request.onsuccess = () => {
        usingMemoryFallback = false;
        const db = request.result;
        db.onversionchange = () => {
          db.close();
          dbPromise = null;
        };
        resolve(db);
      };

      request.onerror = () => {
        usingMemoryFallback = true;
        resolve(null);
      };

      request.onblocked = () => {
        usingMemoryFallback = true;
        resolve(null);
      };
    } catch {
      usingMemoryFallback = true;
      resolve(null);
    }
  });

  return dbPromise;
}

function runIdbRequest<T>(request: IDBRequest<T>): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('IndexedDB request failed'));
  });
}

function awaitTransaction(tx: IDBTransaction): Promise<void> {
  return new Promise<void>((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error('IndexedDB transaction failed'));
    tx.onabort = () => reject(tx.error ?? new Error('IndexedDB transaction aborted'));
  });
}

export async function getItem<K extends StoreName>(
  store: K,
  id: string
): Promise<StoreMap[K] | undefined> {
  const db = await openDatabase();
  if (!db) {
    return memoryFallback.get(store, id);
  }
  const tx = db.transaction(store, 'readonly');
  const result = await runIdbRequest<StoreMap[K] | undefined>(
    tx.objectStore(store).get(id)
  );
  return result;
}

export async function getAllItems<K extends StoreName>(
  store: K
): Promise<StoreMap[K][]> {
  const db = await openDatabase();
  if (!db) {
    return memoryFallback.getAll(store);
  }
  const tx = db.transaction(store, 'readonly');
  const result = await runIdbRequest<StoreMap[K][]>(
    tx.objectStore(store).getAll()
  );
  return result ?? [];
}

export async function putItem<K extends StoreName>(
  store: K,
  value: StoreMap[K]
): Promise<StoreMap[K]> {
  const db = await openDatabase();
  if (!db) {
    return memoryFallback.put(store, value);
  }
  const tx = db.transaction(store, 'readwrite');
  const cloned = cloneValue(value);
  tx.objectStore(store).put(cloned);
  await awaitTransaction(tx);
  return cloned;
}

export async function putMany<K extends StoreName>(
  store: K,
  values: StoreMap[K][]
): Promise<number> {
  if (values.length === 0) {
    return 0;
  }
  const db = await openDatabase();
  if (!db) {
    return memoryFallback.putMany(store, values);
  }
  const tx = db.transaction(store, 'readwrite');
  const objectStore = tx.objectStore(store);
  for (const item of values) {
    objectStore.put(cloneValue(item));
  }
  await awaitTransaction(tx);
  return values.length;
}

export async function deleteItem<K extends StoreName>(
  store: K,
  id: string
): Promise<void> {
  const db = await openDatabase();
  if (!db) {
    memoryFallback.delete(store, id);
    return;
  }
  const tx = db.transaction(store, 'readwrite');
  tx.objectStore(store).delete(id);
  await awaitTransaction(tx);
}

export async function clearStore<K extends StoreName>(store: K): Promise<void> {
  const db = await openDatabase();
  if (!db) {
    memoryFallback.clear(store);
    return;
  }
  const tx = db.transaction(store, 'readwrite');
  tx.objectStore(store).clear();
  await awaitTransaction(tx);
}

export async function clearAllStores(): Promise<void> {
  const db = await openDatabase();
  if (!db) {
    memoryFallback.clearAll();
    return;
  }
  const tx = db.transaction([...ALL_STORE_NAMES], 'readwrite');
  for (const name of ALL_STORE_NAMES) {
    tx.objectStore(name).clear();
  }
  await awaitTransaction(tx);
}

export async function countItems<K extends StoreName>(store: K): Promise<number> {
  const db = await openDatabase();
  if (!db) {
    return memoryFallback.count(store);
  }
  const tx = db.transaction(store, 'readonly');
  return runIdbRequest<number>(tx.objectStore(store).count());
}

export async function queryByIndex<K extends StoreName>(
  store: K,
  indexName: string,
  value: IDBValidKey | boolean
): Promise<StoreMap[K][]> {
  const db = await openDatabase();
  if (!db) {
    return memoryFallback.queryByIndex(store, indexName, value);
  }

  // IndexedDB keys cannot be booleans in standard IDBKeyRange; filter in JS for boolean fields
  if (typeof value === 'boolean') {
    const all = await getAllItems(store);
    const schema = STORE_SCHEMAS[store];
    const indexDef = schema.indexes.find((idx) => idx.name === indexName);
    const keyPath = indexDef ? indexDef.keyPath : indexName;
    return all.filter(
      (record) => (record as unknown as Record<string, unknown>)[keyPath] === value
    );
  }

  const tx = db.transaction(store, 'readonly');
  const objectStore = tx.objectStore(store);
  if (!objectStore.indexNames.contains(indexName)) {
    const all = await runIdbRequest<StoreMap[K][]>(objectStore.getAll());
    return (all ?? []).filter(
      (record) => (record as unknown as Record<string, unknown>)[indexName] === value
    );
  }
  const index = objectStore.index(indexName);
  const result = await runIdbRequest<StoreMap[K][]>(index.getAll(value));
  return result ?? [];
}

export type AllStoresSnapshot = {
  [K in StoreName]: StoreMap[K][];
};

export async function exportAllStores(): Promise<AllStoresSnapshot> {
  const entries = await Promise.all(
    ALL_STORE_NAMES.map(async (name) => [name, await getAllItems(name)] as const)
  );
  return Object.fromEntries(entries) as unknown as AllStoresSnapshot;
}
