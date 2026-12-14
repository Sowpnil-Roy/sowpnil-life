import {
  alwaysQuestions,
  ARC_DEADLINE_DAYS,
  budgetGroups,
  coverItems,
  officeEmail,
  setupPhases,
  setupSteps,
  type CoverAnswer,
} from '../data/money';
import type { BudgetGroup, BudgetLine, Currency, SetupStep } from '../data/types';
import { convert, MANUAL_RATES_KEY, RATES_KEY, type Rates } from './currency';
import { addDays, daysBetween, localDate } from './date';
import { load, remove, save } from './storage';
import { useStored } from './useStored';

/** Shob key "kl.money." diye shuru, tai Backup e automatic chole ashe. */
export const MONEY_KEYS = {
  setup: 'kl.money.setup',
  arrivalDate: 'kl.money.arrivalDate',
  scholarship: 'kl.money.scholarship',
  budget: 'kl.money.budget',
  converter: 'kl.money.converter',
  cashPlan: 'kl.money.cashPlan',
  cash: 'kl.money.cash',
  apps: 'kl.money.apps',
  rates: RATES_KEY,
  manualRates: MANUAL_RATES_KEY,
} as const;

export type TickMap = Record<string, boolean>;

/* ============ Purono "First 30 Days" → Arrival Setup ============ */

const LEGACY_CHECKLIST_KEY = 'kl.checklist';

/**
 * Purono kl.checklist er tick kl.money.setup e niye ashe (id same), tarpor purono key muche dey.
 * App shuru howar age chole, tai purono backup import korleo tick harabe na.
 */
export function migrateLegacyChecklist() {
  try {
    if (localStorage.getItem(LEGACY_CHECKLIST_KEY) === null) return;
    const old = load<TickMap>(LEGACY_CHECKLIST_KEY, {});
    const merged = { ...load<TickMap>(MONEY_KEYS.setup, {}) };
    for (const [id, v] of Object.entries(old)) if (v) merged[id] = true;
    save(MONEY_KEYS.setup, merged);
    remove(LEGACY_CHECKLIST_KEY);
  } catch {
    /* storage blocked: kichu korar nei */
  }
}

/* ============ ✅ Setup ============ */

export const countDone = (ids: string[], ticks: TickMap) => ids.filter(id => ticks[id]).length;

export const stepsOf = (phase: SetupStep['phase']) => setupSteps.filter(s => s.phase === phase);

export function useSetupProgress() {
  const [ticks] = useStored<TickMap>(MONEY_KEYS.setup, {});
  const done = countDone(
    setupSteps.map(s => s.id),
    ticks,
  );
  const byPhase = setupPhases.map(p => {
    const ids = stepsOf(p.id).map(s => s.id);
    return { ...p, done: countDone(ids, ticks), total: ids.length };
  });
  return { done, total: setupSteps.length, byPhase };
}

/** Arrival + 90 din. Arrival na dile null. */
export function arcDeadline(arrival: string, today = localDate()) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(arrival)) return null;
  const deadline = addDays(arrival, ARC_DEADLINE_DAYS);
  return { deadline, daysLeft: daysBetween(today, deadline) };
}

/* ============ 🎓 Scholarship ============ */

export interface Scholarship {
  name: string;
  covers: Record<string, CoverAnswer>;
  stipend: number;
  currency: Currency;
  payDay: string; // mash er koto tarikh
  firstPayMonth: string; // "2027-03"
  notes: string;
  myName: string; // Academic Prep e naam na thakle
}

export const EMPTY_SCHOLARSHIP: Scholarship = {
  name: '',
  covers: {},
  stipend: 0,
  currency: 'KRW',
  payDay: '',
  firstPayMonth: '',
  notes: '',
  myName: '',
};

export const coverOf = (s: Scholarship, id: string): CoverAnswer => s.covers?.[id] ?? 'unknown';

