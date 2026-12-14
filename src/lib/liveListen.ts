/* eslint-disable @typescript-eslint/no-explicit-any */
// 🎤🔁 Continuous shona (Live Translator)
import { getSR, voiceErrorMessage } from './voice';

export function startLive(
  onInterim: (text: string) => void, // bola cholche (dhushor)
  onFinal: (text: string) => void, // bakko shesh → translate
  onError: (err: string) => void,
): () => void {
  const SR = getSR();
  if (!SR) {
    onError(voiceErrorMessage('not-supported'));
    return () => {};
  }

  const rec = new SR();
  rec.lang = 'ko-KR';
  rec.continuous = true;
  rec.interimResults = true;
  let running = true;

  rec.onresult = (e: any) => {
    let interim = '';
    for (let i = e.resultIndex; i < e.results.length; i++) {
      const r = e.results[i];
      if (r.isFinal) {
        const t = String(r[0].transcript).trim();
        if (t) onFinal(t);
      } else {
        interim += r[0].transcript;
      }
    }
    onInterim(interim);
  };

  rec.onerror = (e: any) => {
    // 'no-speech' / 'aborted' hole onend e abar chalu hobe
    if (e.error === 'not-allowed' || e.error === 'service-not-allowed' || e.error === 'audio-capture') {
      running = false;
      onError(voiceErrorMessage(e.error));
    } else if (e.error === 'network') {
      onError(voiceErrorMessage('network'));
    }
  };

  rec.onend = () => {
    if (!running) return;
    // Chrome nije theke kichukhon por bondho kore dey → abar chalu
    setTimeout(() => {
      if (!running) return;
      try {
        rec.start();
      } catch {
        /* already started */
      }
    }, 250);
  };

  try {
    rec.start();
  } catch {
    onError(voiceErrorMessage('busy'));
  }

  return () => {
    running = false;
    onInterim('');
    try {
      rec.stop();
    } catch {
      /* ignore */
    }
  };
}
