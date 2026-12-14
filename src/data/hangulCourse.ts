/* 📚 Hangul step-by-step course: English alphabet theke shuru → oikkhor → shobdo (chhobi shoho) → bakko */

export interface JamoInfo {
  /** English e kemon shonay */
  en: string;
  bn: string;
  /** Mone rakhar kowshol (shape) */
  tip: string;
}

/** Prottek oikkhor: English er kon sound er moto, bangla, ar shape tip */
export const jamoInfo: Record<string, JamoInfo> = {
  // Consonant
  ㄱ: { en: 'g in "go" (শেষে k)', bn: 'গ / ক', tip: 'বন্দুকের (gun) মতো আকার → g' },
  ㄴ: { en: 'n in "no"', bn: 'ন', tip: 'নাকের (nose) পাশ থেকে দেখা আকার → n' },
  ㄷ: { en: 'd in "do" (শেষে t)', bn: 'দ / ত', tip: 'দরজার (door) মতো → d' },
  ㄹ: { en: 'r/l এর মাঝামাঝি ("radio", শেষে "l")', bn: 'র / ল', tip: 'আঁকাবাঁকা রাস্তা (road) → r' },
  ㅁ: { en: 'm in "mom"', bn: 'ম', tip: 'চারকোনা মুখ (mouth) → m' },
  ㅂ: { en: 'b in "boy" (শেষে p)', bn: 'ব / প', tip: 'বালতির (bucket) মতো → b' },
  ㅅ: { en: 's in "sun"', bn: 'স', tip: 'পাহাড়ের চূড়া (summit) → s' },
  ㅇ: { en: 'শুরুতে চুপ; শেষে "ng" (sing)', bn: 'শুরুতে চুপ, শেষে ং', tip: 'শূন্য (0) → শুরুতে কোনো আওয়াজ নেই' },
  ㅈ: { en: 'j in "jam"', bn: 'জ', tip: 'জগের (jug) মতো → j' },
  ㅊ: { en: 'ch in "church"', bn: 'ছ', tip: 'ㅈ-এর মাথায় একটা দাগ = বাতাস বেশি → ch' },
  ㅋ: { en: 'k in "kite" (বাতাস দিয়ে)', bn: 'খ', tip: 'ㄱ + একটা দাগ = জোরে k' },
  ㅌ: { en: 't in "top" (বাতাস দিয়ে)', bn: 'থ', tip: 'ㄷ + একটা দাগ = জোরে t' },
  ㅍ: { en: 'p in "pen" (বাতাস দিয়ে)', bn: 'ফ (প+হ)', tip: 'দুই পায়ের টেবিল → p' },
  ㅎ: { en: 'h in "hat"', bn: 'হ', tip: 'টুপি (hat) পরা মাথা → h' },
  ㄲ: { en: 'শক্ত k ("sky"-এর k)', bn: 'শক্ত ক্ক', tip: 'দুইটা ㄱ = শক্ত করে' },
  ㄸ: { en: 'শক্ত t ("stop"-এর t)', bn: 'শক্ত ত্ত', tip: 'দুইটা ㄷ = শক্ত করে' },
  ㅃ: { en: 'শক্ত p ("spy"-এর p)', bn: 'শক্ত প্প', tip: 'দুইটা ㅂ = শক্ত করে' },
  ㅆ: { en: 'শক্ত s ("see")', bn: 'শক্ত স্স', tip: 'দুইটা ㅅ = শক্ত করে' },
  ㅉ: { en: 'শক্ত j ("pizza"-এর zz)', bn: 'শক্ত চ্চ', tip: 'দুইটা ㅈ = শক্ত করে' },
  // Vowel
  ㅏ: { en: 'a in "father"', bn: 'আ', tip: 'দাঁড়ানো লাইন, ডানে দাগ → a' },
  ㅓ: { en: 'o in "son" / u in "up"', bn: 'অ (মুখ খোলা)', tip: 'দাঁড়ানো লাইন, বামে দাগ → eo' },
  ㅗ: { en: 'o in "go"', bn: 'ও', tip: 'শোয়া লাইন, উপরে দাগ → o' },
  ㅜ: { en: 'oo in "moon"', bn: 'উ', tip: 'শোয়া লাইন, নিচে দাগ → u' },
  ㅡ: { en: 'u in "put" (ঠোঁট সোজা)', bn: 'উ (ঠোঁট সোজা)', tip: 'শুধু শোয়া লাইন → eu' },
  ㅣ: { en: 'ee in "see"', bn: 'ই', tip: 'শুধু দাঁড়ানো লাইন → i' },
  ㅑ: { en: 'ya in "yard"', bn: 'ইয়া', tip: 'ㅏ-তে দুই দাগ = y যোগ → ya' },
  ㅕ: { en: 'yu in "young"', bn: 'ইয়ো (খোলা)', tip: 'ㅓ-তে দুই দাগ → yeo' },
  ㅛ: { en: 'yo in "yoga"', bn: 'ইয়ো', tip: 'ㅗ-তে দুই দাগ → yo' },
  ㅠ: { en: '"you"', bn: 'ইউ', tip: 'ㅜ-তে দুই দাগ → yu' },
  ㅐ: { en: 'a in "cat"', bn: 'এ্যা / এ', tip: 'ㅏ + ㅣ → ae' },
  ㅔ: { en: 'e in "bed"', bn: 'এ', tip: 'ㅓ + ㅣ → e (ㅐ-এর মতোই শোনায়)' },
  ㅒ: { en: '"yeah"', bn: 'ইয়ে', tip: 'ㅑ + ㅣ → yae' },
  ㅖ: { en: 'ye in "yes"', bn: 'ইয়ে', tip: 'ㅕ + ㅣ → ye' },
  ㅘ: { en: 'wa in "want"', bn: 'ওয়া', tip: 'ㅗ + ㅏ = o + a → wa' },
  ㅙ: { en: 'wa in "wag"', bn: 'ওয়ে', tip: 'ㅗ + ㅐ → wae' },
  ㅚ: { en: 'we in "wet"', bn: 'ওয়ে', tip: 'ㅗ + ㅣ → oe' },
  ㅝ: { en: 'wo in "won"', bn: 'ওয়', tip: 'ㅜ + ㅓ = u + eo → wo' },
  ㅞ: { en: 'we in "wet"', bn: 'ওয়ে', tip: 'ㅜ + ㅔ → we' },
  ㅟ: { en: '"we"', bn: 'উই', tip: 'ㅜ + ㅣ = u + i → wi' },
  ㅢ: { en: '"u-ee" (একসাথে)', bn: 'উই / ই', tip: 'ㅡ + ㅣ → ui' },
};

