// Hangul syllable = 0xAC00 + (initial × 21 + medial) × 28 + final
export const INITIAL = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'; // 19
export const MEDIAL = 'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ'; // 21
export const FINAL = ' ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ'; // 28 (prothom ta = nai)

const ROM_I = ['g', 'kk', 'n', 'd', 'tt', 'r', 'm', 'b', 'pp', 's', 'ss', '', 'j', 'jj', 'ch', 'k', 't', 'p', 'h'];
const ROM_M = ['a', 'ae', 'ya', 'yae', 'eo', 'e', 'yeo', 'ye', 'o', 'wa', 'wae', 'oe', 'yo', 'u', 'wo', 'we', 'wi', 'yu', 'eu', 'ui', 'i'];
const ROM_F = ['', 'k', 'k', 'k', 'n', 'n', 'n', 't', 'l', 'k', 'm', 'l', 'l', 'l', 'p', 'l', 'm', 'p', 'p', 't', 't', 'ng', 't', 't', 'k', 't', 'p', 't'];

const BASE = 0xac00;
const LAST = 11171;

export const isSyllable = (ch: string) => {
  const c = ch.charCodeAt(0) - BASE;
  return c >= 0 && c <= LAST;
};

/** compose('ㅎ','ㅏ','ㄴ') → "한" */
export function compose(i: string, m: string, f = ' '): string {
  const ii = INITIAL.indexOf(i);
  const mi = MEDIAL.indexOf(m);
  const fi = Math.max(0, FINAL.indexOf(f));
  if (ii < 0 || mi < 0) return '';
  return String.fromCharCode(BASE + (ii * 21 + mi) * 28 + fi);
}

/** "한" → { i: 'ㅎ', m: 'ㅏ', f: 'ㄴ' } */
export function decompose(ch: string): { i: number; m: number; f: number } | null {
  const c = ch.charCodeAt(0) - BASE;
  if (c < 0 || c > LAST) return null;
  return { i: Math.floor(c / 588), m: Math.floor((c % 588) / 28), f: c % 28 };
}

/** "한국" → "ㅎㅏㄴㄱㅜㄱ" (space/punctuation bad) — pronunciation score er jonno */
export function toJamo(text: string): string {
  let out = '';
  for (const ch of text.replace(/[\s.,?!~'"]/g, '')) {
    const d = decompose(ch);
    if (!d) {
      out += ch;
      continue;
    }
    out += INITIAL[d.i] + MEDIAL[d.m] + (d.f ? FINAL[d.f] : '');
  }
  return out;
}

/** Shohoj romanization (연음 dhore: "한국어" → "hangugeo", "살아요" → "sarayo"; onno sound change dhore na) */
export function romanize(text: string): string {
  const chars = [...text];
  let out = '';
  let carry: string | null = null; // ager syllable er final ekhane initial hoye boshe (연음)
  chars.forEach((ch, k) => {
    const d = decompose(ch);
    if (!d) {
      out += ch;
      carry = null;
      return;
    }
    const initial: string = carry ?? ROM_I[d.i];
    carry = null;
    let final = ROM_F[d.f];
    const nx = k + 1 < chars.length ? decompose(chars[k + 1]) : null;
    // 연음: porer syllable ㅇ (chup) diye shuru hole final ta shekhane chole jay: 살아요 → sa-ra-yo
    if (d.f && nx && nx.i === 11 && LIAISON[d.f]) {
      const [stay, move] = LIAISON[d.f]!;
      final = stay;
      carry = move;
    }
    out += initial + ROM_M[d.m] + final;
  });
  return out;
}

/** Final → [je tuku thake, je tuku porer ㅇ er jaygay jay]. ㅇ final (index 21) jay na. */
const LIAISON: ([string, string] | null)[] = [
  null, ['', 'g'], ['', 'kk'], ['k', 's'], ['', 'n'], ['n', 'j'], ['', 'n'], ['', 'd'], ['', 'r'], ['l', 'g'], ['l', 'm'], ['l', 'b'], ['l', 's'],
  ['l', 't'], ['l', 'p'], ['', 'r'], ['', 'm'], ['', 'b'], ['p', 's'], ['', 's'], ['', 'ss'], null, ['', 'j'], ['', 'ch'], ['', 'k'], ['', 't'], ['', 'p'],
  ['', ''],
];

/** "집" → [{ch:'ㅈ', rom:'j', pos:'i'}, {ch:'ㅣ', rom:'i', pos:'m'}, {ch:'ㅂ', rom:'p', pos:'f'}] — course e oikkhor bhenge dekhanor jonno */
export function jamoParts(syl: string): { ch: string; rom: string; pos: 'i' | 'm' | 'f' }[] {
  const d = decompose(syl);
  if (!d) return [];
  const parts: { ch: string; rom: string; pos: 'i' | 'm' | 'f' }[] = [
    { ch: INITIAL[d.i], rom: ROM_I[d.i], pos: 'i' },
    { ch: MEDIAL[d.m], rom: ROM_M[d.m], pos: 'm' },
  ];
  if (d.f) parts.push({ ch: FINAL[d.f], rom: ROM_F[d.f], pos: 'f' });
  return parts;
}
