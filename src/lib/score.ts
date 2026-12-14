import { toJamo } from './hangul';

const IGNORE = /[\s.,?!~'"/()]/;

function distance(a: string, b: string): number {
  // Levenshtein
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array<number>(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return dp[a.length][b.length];
}

function scoreOne(target: string, heard: string): number {
  const t = toJamo(target);
  const x = toJamo(heard);
  return Math.round(Math.max(0, 1 - distance(t, x) / Math.max(t.length, x.length, 1)) * 100);
}

/** Jamo level e compare kore 0–100 score */
export function pronunciationScore(target: string, heard: string[]): number {
  return bestMatch(target, heard).score;
}

/** Shob alternative er moddhe best ta */
export function bestMatch(target: string, heard: string[]): { score: number; text: string } {
  let best = { score: 0, text: heard[0] ?? '' };
  for (const h of heard) {
    const s = scoreOne(target, h);
    if (s > best.score) best = { score: s, text: h };
  }
  return best;
}

export type ScoreLevel = 'great' | 'good' | 'retry';
export const scoreLevel = (score: number): ScoreLevel => (score >= 90 ? 'great' : score >= 70 ? 'good' : 'retry');

/** Target er prottek syllable thik bola hoyeche kina (bhul gulo laal dekhanor jonno) */
export function syllableMarks(target: string, heard: string): { ch: string; ok: boolean }[] {
  const chars = [...target];
  const pos: number[] = [];
  const t: string[] = [];
  chars.forEach((c, i) => {
    if (!IGNORE.test(c)) {
      pos.push(i);
      t.push(c);
    }
  });
  const h = [...heard].filter(c => !IGNORE.test(c));
  const n = t.length;
  const m = h.length;

  const dp = Array.from({ length: n + 1 }, (_, i) => Array.from({ length: m + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)));
  for (let i = 1; i <= n; i++)
    for (let j = 1; j <= m; j++)
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (t[i - 1] === h[j - 1] ? 0 : 1));

  // Backtrace: kon target syllable match hoyeche
  const ok = Array<boolean>(n).fill(false);
  let i = n;
  let j = m;
  while (i > 0 && j > 0) {
    if (t[i - 1] === h[j - 1] && dp[i][j] === dp[i - 1][j - 1]) {
      ok[i - 1] = true;
      i--;
      j--;
    } else if (dp[i][j] === dp[i - 1][j - 1] + 1) {
      i--;
      j--;
    } else if (dp[i][j] === dp[i - 1][j] + 1) {
      i--;
    } else {
      j--;
    }
  }

  const okAt = new Map(pos.map((p, k) => [p, ok[k]]));
  return chars.map((ch, p) => ({ ch, ok: okAt.get(p) ?? true }));
}
