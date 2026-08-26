/**
 * Cache local simples em memória + `sessionStorage`, com expiração por TTL.
 * Usado para evitar chamadas repetidas à Web API do Dynamics durante a
 * mesma sessão de navegação.
 */

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

const memoryCache = new Map<string, CacheEntry<unknown>>();

const TTL_MINUTES = Number(import.meta.env.VITE_CACHE_TTL_MINUTES ?? 10);

function storageKey(key: string): string {
  return `leads-dashboard:cache:${key}`;
}

export function getCached<T>(key: string): T | null {
  const memHit = memoryCache.get(key);
  if (memHit && memHit.expiresAt > Date.now()) {
    return memHit.value as T;
  }

  try {
    const raw = sessionStorage.getItem(storageKey(key));
    if (!raw) return null;

    const parsed: CacheEntry<T> = JSON.parse(raw);
    if (parsed.expiresAt <= Date.now()) {
      sessionStorage.removeItem(storageKey(key));
      return null;
    }

    memoryCache.set(key, parsed);
    return parsed.value;
  } catch {
    return null;
  }
}

export function setCached<T>(key: string, value: T, ttlMinutes = TTL_MINUTES): void {
  const entry: CacheEntry<T> = {
    value,
    expiresAt: Date.now() + ttlMinutes * 60 * 1000,
  };

  memoryCache.set(key, entry);

  try {
    sessionStorage.setItem(storageKey(key), JSON.stringify(entry));
  } catch {
    // sessionStorage indisponível ou cheio: cache em memória ainda funciona.
  }
}

export function clearCache(): void {
  memoryCache.clear();
  Object.keys(sessionStorage)
    .filter((k) => k.startsWith('leads-dashboard:cache:'))
    .forEach((k) => sessionStorage.removeItem(k));
}