export function buildQuestions(s: Scholarship) {
  const unknown = coverItems.filter(c => coverOf(s, c.id) === 'unknown').map(c => ({ bn: c.qBn, en: c.qEn }));
  return [...unknown, ...alwaysQuestions];
}

export function buildOfficeEmail(name: string, scholarshipName: string, questions: { en: string }[]) {
  const fill = (t: string) =>
    t
      .replace(/\[name\]/g, name.trim() || '[name]')
      .replace(/\[scholarshipName\]/g, scholarshipName.trim() || '[scholarship name]')
      .replace('[questions]', questions.map((q, i) => `${i + 1}. ${q.en}`).join('\n'));
  return { subject: fill(officeEmail.subject), body: fill(officeEmail.body) };
}

/* ============ 💵 Budget ============ */

type GroupId = BudgetGroup['id'];

export interface BudgetState {
  values: Record<string, { amount: number; currency: Currency }>;
  custom: Partial<Record<GroupId, BudgetLine[]>>;
  haveBdt: number; // "Amar kache ache"
}

export const EMPTY_BUDGET: BudgetState = { values: {}, custom: {}, haveBdt: 0 };

/** Data er line + user er amount + custom line */
export function resolveGroups(state: BudgetState): BudgetGroup[] {
  return budgetGroups.map(g => ({
    ...g,
    lines: [
      ...g.lines.map(l => ({ ...l, ...(state.values?.[l.id] ?? {}) })),
      ...(state.custom?.[g.id] ?? []).map(l => ({ ...l, custom: true })),
    ],
  }));
}

/** Line gulo ek currency te jog. Rate chara convert kora na gele null. */
export function sumIn(lines: Pick<BudgetLine, 'amount' | 'currency'>[], to: Currency, rates: Rates | null): number | null {
  let total = 0;
  for (const l of lines) {
    if (!l.amount) continue;
    if (l.currency === to) total += l.amount;
    else if (!rates) return null;
    else total += convert(l.amount, l.currency, to, rates);
  }
  return total;
}

export const toCurrency = (amount: number, from: Currency, to: Currency, rates: Rates | null) =>
  from === to ? amount : rates ? convert(amount, from, to, rates) : null;

/** Stipend − proti mash er khoroch */
export function useMonthlyBalance(rates: Rates | null) {
  const [scholarship] = useStored<Scholarship>(MONEY_KEYS.scholarship, EMPTY_SCHOLARSHIP);
  const [budget] = useStored<BudgetState>(MONEY_KEYS.budget, EMPTY_BUDGET);
  const monthly = resolveGroups(budget).find(g => g.id === 'monthly')!;
  const stipend = scholarship.stipend || 0;
  const hasData = stipend > 0 || monthly.lines.some(l => l.amount > 0);
  const balanceIn = (to: Currency) => {
    const income = toCurrency(stipend, scholarship.currency, to, rates);
    const costs = sumIn(monthly.lines, to, rates);
    return income === null || costs === null ? null : income - costs;
  };
  return { hasData, stipend, stipendCurrency: scholarship.currency, krw: balanceIn('KRW'), bdt: balanceIn('BDT') };
}

/* ============ Number input ============ */

/** "1,250,000" → 1250000. Negative/vul hole 0. */
export function parseAmount(s: string): number {
  const n = Number(s.replace(/[^\d.]/g, ''));
  return Number.isFinite(n) && n > 0 ? n : 0;
}

/** Type korar shomoy comma boshay: "1250000.5" → "1,250,000.5" */
export function groupDigits(raw: string): string {
  const clean = raw.replace(/[^\d.]/g, '');
  const dot = clean.indexOf('.');
  const int = (dot >= 0 ? clean.slice(0, dot) : clean).replace(/^0+(?=\d)/, '');
  const dec = dot >= 0 ? `.${clean.slice(dot + 1).replace(/\./g, '').slice(0, 2)}` : '';
  return int.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + dec;
}
