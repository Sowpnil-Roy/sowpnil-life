/** localStorage wrapper. Shob key "kl." diye shuru. */
export const STORAGE_EVENT = 'kl-storage';

export function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function save<T>(key: string, value: T) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full / blocked */
  }
  // Eki key use kora onno component gulo ke janao
  window.dispatchEvent(new CustomEvent<string>(STORAGE_EVENT, { detail: key }));
}

export function remove(key: string) {
  try {
    localStorage.removeItem(key);
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new CustomEvent<string>(STORAGE_EVENT, { detail: key }));
}
