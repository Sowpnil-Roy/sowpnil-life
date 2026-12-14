const DIGITS = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];
const SMALL = ['', '십', '백', '천'];
const BIG = ['', '만', '억', '조'];

/** 12500 → "만 이천오백"  (dam bolle shathe "원" jog koro) */
export function sinoKorean(n: number): string {
  if (n === 0) return '영';
  const parts: string[] = [];
  let i = 0;
  while (n > 0) {
    const chunk = n % 10000;
    if (chunk) {
      let s = '';
      const ds = String(chunk).padStart(4, '0');
      for (let j = 0; j < 4; j++) {
        const d = Number(ds[j]);
        if (!d) continue;
        const unit = SMALL[3 - j];
        s += (d === 1 && unit ? '' : DIGITS[d]) + unit; // 1000 = 천, 일천 na
      }
      if (i === 1 && chunk === 1) s = ''; // 10000 = 만, 일만 na
      parts.unshift(s + BIG[i]);
    }
    n = Math.floor(n / 10000);
    i++;
  }
  return parts.join(' ');
}

export const wonReading = (n: number) => `${sinoKorean(n)} 원`;

export const formatWon = (n: number) => `₩${n.toLocaleString('en-US')}`;

export type Level = 'easy' | 'medium' | 'hard';

/** Dokane jemon dam dekhbe temon random dam */
export function randomPrice(level: Level): number {
  const r = (min: number, max: number, step: number) =>
    Math.round((min + Math.random() * (max - min)) / step) * step;
  if (level === 'easy') return Math.max(100, r(100, 10_000, 100));
  if (level === 'medium') return Math.max(1000, r(1_000, 100_000, 500));
  return Math.max(10_000, r(10_000, 2_000_000, 10));
}

/** "만 이천오백 원" / "12,500원" / "12500" duitai dhore compare */
export function normalizeAnswer(s: string): string {
  return s.replace(/[\s,원₩.]/g, '');
}

export function digitsOf(s: string): number | null {
  const d = s.replace(/[^\d]/g, '');
  return d ? Number(d) : null;
}

/** Native Korean (하나, 둘...) — gona, boyosh, ghonta */
export const nativeNumbers: [number, string, string][] = [
  [1, '하나 (한)', 'hana (han)'],
  [2, '둘 (두)', 'dul (du)'],
  [3, '셋 (세)', 'set (se)'],
  [4, '넷 (네)', 'net (ne)'],
  [5, '다섯', 'daseot'],
  [6, '여섯', 'yeoseot'],
  [7, '일곱', 'ilgop'],
  [8, '여덟', 'yeodeol'],
  [9, '아홉', 'ahop'],
  [10, '열', 'yeol'],
  [20, '스물 (스무)', 'seumul'],
  [30, '서른', 'seoreun'],
];

/* ============ 🎯 Level system (easy → hard) ============ */

export type NumSystem = 'sino' | 'native';

export interface NumLevel {
  id: string;
  label: string;
  /** Bangla; dekhanor shomoy tx() (English: src/i18n/en/misc.ts) */
  sub: string;
  min: number;
  max: number;
  step: number;
  /** Dam hishebe (₩ ... 원) naki shudhu shongkha */
  won: boolean;
}

export const LEVELS: Record<NumSystem, NumLevel[]> = {
  sino: [
    { id: 's1', label: '1–10', sub: 'একদম শুরু: 일, 이, 삼', min: 1, max: 10, step: 1, won: false },
    { id: 's2', label: '11–99', sub: 'দুই অঙ্ক: 이십오', min: 11, max: 99, step: 1, won: false },
    { id: 's3', label: '100–999', sub: '백 (শত)', min: 100, max: 999, step: 1, won: false },
    { id: 's4', label: '₩1,000–9,900', sub: 'ছোট দাম, 천', min: 1000, max: 9900, step: 100, won: true },
    { id: 's5', label: '₩10,000–99,500', sub: '만 (দশ হাজার)', min: 10000, max: 99500, step: 500, won: true },
    { id: 's6', label: '₩100,000+', sub: 'বড় দাম (ভাড়া, ফোন)', min: 100000, max: 2000000, step: 10, won: true },
  ],
  native: [
    { id: 'n1', label: '1–10', sub: '하나, 둘, 셋', min: 1, max: 10, step: 1, won: false },
    { id: 'n2', label: '11–20', sub: '열하나 … 스물', min: 11, max: 20, step: 1, won: false },
    { id: 'n3', label: '21–99', sub: 'বয়স, গোনা', min: 21, max: 99, step: 1, won: false },
  ],
};

/** Ek level e eto bar tana thik hole porer level khule */
export const STREAK_TO_UNLOCK = 5;

export function randomIn(l: NumLevel, not?: number): number {
  const steps = Math.floor((l.max - l.min) / l.step) + 1;
  for (let i = 0; i < 10; i++) {
    const n = l.min + Math.floor(Math.random() * steps) * l.step;
    if (n !== not) return n;
  }
  return l.min;
}

const NATIVE_ONES = ['', '하나', '둘', '셋', '넷', '다섯', '여섯', '일곱', '여덟', '아홉'];
const NATIVE_TENS = ['', '열', '스물', '서른', '마흔', '쉰', '예순', '일흔', '여든', '아흔'];

/** 25 → "스물다섯" (1–99) */
export function nativeKorean(n: number): string {
  if (n < 1 || n > 99) return sinoKorean(n);
  return NATIVE_TENS[Math.floor(n / 10)] + NATIVE_ONES[n % 10];
}

export function readingOf(n: number, system: NumSystem, won: boolean): string {
  const r = system === 'native' ? nativeKorean(n) : sinoKorean(n);
  return won ? `${r} 원` : r;
}

/** Hint: 12500 → [만 (10,000), 이천 (2,000), 오백 (500)] */
export function breakdown(n: number, system: NumSystem): { value: number; ko: string }[] {
  if (system === 'native') {
    const parts = [Math.floor(n / 10) * 10, n % 10].filter(Boolean);
    return parts.map(v => ({ value: v, ko: v >= 10 ? NATIVE_TENS[v / 10] : NATIVE_ONES[v] }));
  }
  const parts: number[] = [];
  const man = Math.floor(n / 10000);
  if (man) parts.push(man * 10000);
  let rest = n % 10000;
  for (const place of [1000, 100, 10, 1]) {
    const d = Math.floor(rest / place);
    if (d) parts.push(d * place);
    rest %= place;
  }
  return parts.map(v => ({ value: v, ko: sinoKorean(v) }));
}

export const formatNum = (n: number, won: boolean) => (won ? formatWon(n) : n.toLocaleString('en-US'));
