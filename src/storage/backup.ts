import type { UserPreferences } from '../types';
import {
  ALL_STORE_NAMES,
  clearAllStores,
  exportAllStores,
  getAllItems,
  putMany,
  type AllStoresSnapshot,
  type StoreMap,
  type StoreName,
} from './indexedDb';
import {
  createDefaultUserPreferences,
  getUserPreferences,
  mergeUserPreferences,
  safeJsonParse,
  sanitizeJsonValue,
  saveUserPreferences,
  type PartialUserPreferences,
} from './localStorage';

export const BACKUP_SCHEMA_VERSION = 1;
export const BACKUP_APP_ID = 'online-dershane';
export const MAX_BACKUP_BYTES = 10 * 1024 * 1024; // 10 MB DoS cap
export const MAX_RECORDS_PER_STORE = 10_000;

export interface BackupStats {
  totalRecords: number;
  storeCounts: Record<StoreName, number>;
}

export interface BackupPayload {
  schemaVersion: number;
  app: typeof BACKUP_APP_ID;
  exportedAt: string;
  preferences: UserPreferences;
  stores: AllStoresSnapshot;
  stats: BackupStats;
}

export interface BackupValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
  payload?: BackupPayload;
}

export type BackupRestoreMode = 'merge' | 'replace';

export interface BackupImportResult {
  success: boolean;
  mode: BackupRestoreMode;
  importedRecords: number;
  storeCounts: Record<StoreName, number>;
  errors: string[];
  warnings: string[];
}

function buildEmptyStoreCounts(): Record<StoreName, number> {
  const counts = {} as Record<StoreName, number>;
  for (const name of ALL_STORE_NAMES) {
    counts[name] = 0;
  }
  return counts;
}

function computeStats(stores: AllStoresSnapshot): BackupStats {
  const storeCounts = buildEmptyStoreCounts();
  let totalRecords = 0;
  for (const name of ALL_STORE_NAMES) {
    const count = stores[name].length;
    storeCounts[name] = count;
    totalRecords += count;
  }
  return { totalRecords, storeCounts };
}

export async function exportBackup(): Promise<BackupPayload> {
  const stores = await exportAllStores();
  const rawPrefs = getUserPreferences();
  // Redact private BYOK API key on export so shared study backups never leak credentials
  const preferences: UserPreferences = {
    ...rawPrefs,
    byokAi: {
      ...rawPrefs.byokAi,
      apiKey: '',
    },
  };
  return {
    schemaVersion: BACKUP_SCHEMA_VERSION,
    app: BACKUP_APP_ID,
    exportedAt: new Date().toISOString(),
    preferences,
    stores,
    stats: computeStats(stores),
  };
}

export function serializeBackup(payload: BackupPayload): string {
  return JSON.stringify(sanitizeJsonValue(payload), null, 2);
}

export function validateBackup(raw: unknown): BackupValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  let parsed: unknown = raw;
  if (typeof raw === 'string') {
    if (raw.length > MAX_BACKUP_BYTES) {
      return {
        valid: false,
        errors: ['Yedek dosyası 10 MB üst sınırını aşıyor.'],
        warnings,
      };
    }
    try {
      parsed = safeJsonParse<unknown>(raw);
    } catch {
      return {
        valid: false,
        errors: ['Geçersiz JSON formatı.'],
        warnings,
      };
    }
  } else if (raw !== null && typeof raw === 'object') {
    parsed = sanitizeJsonValue(raw);
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return {
      valid: false,
      errors: ['Yedek dosyası bir JSON nesnesi olmalıdır.'],
      warnings,
    };
  }

  const obj = parsed as Record<string, unknown>;

  if (obj.app !== BACKUP_APP_ID) {
    errors.push(`Desteklenmeyen uygulama kimliği: ${String(obj.app ?? 'yok')}`);
  }

  if (
    typeof obj.schemaVersion !== 'number' ||
    obj.schemaVersion > BACKUP_SCHEMA_VERSION ||
    obj.schemaVersion < 1
  ) {
    errors.push(
      `Desteklenmeyen yedek şema sürümü: ${String(obj.schemaVersion ?? 'yok')}`
    );
  }

  if (!obj.stores || typeof obj.stores !== 'object' || Array.isArray(obj.stores)) {
    errors.push('Yedek dosyasında "stores" alanı eksik veya geçersiz.');
  }

  const normalizedStores = {} as AllStoresSnapshot;
  const rawStores = (obj.stores ?? {}) as Record<string, unknown>;

  for (const storeName of ALL_STORE_NAMES) {
    const list = rawStores[storeName];
    if (list === undefined) {
      warnings.push(`"${storeName}" deposu yedekte bulunamadı; boş kabul edildi.`);
      (normalizedStores as Record<string, unknown[]>)[storeName] = [];
      continue;
    }
    if (!Array.isArray(list)) {
      errors.push(`"${storeName}" deposu bir dizi olmalıdır.`);
      (normalizedStores as Record<string, unknown[]>)[storeName] = [];
      continue;
    }
    if (list.length > MAX_RECORDS_PER_STORE) {
      errors.push(
        `"${storeName}" deposu maksimum ${MAX_RECORDS_PER_STORE} kayıt sınırını aşıyor.`,
      );
      (normalizedStores as Record<string, unknown[]>)[storeName] = [];
      continue;
    }

    const validRecords: unknown[] = [];
    for (let i = 0; i < list.length; i += 1) {
      const rec = sanitizeJsonValue(list[i]);
      if (
        rec &&
        typeof rec === 'object' &&
        !Array.isArray(rec) &&
        typeof (rec as Record<string, unknown>).id === 'string' &&
        ((rec as Record<string, unknown>).id as string).length > 0
      ) {
        validRecords.push(rec);
      } else {
        warnings.push(
          `"${storeName}[${i}]" kaydı geçerli bir "id" alanına sahip olmadığı için atlandı.`
        );
      }
    }
    (normalizedStores as Record<string, unknown[]>)[storeName] = validRecords;
  }

  const defaults = createDefaultUserPreferences();
  const preferences =
    obj.preferences && typeof obj.preferences === 'object' && !Array.isArray(obj.preferences)
      ? mergeUserPreferences(defaults, obj.preferences as PartialUserPreferences)
      : defaults;

  if (!obj.preferences || typeof obj.preferences !== 'object') {
    warnings.push('Kullanıcı tercihleri yedekte bulunamadı; varsayılanlar kullanıldı.');
  }

  if (errors.length > 0) {
    return { valid: false, errors, warnings };
  }

  const payload: BackupPayload = {
    schemaVersion: BACKUP_SCHEMA_VERSION,
    app: BACKUP_APP_ID,
    exportedAt:
      typeof obj.exportedAt === 'string' ? obj.exportedAt : new Date().toISOString(),
    preferences,
    stores: normalizedStores,
    stats: computeStats(normalizedStores),
  };

  return { valid: true, errors, warnings, payload };
}

