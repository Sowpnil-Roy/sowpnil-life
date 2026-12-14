import BN from '../i18n/bn';
import EN from '../i18n/en';

/**
 * 🌐 App er bhasha: 'bn' (বাংলা) ba 'en' (English). Settings → kl.settings.lang.
 *
 * - UI lekha:   t('বাংলা লেখা', 'English text')   — render er shomoy call korbe (module level e na).
 * - Data lekha: tx(item.bn)  — Bangla string ke dictionary (src/i18n/en/*) theke English e bodlay.
 *   Dictionary te na thakle (user er nijer lekha) jemon ache temon dekhay.
 *
 * App.tsx render er shuru te setLang() kore, ar bhasha bodlale puro app notun kore mount hoy (key={lang}),
 * tai ekhane module-level variable rakha nirapod.
 */
export type Lang = 'bn' | 'en';

let current: Lang = 'bn';

export function setLang(lang: Lang) {
  current = lang;
}

export const getLang = (): Lang => current;
export const isEn = () => current === 'en';

/** UI text: bhasha onujayi ekta. */
export function t(bn: string, en: string): string {
  return current === 'en' ? en : bn;
}

/**
 * Data text → app er bhashay. English mode: Bangla → English (src/i18n/en).
 * Bangla mode: data te English e lekha thakle (category naam etc.) → Bangla (src/i18n/bn.ts).
 * Dictionary te na pele (user er nijer lekha) original.
 */
export function tx(s: string): string;
export function tx(s: string | undefined): string | undefined;
export function tx(s: string | undefined): string | undefined {
  if (!s) return s;
  const dict = current === 'en' ? EN : BN;
  return dict[s] ?? dict[s.trim()] ?? s;
}

/** Shob bhashar lekha eksathe (search er jonno): original + English + Bangla */
export const both = (s: string | undefined) => (s ? [s, EN[s], BN[s]].filter(Boolean).join(' ') : '');
