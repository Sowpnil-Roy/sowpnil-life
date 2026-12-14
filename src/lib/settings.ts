import type { Lang } from './i18n';
import { load } from './storage';
import { useStored } from './useStored';

export interface Settings {
  speechRate: number; // 0.5 – 1.2
  liveLang: 'en' | 'bn';
  liveVoice: boolean;
  fontSize: 'sm' | 'md' | 'lg';
  theme: 'auto' | 'light' | 'dark'; // auto = phone er setting onujayi
  arrivalDate: string; // YYYY-MM-DD, Korea pouchanor din
  name: string; // template e [naam] auto fill
  lang: Lang; // 🌐 app er bhasha
  clock24: boolean; // 🕐 24 ghontar ghori (na hole 12 ghonta: সকাল 10:30)
  showClock: boolean; // Home e Bangladesh ⇄ Korea ghori
}

export const DEFAULT_SETTINGS: Settings = {
  speechRate: 0.85,
  liveLang: 'en',
  liveVoice: false,
  fontSize: 'md',
  theme: 'auto',
  arrivalDate: '2027-03-01',
  name: '',
  lang: 'bn',
  clock24: false,
  showClock: true,
};

export const getSettings = (): Settings => ({
  ...DEFAULT_SETTINGS,
  ...load<Partial<Settings>>('kl.settings', {}),
});

export function useSettings() {
  const [stored, setStored] = useStored<Partial<Settings>>('kl.settings', {});
  const settings: Settings = { ...DEFAULT_SETTINGS, ...stored };
  const update = (patch: Partial<Settings>) => setStored(prev => ({ ...prev, ...patch }));
  return [settings, update] as const;
}
