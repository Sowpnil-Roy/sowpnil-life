import { getSettings } from './settings';

export const isSpeechSupported = () => typeof window !== 'undefined' && 'speechSynthesis' in window;

let voices: SpeechSynthesisVoice[] = [];

/** Browser voice list async e load hoy, tai app shuru te ekbar dako */
export function initVoices() {
  if (!isSpeechSupported()) return;
  const refresh = () => {
    voices = speechSynthesis.getVoices();
  };
  refresh();
  if (typeof speechSynthesis.addEventListener === 'function') speechSynthesis.addEventListener('voiceschanged', refresh);
  else (speechSynthesis as SpeechSynthesis).onvoiceschanged = refresh;
}

function findVoice(lang: string): SpeechSynthesisVoice | undefined {
  const list = voices.length ? voices : speechSynthesis.getVoices();
  const norm = (s: string) => s.replace('_', '-').toLowerCase();
  return (
    list.find(v => norm(v.lang) === norm(lang)) ??
    list.find(v => norm(v.lang).startsWith(lang.slice(0, 2).toLowerCase()))
  );
}

export function hasVoice(lang: string): boolean {
  return isSpeechSupported() && !!findVoice(lang);
}

/** 🔊 Text bolo. rate na dile Settings er speed use hobe (0.6 = 🐢 slow) */
export function speak(text: string, lang = 'ko-KR', rate?: number): Promise<void> {
  return new Promise(resolve => {
    if (!isSpeechSupported() || !text.trim()) return resolve();
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang; // 'ko-KR' | 'en-US' | 'bn-BD'
    u.rate = rate ?? getSettings().speechRate;
    const voice = findVoice(lang);
    if (voice) u.voice = voice;
    u.onend = () => resolve();
    u.onerror = () => resolve();
    speechSynthesis.speak(u);
  });
}

export function stopSpeaking() {
  if (isSpeechSupported()) speechSynthesis.cancel();
}
