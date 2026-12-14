// Proti page er navy hero banner er Korean akkhor (glyph) ar ek line er bornona: design zip theke.
// Page nije desc/glyph/badge dile seta-i age.
import { t } from './i18n';

export type GlyphTone = 'accent' | 'white' | 'mint' | 'sky' | 'lilac' | 'pink' | 'butter';

export interface PageMeta {
  glyph: string;
  tone?: GlyphTone;
  desc?: () => string;
  /** pura banner er rong (jorurি = lal) */
  banner?: 'navy' | 'red';
}

const META: Record<string, PageMeta> = {
  '/phrases': { glyph: '문' },
  '/cards': {
    glyph: '카',
    desc: () =>
      t(
        'লাইটনার বক্স দিয়ে রিভিউ — যেটা মনে আছে সেটা পরে আসে, যেটা ভুলেছ সেটা কালকে।',
        'Leitner-box review — what you remember comes back later, what you forgot comes back tomorrow.',
      ),
  },
  '/live': {
    glyph: '라',
    desc: () =>
      t(
        'START চাপো, তারপর যে কথা বলছে তার দিকে ফোন ধরো। কোনো লাইনে চাপলে সেটা ফ্ল্যাশকার্ডে যোগ হবে।',
        'Press START, then point the phone at the person speaking. Tap any line to add it to your flashcards.',
      ),
  },
  '/live/transcripts': {
    glyph: '록',
    desc: () => t('লাইভ অনুবাদকে কথা শেষে সেভ চাপলে কথোপকথন এখানে জমা থাকে।', 'Press Save in the Live Translator after a conversation and it is kept here.'),
  },
  '/more': {
    glyph: '⋯',
    desc: () => t('শেখা, লাইভ সাহায্য আর কোরিয়ার জীবনের সব টুল এক জায়গায়।', 'Every tool for learning, live help and life in Korea in one place.'),
  },
  '/plan': {
    glyph: '계',
    desc: () => t('সপ্তাহে সপ্তাহে ছোট ছোট কাজ। এক সপ্তাহ শেষ করলে পরেরটা খুলবে।', 'Small tasks week by week. Finish one week and the next one opens.'),
  },
  '/practice': {
    glyph: '말',
    desc: () => t('একটা বাক্য বাছো: শোনো → বলো → কত % মিলল দেখো।', 'Pick a sentence: listen → speak → see how many % matched.'),
  },
  '/numbers': {
    glyph: '123',
    desc: () =>
      t(
        'দাম, ফোন নম্বর, বয়স — কোরিয়ায় দুই রকম সংখ্যা চলে। লেভেল পার করে শেখো।',
        'Prices, phone numbers, age — Korea uses two number systems. Learn by passing levels.',
      ),
  },
  '/dialect': {
    glyph: '방',
    desc: () =>
      t(
        'জিনজু (진주) গিয়ংসাং-দো-তে। এখানে কথার সুর ওঠানামা করে, শব্দ ছোট হয়ে যায়। তুমি স্ট্যান্ডার্ড কোরিয়ান (표준어) বলবে, কিন্তু এগুলো জানলে শোনা সহজ হবে।',
        'Jinju (진주) is in Gyeongsang-do. Speech rises and falls here and words get shortened. You will speak standard Korean (표준어), but knowing these makes listening easier.',
      ),
  },
  '/emergency': {
    glyph: '급',
    tone: 'white',
    banner: 'red',
    desc: () => t('বিপদে এক চাপে কল। নিচের বাক্যগুলো শুনিয়েও সাহায্য চাইতে পারো।', 'Call with one tap in an emergency. You can also play the sentences below to ask for help.'),
  },
  '/food': {
    glyph: '식',
    desc: () =>
      t(
        'প্যাকেটের 원재료명 (উপাদান) তালিকা কপি/পেস্ট করো বা লেখো। Papago অ্যাপের ক্যামেরা দিয়ে প্যাকেট থেকে লেখা কপি করা যায়।',
        "Copy/paste or type the package's 원재료명 (ingredients) list. The Papago app's camera can copy text from a package.",
      ),
  },
  '/garbage': {
    glyph: '쓰',
    tone: 'mint',
    desc: () =>
      t(
        'কোরিয়ায় 분리수거 (ময়লা আলাদা করা) বাধ্যতামূলক। ভুল করলে জরিমানা হতে পারে! ডর্ম/এলাকাভেদে নিয়ম একটু আলাদা, তাই ডর্মে জিজ্ঞেস করো।',
        'In Korea 분리수거 (sorting rubbish) is compulsory. Mistakes can mean a fine! Rules differ a little by dorm/area, so ask at your dorm.',
      ),
  },
  '/templates': {
    glyph: '글',
    desc: () =>
      t(
        'নাম সেটিংস থেকে আপনা-আপনি বসে যায়। প্রফেসর, সিনিয়র, ডর্ম আর অফিসের জন্য রেডি মেসেজ।',
        'Your name is filled in from Settings. Ready messages for professors, seniors, the dorm and offices.',
      ),
  },
  '/settings': {
    glyph: '설',
    tone: 'lilac',
    desc: () => t('ভাষা, ঘড়ি, ভয়েস, থিম আর তোমার অগ্রগতির ব্যাকআপ।', 'Language, clock, voice, theme and a backup of your progress.'),
  },
  '/time': {
    glyph: '시',
    tone: 'sky',
    desc: () =>
      t(
        'কোরিয়া বাংলাদেশের চেয়ে ৩ ঘণ্টা এগিয়ে। কোনো দেশেই সারা বছর ঘড়ি বদলায় না (ডেলাইট সেভিং নেই)।',
        'Korea is 3 hours ahead of Bangladesh. Neither country changes its clocks during the year (no daylight saving).',
      ),
  },
  '/money': { glyph: '₩', desc: () => t('কোরিয়ায় টাকা আর থিতু হওয়া — সব এক জায়গায়।', 'Money and settling in Korea — all in one place.') },
  '/money/setup': { glyph: '✓', tone: 'mint' },
  '/money/scholarship': { glyph: '장', tone: 'pink' },
  '/money/budget': { glyph: '예' },
  '/money/converter': { glyph: '환', tone: 'sky' },
  '/money/cash': { glyph: '현' },
  '/money/apps': { glyph: '앱', tone: 'lilac' },
  '/academic': { glyph: '연' },
  '/academic/email': { glyph: '메', tone: 'pink' },
  '/academic/python': { glyph: '파', tone: 'accent' },
  '/academic/iot': { glyph: '사', tone: 'sky' },
  '/academic/reading': { glyph: '읽', tone: 'mint' },
  '/academic/lab': { glyph: '실', tone: 'lilac' },
  '/hangul': { glyph: '가' },
};

export function pageMeta(pathname: string): PageMeta | undefined {
  if (META[pathname]) return META[pathname];
  if (pathname.startsWith('/listen/')) return { glyph: '듣' };
  if (pathname.startsWith('/academic/s/')) return { glyph: '새', tone: 'butter' };
  return undefined;
}

/** Title er shuru theke emoji bad (design e icon hishebe emoji nei) */
/** Lekhar bhitorer shob emoji baad (design e emoji nai) */
export const noEmoji = (s: string) => s.replace(/(?:[\p{Extended_Pictographic}]|[\u{1F1E6}-\u{1F1FF}])\uFE0F?\s*/gu, '').trim();

export const stripEmoji = (s: string) => s.replace(/^[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}️‍☰]+\s*/u, '');

/** Bakko boi er bishoy er Korean akkhor (design: 인 일 식 쇼 ...) */
const CAT_GLYPH: Record<string, string> = {
  basics: '인', daily: '일', restaurant: '식', shopping: '쇼', transport: '버', bank: '은', hospital: '병',
  lab: '연', dorm: '집', cafe: '카', phone: '전', campus: '학', feel: '감',
};
export const catGlyph = (id: string) => CAT_GLYPH[id] ?? '문';
