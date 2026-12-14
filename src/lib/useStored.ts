import { useCallback, useEffect, useRef, useState } from 'react';
import { load, save, STORAGE_EVENT } from './storage';

/** useState er moto, kintu localStorage e save hoy ar shob component e sync thake. */
export function useStored<T>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(() => load(key, fallback));
  const ref = useRef(value);
  ref.current = value;
  const fallbackRef = useRef(fallback);

  useEffect(() => {
    const onChange = (e: Event) => {
      const k = (e as CustomEvent<string>).detail;
      if (k === key || k === '*') setValue(load(key, fallbackRef.current));
    };
    window.addEventListener(STORAGE_EVENT, onChange);
    return () => window.removeEventListener(STORAGE_EVENT, onChange);
  }, [key]);

  const update = useCallback(
    (next: T | ((prev: T) => T)) => {
      const v = typeof next === 'function' ? (next as (p: T) => T)(ref.current) : next;
      ref.current = v;
      setValue(v);
      save(key, v);
    },
    [key],
  );

  return [value, update] as const;
}
