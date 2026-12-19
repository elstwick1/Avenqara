import { emptyState, STORAGE_KEY, type LocalState } from './domain';

export function isLocalState(input: unknown): input is LocalState {
  if (!input || typeof input !== 'object') return false;
  const value = input as Partial<LocalState>;
  return value.schema === 1 && Array.isArray(value.sessions) && Array.isArray(value.reviews)
    && Array.isArray(value.assets) && Array.isArray(value.audit)
    && (value.preferences === null || typeof value.preferences === 'object')
    && (value.plan === null || typeof value.plan === 'object');
}

export function readState(storage: Storage | undefined = safeStorage()): LocalState {
  if (!storage) return emptyState();
  try {
    const serialized = storage.getItem(STORAGE_KEY);
    if (!serialized) return emptyState();
    const parsed: unknown = JSON.parse(serialized);
    return isLocalState(parsed) ? parsed : emptyState();
  } catch {
    return emptyState();
  }
}

export function writeState(next: LocalState, storage: Storage | undefined = safeStorage()): boolean {
  if (!storage || !isLocalState(next)) return false;
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(next));
    return true;
  } catch {
    return false;
  }
}

export function eraseState(storage: Storage | undefined = safeStorage()): boolean {
  if (!storage) return false;
  try {
    storage.removeItem(STORAGE_KEY);
    return true;
  } catch {
    return false;
  }
}

export function exportState(state: LocalState): string {
  return JSON.stringify({ exportedAt: new Date().toISOString(), product: 'AVENQARA local demo', data: state }, null, 2);
}

function safeStorage(): Storage | undefined {
  try {
    if (typeof window === 'undefined') return undefined;
    return window.localStorage;
  } catch {
    return undefined;
  }
}
