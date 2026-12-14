import { useCallback, useRef } from 'react';
import { useStored } from './useStored';

/** Notun item er jonno choto unique id */
export const uid = (prefix = 'u') => `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

/** Note/section er color: '' = sada (surface), t1..t8 = CSS tint */
export const NOTE_COLORS: { id: string; label: string }[] = [
  { id: '', label: 'সাদা' },
  { id: 't1', label: 'সবুজ' },
  { id: 't3', label: 'নীল' },
  { id: 't4', label: 'বেগুনি' },
  { id: 't6', label: 'গোলাপি' },
  { id: 't2', label: 'কমলা' },
  { id: 't5', label: 'হলুদ' },
  { id: 't7', label: 'পাতা' },
  { id: 't8', label: 'ধূসর' },
];

export const colorStyle = (color?: string) => (color ? { background: `var(--${color})` } : undefined);

export function moveItem<T>(list: T[], index: number, dir: -1 | 1): T[] {
  const j = index + dir;
  if (j < 0 || j >= list.length) return list;
  const next = [...list];
  [next[index], next[j]] = [next[j], next[index]];
  return next;
}

/**
 * Default data + user er edit. User kichu na bodlale default dekhay (storage e kichu lekha hoy na);
 * prothom edit er por puro list ta key te save hoy. reset() dile abar default.
 */
export function useEditable<T>(key: string, defaults: T) {
  const [stored, setStored] = useStored<T | null>(key, null);
  const value = stored ?? defaults;
  const defRef = useRef(defaults);
  defRef.current = defaults;
  const set = useCallback(
    (next: T | ((prev: T) => T)) =>
      setStored(prev => (typeof next === 'function' ? (next as (p: T) => T)(prev ?? defRef.current) : next)),
    [setStored],
  );
  const reset = useCallback(() => setStored(null), [setStored]);
  return { value, set, reset, edited: stored !== null } as const;
}
