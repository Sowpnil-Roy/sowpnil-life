/* eslint-disable @typescript-eslint/no-explicit-any */
// 🎤 Ekbar shona (pronunciation practice, voice search, voice flashcard)
import { t } from './i18n';

export type ListenLang = 'ko-KR' | 'bn-BD' | 'en-US';

export const getSR = (): any =>
  typeof window === 'undefined'
    ? undefined
    : (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

export const isVoiceSupported = () => !!getSR();

let current: any = null;

/** Alternatives (best first) ferot dey. Error: 'not-allowed' | 'no-speech' | 'network' | 'not-supported' ... */
export function listen(lang: ListenLang): Promise<string[]> {
  return new Promise((resolve, reject) => {
    const SR = getSR();
    if (!SR) return reject(new Error('not-supported'));
    try {
      current?.abort();
    } catch {
      /* ignore */
    }
    const rec = new SR();
    current = rec;
    rec.lang = lang;
    rec.interimResults = false;
    rec.maxAlternatives = 3;
    let done = false;
    rec.onresult = (e: any) => {
      done = true;
      resolve(Array.from(e.results[0] as ArrayLike<any>).map(r => String(r.transcript)));
    };
    rec.onerror = (e: any) => {
      done = true;
      reject(new Error(e.error || 'error'));
    };
    rec.onend = () => {
      current = null;
      if (!done) reject(new Error('no-speech'));
    };
    try {
      rec.start();
    } catch {
      reject(new Error('busy'));
    }
  });
}

export function stopListening() {
  try {
    current?.stop();
  } catch {
    /* ignore */
  }
}

export function voiceErrorMessage(code: string): string {
  switch (code) {
    case 'not-supported':
      return t('এই ব্রাউজারে ভয়েস কাজ করে না। Android-এ Chrome ব্যবহার করো।', "Voice doesn't work in this browser. Use Chrome on Android.");
    case 'not-allowed':
    case 'service-not-allowed':
      return t(
        'মাইকের অনুমতি দাও (address bar-এর 🔒 চিহ্নে ট্যাপ করে Microphone → Allow)।',
        'Allow the microphone (tap the 🔒 icon in the address bar → Microphone → Allow).',
      );
    case 'no-speech':
      return t('কিছু শোনা যায়নি। মাইকের কাছে আবার বলো।', 'Nothing was heard. Say it again closer to the mic.');
    case 'audio-capture':
      return t('মাইক পাওয়া যায়নি। অন্য কোনো app মাইক ব্যবহার করছে কিনা দেখো।', 'No microphone found. Check whether another app is using it.');
    case 'network':
      return t('ইন্টারনেট লাগবে (কথা চেনা অনলাইনে কাজ করে)।', 'Internet needed (voice recognition works online).');
    case 'aborted':
      return t('থামানো হয়েছে।', 'Stopped.');
    default:
      return t('ভয়েসে সমস্যা হয়েছে, আবার চেষ্টা করো।', 'Something went wrong with voice, try again.');
  }
}
