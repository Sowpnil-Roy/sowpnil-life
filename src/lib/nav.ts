// App er shob navigation ek jaygay: BottomNav (mobile), SideNav (desktop) ar More page eta-i use kore.
import type { IconName } from '../components/Icon';

import { t } from './i18n';

/** Duto bhashar naam. Dekhanor shomoy label() diye nao (render er shomoy). */
export interface Named {
  bn: string;
  en: string;
}
export const label = (x: Named) => t(x.bn, x.en);

export interface MainTab extends Named {
  to: string;
  icon: IconName | '가';
  /** Design er Korean akkhor icon */
  glyph: string;
  end: boolean;
}

export const mainTabs: MainTab[] = [
  { to: '/', icon: 'home', glyph: '홈', bn: 'হোম', en: 'Home', end: true },
  { to: '/hangul', icon: '가', glyph: '가', bn: 'হাঙ্গুল', en: 'Hangul', end: false },
  { to: '/phrases', icon: 'chat', glyph: '문', bn: 'বাক্য', en: 'Phrases', end: false },
  { to: '/cards', icon: 'cards', glyph: '카', bn: 'কার্ড', en: 'Cards', end: false },
  { to: '/live', icon: 'globe', glyph: '라', bn: 'লাইভ', en: 'Live', end: false },
];

export interface NavTile extends Named {
  to: string;
  icon: string;
  /** Design er Korean akkhor icon */
  glyph: string;
}

export interface NavSection extends Named {
  id: string;
  tiles: NavTile[];
}

export const moreSections: NavSection[] = [
  {
    id: 'learn',
    bn: 'শেখা',
    en: 'Learn',
    tiles: [
      { to: '/plan', icon: '📅', glyph: '계', bn: 'পড়ার পরিকল্পনা', en: 'Study Plan' },
      { to: '/practice', icon: '🎤', glyph: '말', bn: 'বলার অনুশীলন', en: 'Speaking practice' },
      { to: '/numbers', icon: '🔢', glyph: '123', bn: 'সংখ্যার খেলা', en: 'Number game' },
      { to: '/cards?deck=smartfarm', icon: '🔬', glyph: '농', bn: 'স্মার্ট ফার্ম শব্দ', en: 'Smart Farm vocab' },
      { to: '/dialect', icon: '🗣️', glyph: '방', bn: 'আঞ্চলিক ভাষা', en: 'Dialect' },
      { to: '/academic', icon: '🎓', glyph: '연', bn: 'একাডেমিক প্রস্তুতি', en: 'Academic Prep' },
    ],
  },
  {
    id: 'live',
    bn: 'লাইভ সাহায্য',
    en: 'Live help',
    tiles: [
      { to: '/live', icon: '🌐', glyph: '라', bn: 'লাইভ অনুবাদক', en: 'Live Translator' },
      { to: '/live/transcripts', icon: '💾', glyph: '록', bn: 'ট্রান্সক্রিপ্ট', en: 'Transcripts' },
      { to: '/emergency', icon: '🚨', glyph: '급', bn: 'জরুরি', en: 'Emergency' },
    ],
  },
  {
    id: 'life',
    bn: 'কোরিয়ার জীবন',
    en: 'Life in Korea',
    tiles: [
      { to: '/money', icon: '💰', glyph: '₩', bn: 'টাকা ও সেটআপ', en: 'Money & Setup' },
      { to: '/money/setup', icon: '✅', glyph: '✓', bn: 'পৌঁছানোর পর সেটআপ', en: 'Arrival Setup' },
      { to: '/time', icon: '🕐', glyph: '시', bn: 'BD ⇄ কোরিয়া সময়', en: 'BD ⇄ Korea time' },
      { to: '/food', icon: '🥫', glyph: '식', bn: 'খাবার যাচাই', en: 'Food checker' },
      { to: '/garbage', icon: '🗑️', glyph: '쓰', bn: 'ময়লা ফেলার নিয়ম', en: 'Garbage guide' },
      { to: '/templates', icon: '✉️', glyph: '글', bn: 'মেসেজ টেমপ্লেট', en: 'Message templates' },
    ],
  },
  {
    id: 'settings',
    bn: 'সেটিংস',
    en: 'Settings',
    tiles: [{ to: '/settings', icon: '⚙️', glyph: '설', bn: 'সেটিংস + ব্যাকআপ', en: 'Settings + Backup' }],
  },
];

/** Kon link ta "active": je path shobcheye beshi mile (lomba match jete). Query (?deck=) o dhora hoy. */
export function activeNav(links: string[], pathname: string, search: string): string | null {
  let best: string | null = null;
  let bestScore = -1;
  for (const to of links) {
    const [path, query = ''] = to.split('?');
    const pathOk = path === '/' ? pathname === '/' : pathname === path || pathname.startsWith(path + '/');
    if (!pathOk) continue;
    if (query && !search.includes(query)) continue;
    const score = path.length * 2 + (query ? 1 : 0);
    if (score > bestScore) {
      best = to;
      bestScore = score;
    }
  }
  return best;
}