function getRecordTimestamp(record: Record<string, unknown>): number {
  const candidates = [
    record.updatedAt,
    record.completedAt,
    record.recordedAt,
    record.submittedAt,
    record.lastReview,
    record.createdAt,
    record.startedAt,
    record.addedAt,
  ];
  for (const candidate of candidates) {
    if (typeof candidate === 'string') {
      const ts = Date.parse(candidate);
      if (Number.isFinite(ts)) {
        return ts;
      }
    }
  }
  return 0;
}

async function mergeStoreRecords<K extends StoreName>(
  storeName: K,
  incoming: StoreMap[K][]
): Promise<number> {
  if (incoming.length === 0) return 0;
  const existing = await getAllItems(storeName);
  const existingMap = new Map<string, StoreMap[K]>();
  for (const item of existing) {
    existingMap.set(item.id, item);
  }

  const toWrite: StoreMap[K][] = [];
  for (const rawItem of incoming) {
    const item = sanitizeJsonValue(rawItem);
    const prev = existingMap.get(item.id);
    if (!prev) {
      toWrite.push(item);
      continue;
    }
    const prevTs = getRecordTimestamp(prev as unknown as Record<string, unknown>);
    const nextTs = getRecordTimestamp(item as unknown as Record<string, unknown>);
    if (nextTs >= prevTs) {
      toWrite.push(item);
    }
  }

  if (toWrite.length > 0) {
    await putMany(storeName, toWrite);
  }
  return toWrite.length;
}

export async function importBackup(
  rawOrJson: string | BackupPayload,
  mode: BackupRestoreMode = 'merge'
): Promise<BackupImportResult> {
  const validation = validateBackup(rawOrJson);
  const emptyCounts = buildEmptyStoreCounts();

  if (!validation.valid || !validation.payload) {
    return {
      success: false,
      mode,
      importedRecords: 0,
      storeCounts: emptyCounts,
      errors: validation.errors,
      warnings: validation.warnings,
    };
  }

  const { payload } = validation;
  const storeCounts = buildEmptyStoreCounts();
  let importedRecords = 0;

  if (mode === 'replace') {
    await clearAllStores();
    for (const storeName of ALL_STORE_NAMES) {
      const records = payload.stores[storeName].map((r) => sanitizeJsonValue(r));
      const count = await putMany(
        storeName,
        records as StoreMap[typeof storeName][]
      );
      storeCounts[storeName] = count;
      importedRecords += count;
    }
    saveUserPreferences(payload.preferences);
  } else {
    for (const storeName of ALL_STORE_NAMES) {
      const records = payload.stores[storeName];
      const count = await mergeStoreRecords(
        storeName,
        records as StoreMap[typeof storeName][]
      );
      storeCounts[storeName] = count;
      importedRecords += count;
    }
    const currentPrefs = getUserPreferences();
    const incomingTs = Date.parse(payload.preferences.updatedAt || '');
    const currentTs = Date.parse(currentPrefs.updatedAt || '');
    if (!Number.isFinite(currentTs) || (Number.isFinite(incomingTs) && incomingTs >= currentTs)) {
      saveUserPreferences(payload.preferences);
    }
  }

  return {
    success: true,
    mode,
    importedRecords,
    storeCounts,
    errors: [],
    warnings: validation.warnings,
  };
}

export async function downloadBackupFile(filename?: string): Promise<BackupPayload> {
  const payload = await exportBackup();
  const safeDate = payload.exportedAt.slice(0, 10);
  const resolvedName = filename ?? `online-dershane-yedek-${safeDate}.json`;

  if (
    typeof document !== 'undefined' &&
    typeof Blob !== 'undefined' &&
    typeof URL !== 'undefined' &&
    typeof URL.createObjectURL === 'function'
  ) {
    const blob = new Blob([serializeBackup(payload)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = resolvedName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  return payload;
}
