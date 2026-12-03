import { useCallback, useEffect, useState } from 'react';

/** localStorage with graceful fallback (private mode, sandboxed frames). Data stays on this device only. */
export const store = {
  get<T>(key: string, fallback: T): T {
    try {
      const v = localStorage.getItem(key);
      return v == null ? fallback : (JSON.parse(v) as T);
    } catch { return fallback; }
  },
  set(key: string, value: unknown) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* ignore */ }
  },
  remove(key: string) {
    try { localStorage.removeItem(key); } catch { /* ignore */ }
  },
};

export function useStored<T>(key: string, initial: T) {
  const [v, setV] = useState<T>(() => store.get(key, initial));
  useEffect(() => { store.set(key, v); }, [key, v]);
  const reset = useCallback(() => setV(initial), [initial]);
  return [v, setV, reset] as const;
}
