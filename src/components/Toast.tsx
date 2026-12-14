import { useCallback, useEffect, useRef, useState } from 'react';

/** Chhoto message (2 second) — "Card e add hoyeche" etc. */
export function useToast() {
  const [msg, setMsg] = useState('');
  const timer = useRef<number | undefined>(undefined);

  const show = useCallback((m: string) => {
    setMsg(m);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setMsg(''), 2200);
  }, []);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const node = msg ? <div className="toast" role="status">{msg}</div> : null;
  return [node, show] as const;
}
