import { useMemo } from 'react';
import { plan, planTaskKey } from '../data/plan';
import { useEditable } from './editable';
import { load } from './storage';

export interface PlanItem {
  id: string;
  text: string;
  done: boolean;
}

export interface PlanNote {
  id: string;
  title: string;
  sub: string;
  color: string; // '' | t1..t8
  body: string; // free note
  items: PlanItem[];
}

export const PLAN_NOTES_KEY = 'kl.planNotes';
/** Purono version er tick (Week/task index dhore) — migrate er jonno */
const LEGACY_KEY = 'kl.plan';

const DEFAULT_COLORS = ['t1', 't1', 't3', 't3', 't5', 't5', 't2', 't2', 't4', 't4', 't7'];

/** Default 11 week plan → note; purono tick thakle shegulo done hishebe ashe */
export function seedNotes(): PlanNote[] {
  const legacy = load<Record<string, boolean>>(LEGACY_KEY, {});
  return plan.map((w, wi) => ({
    id: `w${w.week}`,
    title: `Week ${w.week}`,
    sub: w.phase,
    color: DEFAULT_COLORS[wi] ?? '',
    body: '',
    items: w.tasks.map((t, i) => ({ id: planTaskKey(w.week, i), text: t, done: !!legacy[planTaskKey(w.week, i)] })),
  }));
}

export function planStats(notes: PlanNote[]) {
  const items = notes.flatMap(n => n.items);
  const done = items.filter(i => i.done).length;
  const total = items.length;
  const currentNote = notes.find(n => n.items.some(i => !i.done));
  const currentItem = currentNote?.items.find(i => !i.done);
  return { done, total, pct: total ? Math.round((done / total) * 100) : 0, currentNote, currentItem };
}

export function usePlanNotes() {
  const seed = useMemo(seedNotes, []);
  return useEditable<PlanNote[]>(PLAN_NOTES_KEY, seed);
}