export type CourseStep =
  | { kind: 'intro'; title: string; text: string; parts?: string[]; result?: string; rom?: string }
  | { kind: 'letter'; ch: string; rom: string }
  | { kind: 'word'; ko: string; rom: string; en: string; bn: string; emoji: string }
  | { kind: 'sentence'; ko: string; rom: string; en: string; bn: string; emoji: string; pieces: { ko: string; en: string; bn: string }[] };

export interface Lesson {
  id: string;
  emoji: string;
  title: string;
  sub: string;
  steps: CourseStep[];
}

const L = (ch: string, rom: string): CourseStep => ({ kind: 'letter', ch, rom });
const W = (ko: string, rom: string, en: string, bn: string, emoji: string): CourseStep => ({ kind: 'word', ko, rom, en, bn, emoji });

export const course: Lesson[] = [
  {
    id: 'l1',
    emoji: '🧱',
    title: 'Hangul কীভাবে কাজ করে',
    sub: 'English-এর মতো অক্ষর, কিন্তু block-এ বসে',
    steps: [
      {
        kind: 'intro',
        title: 'English-এর মতোই অক্ষর জোড়া লাগে',
        text: 'English-এ h + a + n = "han"। Korean-এও ঠিক তাই: ㅎ (h) + ㅏ (a) + ㄴ (n) = 한 (han)। শুধু অক্ষরগুলো পাশাপাশি না বসে একটা ছোট block-এ বসে।',
        parts: ['ㅎ', 'ㅏ', 'ㄴ'],
        result: '한',
        rom: 'han',
      },
      {
        kind: 'intro',
        title: 'একটা block = একটা syllable',
        text: 'প্রতিটা block-এ থাকে: প্রথমে consonant, তারপর vowel। দরকার হলে নিচে আরেকটা consonant (একে বলে 받침)। ㄱ (g) + ㅏ (a) = 가 (ga)।',
        parts: ['ㄱ', 'ㅏ'],
        result: '가',
        rom: 'ga',
      },
      {
        kind: 'intro',
        title: 'আমরা কীভাবে শিখব',
        text: '১) কয়েকটা অক্ষর শিখব → ২) সেগুলো দিয়ে ছোট শব্দ পড়ব (ছবি সহ) → ৩) শব্দ জুড়ে বাক্য বানাব। প্রতিটা lesson-এর শেষে ছোট quiz। তাড়াহুড়ো নেই, ধীরে ধীরে! 💪',
      },
    ],
  },
  {
    id: 'l2',
    emoji: '🅰️',
    title: 'প্রথম ৫টা vowel',
    sub: 'ㅏ ㅓ ㅗ ㅜ ㅣ + চুপ ㅇ',
    steps: [
      {
        kind: 'intro',
        title: 'Vowel একা বসে না',
        text: 'Korean-এ vowel লিখতে সামনে একটা চুপ ㅇ বসাতে হয়। ㅇ শুরুতে কোনো আওয়াজ করে না, শুধু জায়গা ধরে রাখে। ㅇ + ㅏ = 아 (a)।',
        parts: ['ㅇ', 'ㅏ'],
        result: '아',
        rom: 'a',
      },
      L('ㅏ', 'a'),
      L('ㅓ', 'eo'),
      L('ㅗ', 'o'),
      L('ㅜ', 'u'),
      L('ㅣ', 'i'),
      W('아이', 'ai', 'child', 'বাচ্চা', '👶'),
      W('오이', 'oi', 'cucumber', 'শসা', '🥒'),
      W('이', 'i', 'tooth / two', 'দাঁত / দুই (2)', '🦷'),
      W('우아', 'ua', 'elegant', 'সুন্দর / মার্জিত', '💃'),
    ],
  },
  {
    id: 'l3',
    emoji: '🌳',
    title: 'প্রথম consonant',
    sub: 'ㄱ ㄴ ㄷ ㅁ → 나무, 고기',
    steps: [
      L('ㄱ', 'g'),
      L('ㄴ', 'n'),
      L('ㄷ', 'd'),
      L('ㅁ', 'm'),
      W('나', 'na', 'I / me', 'আমি', '🙋'),
      W('나무', 'namu', 'tree', 'গাছ', '🌳'),
      W('고기', 'gogi', 'meat', 'মাংস', '🍖'),
      W('누나', 'nuna', 'older sister (ছেলেদের)', 'বড় বোন', '👩'),
      W('어머니', 'eomeoni', 'mother', 'মা', '👩‍👧'),
      W('구두', 'gudu', 'shoes', 'জুতা', '👞'),
    ],
  },
  {
    id: 'l4',
    emoji: '🍌',
    title: 'আরো consonant',
    sub: 'ㄹ ㅂ ㅅ ㅈ ㅎ → 바나나, 하나',
    steps: [
      L('ㄹ', 'r/l'),
      L('ㅂ', 'b'),
      L('ㅅ', 's'),
      L('ㅈ', 'j'),
      L('ㅎ', 'h'),
      W('바나나', 'banana', 'banana', 'কলা', '🍌'),
      W('하나', 'hana', 'one', 'এক (1)', '1️⃣'),
      W('사자', 'saja', 'lion', 'সিংহ', '🦁'),
      W('바다', 'bada', 'sea', 'সমুদ্র', '🌊'),
      W('모자', 'moja', 'hat', 'টুপি', '🧢'),
      W('라디오', 'radio', 'radio', 'রেডিও', '📻'),
      W('비', 'bi', 'rain', 'বৃষ্টি', '🌧️'),
    ],
  },
  {
    id: 'l5',
    emoji: '🥛',
    title: 'বাকি সহজ vowel',
    sub: 'ㅡ ㅑ ㅕ ㅛ ㅠ ㅐ ㅔ',
    steps: [
      L('ㅡ', 'eu'),
      L('ㅑ', 'ya'),
      L('ㅕ', 'yeo'),
      L('ㅛ', 'yo'),
      L('ㅠ', 'yu'),
      L('ㅐ', 'ae'),
      L('ㅔ', 'e'),
      W('우유', 'uyu', 'milk', 'দুধ', '🥛'),
      W('여우', 'yeou', 'fox', 'শিয়াল', '🦊'),
      W('버스', 'beoseu', 'bus', 'বাস', '🚌'),
      W('개', 'gae', 'dog', 'কুকুর', '🐕'),
      W('메뉴', 'menyu', 'menu', 'মেনু', '📋'),
      W('교수', 'gyosu', 'professor', 'প্রফেসর / শিক্ষক', '👨‍🏫'),
    ],
  },
  {
    id: 'l6',
    emoji: '🏠',
    title: 'নিচের অক্ষর (받침)',
    sub: '집, 물, 밥, 한국',
    steps: [
      {
        kind: 'intro',
        title: 'Block-এর নিচে consonant',
        text: 'কিছু block-এর নিচে আরেকটা consonant থাকে, একে বলে 받침 (batchim)। ㅈ (j) + ㅣ (i) + নিচে ㅂ (p) = 집 (jip) = বাড়ি 🏠। নিচের ㅂ নরম "p" শোনায়, ㄱ "k", ㄷ/ㅅ/ㅈ "t", ㅇ "ng"।',
        parts: ['ㅈ', 'ㅣ', 'ㅂ'],
        result: '집',
        rom: 'jip',
      },
      W('집', 'jip', 'home', 'বাড়ি', '🏠'),
      W('물', 'mul', 'water', 'পানি', '💧'),
      W('밥', 'bap', 'rice / meal', 'ভাত / খাবার', '🍚'),
      W('문', 'mun', 'door', 'দরজা', '🚪'),
      W('산', 'san', 'mountain', 'পাহাড়', '⛰️'),
      W('눈', 'nun', 'eye / snow', 'চোখ / তুষার', '👁️'),
      W('돈', 'don', 'money', 'টাকা', '💰'),
      W('손', 'son', 'hand', 'হাত', '✋'),
      W('사랑', 'sarang', 'love', 'ভালোবাসা', '❤️'),
      W('한국', 'hanguk', 'Korea', 'কোরিয়া', '🇰🇷'),
    ],
  },
  {
    id: 'l7',
    emoji: '☕',
    title: 'বাতাস দিয়ে বলা অক্ষর',
    sub: 'ㅋ ㅌ ㅍ ㅊ → 커피, 차',
    steps: [
      L('ㅋ', 'k'),
      L('ㅌ', 't'),
      L('ㅍ', 'p'),
      L('ㅊ', 'ch'),
      W('커피', 'keopi', 'coffee', 'কফি', '☕'),
      W('토마토', 'tomato', 'tomato', 'টমেটো', '🍅'),
      W('포도', 'podo', 'grape', 'আঙুর', '🍇'),
      W('차', 'cha', 'car / tea', 'গাড়ি / চা', '🚗'),
      W('기차', 'gicha', 'train', 'ট্রেন', '🚆'),
      W('책', 'chaek', 'book', 'বই', '📚'),
      W('코', 'ko', 'nose', 'নাক', '👃'),
      W('피자', 'pija', 'pizza', 'পিৎজা', '🍕'),
    ],
  },
  {
    id: 'l8',
    emoji: '🌸',
    title: 'শক্ত (double) অক্ষর',
    sub: 'ㄲ ㄸ ㅃ ㅆ ㅉ → 꽃, 빵',
    steps: [
      L('ㄲ', 'kk'),
      L('ㄸ', 'tt'),
      L('ㅃ', 'pp'),
      L('ㅆ', 'ss'),
      L('ㅉ', 'jj'),
      W('꽃', 'kkot', 'flower', 'ফুল', '🌸'),
      W('딸기', 'ttalgi', 'strawberry', 'স্ট্রবেরি', '🍓'),
      W('빵', 'ppang', 'bread', 'পাউরুটি', '🍞'),
      W('쌀', 'ssal', 'rice (raw)', 'চাল', '🌾'),
      W('아빠', 'appa', 'dad', 'বাবা', '👨'),
      W('토끼', 'tokki', 'rabbit', 'খরগোশ', '🐰'),
    ],
  },
  {
    id: 'l9',
    emoji: '🍎',
    title: 'জোড়া vowel',
    sub: 'ㅘ ㅝ ㅚ ㅟ ㅢ → 사과, 의사',
    steps: [
      L('ㅘ', 'wa'),
      L('ㅝ', 'wo'),
      L('ㅚ', 'oe'),
      L('ㅟ', 'wi'),
      L('ㅢ', 'ui'),
      W('사과', 'sagwa', 'apple / sorry', 'আপেল / দুঃখপ্রকাশ', '🍎'),
      W('과자', 'gwaja', 'snack', 'চিপস / বিস্কুট', '🍪'),
      W('원', 'won', 'won (₩)', 'কোরিয়ান টাকা', '💴'),
      W('회사', 'hoesa', 'company', 'অফিস / কোম্পানি', '🏢'),
      W('귀', 'gwi', 'ear', 'কান', '👂'),
      W('의사', 'uisa', 'doctor', 'ডাক্তার', '👨‍⚕️'),
      W('돼지', 'dwaeji', 'pig', 'শূকর', '🐷'),
    ],
  },
  {
    id: 'l10',
    emoji: '🧩',
    title: 'শব্দ জুড়ে বাক্য',
    sub: '물 + 주세요 = 물 주세요',
    steps: [
      {
        kind: 'intro',
        title: 'এখন শব্দ জোড়া লাগাব',
        text: 'Korean বাক্যে কাজের শব্দ (verb) সবার শেষে বসে। "주세요" (juseyo) = "দিন, please"। যেকোনো জিনিসের নাম + 주세요 = সেটা চাওয়া!',
      },
      {
        kind: 'sentence',
        ko: '물 주세요',
        rom: 'mul juseyo',
        en: 'Water, please.',
        bn: 'পানি দিন।',
        emoji: '💧',
        pieces: [
          { ko: '물', en: 'water', bn: 'পানি' },
          { ko: '주세요', en: 'please give', bn: 'দিন' },
        ],
      },
      {
        kind: 'sentence',
        ko: '이거 주세요',
        rom: 'igeo juseyo',
        en: 'This one, please.',
        bn: 'এটা দিন।',
        emoji: '👉',
        pieces: [
          { ko: '이거', en: 'this', bn: 'এটা' },
          { ko: '주세요', en: 'please give', bn: 'দিন' },
        ],
      },
      {
        kind: 'sentence',
        ko: '집에 가요',
        rom: 'jibe gayo',
        en: 'I go home.',
        bn: 'আমি বাড়ি যাই।',
        emoji: '🏠',
        pieces: [
          { ko: '집', en: 'home', bn: 'বাড়ি' },
          { ko: '에', en: 'to', bn: '-তে / দিকে' },
          { ko: '가요', en: 'go', bn: 'যাই' },
        ],
      },
      {
        kind: 'sentence',
        ko: '저는 학생이에요',
        rom: 'jeoneun haksaengieyo',
        en: 'I am a student.',
        bn: 'আমি ছাত্র।',
        emoji: '🎓',
        pieces: [
          { ko: '저는', en: 'I', bn: 'আমি' },
          { ko: '학생', en: 'student', bn: 'ছাত্র' },
          { ko: '이에요', en: 'am / is', bn: '(হই)' },
        ],
      },
      {
        kind: 'sentence',
        ko: '사과 좋아요',
        rom: 'sagwa joayo',
        en: 'I like apples.',
        bn: 'আপেল ভালো লাগে।',
        emoji: '🍎',
        pieces: [
          { ko: '사과', en: 'apple', bn: 'আপেল' },
          { ko: '좋아요', en: 'like / good', bn: 'ভালো লাগে' },
        ],
      },
    ],
  },
  {
    id: 'l11',
    emoji: '🚌',
    title: 'রোজকার বাক্য',
    sub: 'বাস, কফি, খাবার, পড়াশোনা',
    steps: [
      {
        kind: 'sentence',
        ko: '화장실 어디예요?',
        rom: 'hwajangsil eodiyeyo?',
        en: 'Where is the toilet?',
        bn: 'টয়লেট কোথায়?',
        emoji: '🚻',
        pieces: [
          { ko: '화장실', en: 'toilet', bn: 'টয়লেট' },
          { ko: '어디예요?', en: 'where is?', bn: 'কোথায়?' },
        ],
      },
      {
        kind: 'sentence',
        ko: '커피 한 잔 주세요',
        rom: 'keopi han jan juseyo',
        en: 'One coffee, please.',
        bn: 'এক কাপ কফি দিন।',
        emoji: '☕',
        pieces: [
          { ko: '커피', en: 'coffee', bn: 'কফি' },
          { ko: '한 잔', en: 'one cup', bn: 'এক কাপ' },
          { ko: '주세요', en: 'please give', bn: 'দিন' },
        ],
      },
      {
        kind: 'sentence',
        ko: '버스 타요',
        rom: 'beoseu tayo',
        en: 'I take the bus.',
        bn: 'আমি বাসে চড়ি।',
        emoji: '🚌',
        pieces: [
          { ko: '버스', en: 'bus', bn: 'বাস' },
          { ko: '타요', en: 'ride / take', bn: 'চড়ি' },
        ],
      },
      {
        kind: 'sentence',
        ko: '밥 먹어요',
        rom: 'bap meogeoyo',
        en: 'I eat (a meal).',
        bn: 'আমি খাই / খাচ্ছি।',
        emoji: '🍚',
        pieces: [
          { ko: '밥', en: 'meal / rice', bn: 'ভাত / খাবার' },
          { ko: '먹어요', en: 'eat', bn: 'খাই' },
        ],
      },
      {
        kind: 'sentence',
        ko: '한국어 공부해요',
        rom: 'hangugeo gongbuhaeyo',
        en: 'I study Korean.',
        bn: 'আমি কোরিয়ান পড়ি।',
        emoji: '📖',
        pieces: [
          { ko: '한국어', en: 'Korean (language)', bn: 'কোরিয়ান ভাষা' },
          { ko: '공부해요', en: 'study', bn: 'পড়ি' },
        ],
      },
    ],
  },
];
