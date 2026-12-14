// 🕐 Bangladesh ⇄ Korea shomoy. Phone je desh ei thakuk, Intl diye thik desher shomoy ber kori.
import { useEffect, useState } from 'react';
import { isEn, t } from './i18n';

export const ZONES = { bd: 'Asia/Dhaka', kr: 'Asia/Seoul' } as const;
export type ZoneId = keyof typeof ZONES;

export const zoneName = (z: ZoneId) => (z === 'bd' ? t('বাংলাদেশ', 'Bangladesh') : t('দক্ষিণ কোরিয়া', 'South Korea'));
/** "বাংলাদেশের / কোরিয়ার" (shombondho) */
export const zoneOf = (z: ZoneId) => (z === 'bd' ? t('বাংলাদেশের', "Bangladesh's") : t('কোরিয়ার', "Korea's"));
/** "বাংলাদেশে / কোরিয়ায়" (kothay) */
export const zoneIn = (z: ZoneId) => (z === 'bd' ? t('বাংলাদেশে', 'in Bangladesh') : t('কোরিয়ায়', 'in Korea'));
export const zoneFlag = (z: ZoneId) => (z === 'bd' ? '🇧🇩' : '🇰🇷');

export interface ZoneParts {
  y: number;
  mo: number;
  d: number;
  h: number; // 0–23
  m: number;
  s: number;
}

const fmtCache = new Map<string, Intl.DateTimeFormat>();
function partsFmt(tz: string) {
  let f = fmtCache.get(tz);
  if (!f) {
    f = new Intl.DateTimeFormat('en-US', {
      timeZone: tz,
      hourCycle: 'h23',
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
      second: 'numeric',
    });
    fmtCache.set(tz, f);
  }
  return f;
}

/** Oi desh e ekhon kota baje (ghonta, minute, din...) */
export function partsIn(z: ZoneId, date = new Date()): ZoneParts {
  const get: Record<string, number> = {};
  for (const p of partsFmt(ZONES[z]).formatToParts(date)) if (p.type !== 'literal') get[p.type] = Number(p.value);
  return { y: get.year, mo: get.month, d: get.day, h: get.hour % 24, m: get.minute, s: get.second };
}

/** UTC theke koto minute agiye (Bangladesh +360, Korea +540). Dui desh ei daylight saving nei. */
export function offsetMinutes(z: ZoneId, date = new Date()): number {
  const p = partsIn(z, date);
  const asUtc = Date.UTC(p.y, p.mo - 1, p.d, p.h, p.m, p.s);
  const real = Math.floor(date.getTime() / 1000) * 1000;
  return Math.round((asUtc - real) / 60000);
}

/** Korea Bangladesh er cheye koto minute agiye (180 = 3 ghonta) */
export const krAheadMinutes = (date = new Date()) => offsetMinutes('kr', date) - offsetMinutes('bd', date);

/** Diner kon shomoy: Bangla te ভোর/সকাল/দুপুর..., English e AM/PM */
export function dayPart(h: number): string {
  if (isEn()) return h < 12 ? 'AM' : 'PM';
  if (h < 4) return t('রাত', 'night');
  if (h < 6) return t('ভোর', 'dawn');
  if (h < 12) return t('সকাল', 'morning');
  if (h < 15) return t('দুপুর', 'noon');
  if (h < 18) return t('বিকেল', 'afternoon');
  if (h < 20) return t('সন্ধ্যা', 'evening');
  return t('রাত', 'night');
}

export const dayIcon = (h: number) => (h >= 5 && h < 7 ? '🌅' : h >= 7 && h < 17 ? '☀️' : h >= 17 && h < 19 ? '🌇' : '🌙');

const pad = (n: number) => String(n).padStart(2, '0');

/** "10:42 AM" (design er moto, dui bhashatei) / 24h e "10:42". sec dile ":05" o. */
export function formatClock(h: number, m: number, h24: boolean, s?: number): string {
  const sec = s === undefined ? '' : `:${pad(s)}`;
  if (h24) return `${pad(h)}:${pad(m)}${sec}`;
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${pad(m)}${sec} ${h < 12 ? 'AM' : 'PM'}`;
}

/** "Mon, Dec 14" (short) / "Monday, December 14": design er moto */
export function formatDay(z: ZoneId, date = new Date(), short = false): string {
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: ZONES[z],
      weekday: short ? 'short' : 'long',
      day: 'numeric',
      month: short ? 'short' : 'long',
    }).format(date);
  } catch {
    const p = partsIn(z, date);
    return `${p.d}/${p.mo}`;
  }
}

/** "3 ঘণ্টা" / "3 hours" (adh ghonta hole "3 ঘণ্টা 30 মিনিট") */
export function formatDiff(min: number): string {
  const a = Math.abs(min);
  const h = Math.floor(a / 60);
  const m = a % 60;
  const hs = h ? t(`${h} ঘণ্টা`, `${h} hour${h === 1 ? '' : 's'}`) : '';
  const ms = m ? t(`${m} মিনিট`, `${m} min`) : '';
  return [hs, ms].filter(Boolean).join(' ') || t('0 মিনিট', '0 min');
}

export interface Converted {
  h: number;
  m: number;
  /** -1 = ager din, 0 = shei din, +1 = porer din */
  dayShift: number;
}

/** Ek desher "HH:MM" → onno desher shomoy */
export function convertTime(hhmm: string, from: ZoneId, to: ZoneId, date = new Date()): Converted | null {
  const match = /^(\d{1,2}):(\d{2})/.exec(hhmm);
  if (!match) return null;
  const h = Number(match[1]);
  const m = Number(match[2]);
  if (h > 23 || m > 59) return null;
  const total = h * 60 + m + offsetMinutes(to, date) - offsetMinutes(from, date);
  const dayShift = Math.floor(total / 1440);
  const inDay = ((total % 1440) + 1440) % 1440;
  return { h: Math.floor(inDay / 60), m: inDay % 60, dayShift };
}

export const dayShiftLabel = (shift: number) =>
  shift > 0 ? t('পরের দিন', 'next day') : shift < 0 ? t('আগের দিন', 'previous day') : t('একই দিন', 'same day');

/** Bari te (Bangladesh e) ekhon phone kora jay? Shokal 8 ta theke rat 10 ta (ghumer shomoy na). */
export const CALL_FROM = 8;
export const CALL_TO = 22;
export const isCallTime = (bdHour: number) => bdHour >= CALL_FROM && bdHour < CALL_TO;

/** Proti `ms` e notun Date (ghori cholar jonno). Page lukano thakle thame, firle shathe shathe update. */
export function useNow(ms = 1000): Date {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const tick = () => setNow(new Date());
    let id = window.setInterval(tick, ms);
    const onVis = () => {
      window.clearInterval(id);
      if (document.visibilityState === 'visible') {
        tick();
        id = window.setInterval(tick, ms);
      }
    };
    document.addEventListener('visibilitychange', onVis);
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [ms]);
  return now;
}
