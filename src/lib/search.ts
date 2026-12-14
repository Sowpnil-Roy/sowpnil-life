import { allPhrases } from '../data/phrases';
import type { Phrase, PhraseCategory } from '../data/types';
import { both } from './i18n';

const HANGUL = /[가-힣]/;

function norm(s: string) {
  return s.toLowerCase().replace(/[?!.,~]/g, '').trim();
}

export interface SearchHit {
  phrase: Phrase;
  category: PhraseCategory;
  score: number;
}

/** Korean, romanization, Banglish, Bangla script keyword — shob kichu te khoje */
export function searchPhrases(query: string, limit = 30): SearchHit[] {
  const q = norm(query);
  if (!q) return [];
  const tokens = q.split(/\s+/).filter(t => t.length >= 2 || HANGUL.test(t));

  const hits: SearchHit[] = [];
  for (const { phrase, category } of allPhrases) {
    // both(): Bangla + English dui bhashatei khoja jay
    const fields = [phrase.ko, phrase.rom, both(phrase.bn), both(phrase.note), ...(phrase.kw ?? [])].map(norm);
    const compactKo = phrase.ko.replace(/\s/g, '');
    let score = 0;
    if (fields.some(f => f.includes(q))) score += 10;
    if (compactKo.includes(q.replace(/\s/g, ''))) score += 5;
    for (const t of tokens) if (fields.some(f => f.includes(t))) score += 2;
    // Category naam diye o khoja jay: "hospital", "bank", "dorm"
    const catText = norm(`${both(category.title)} ${both(category.desc)} ${category.kw ?? ''}`);
    if (catText.includes(q) || tokens.some(t => t.length >= 3 && catText.includes(t))) score += 1;
    if (score > 0) hits.push({ phrase, category, score });
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, limit);
}
