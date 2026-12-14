import type { SrsRecord, VocabCard } from '../data/types';
import { builtInVocab } from '../data/vocab';
import { addDays, localDate } from './date';

// Leitner box: 0 = notun, 1..5 = joto boro toto deri te ashbe
export const INTERVAL_DAYS = [0, 1, 3, 7, 14, 30];

/** "Jantam" → box +1, "Bhule gesi" → box 1 e fere jay */
export function review(box: number, correct: boolean): SrsRecord {
  const newBox = correct ? Math.min(box + 1, 5) : 1;
  return { box: newBox, due: addDays(localDate(), INTERVAL_DAYS[newBox]) };
}

export const isDue = (rec: SrsRecord | undefined, today = localDate()) => !rec || rec.due <= today;

export function allCards(custom: VocabCard[]): VocabCard[] {
  return [...builtInVocab, ...custom];
}

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
