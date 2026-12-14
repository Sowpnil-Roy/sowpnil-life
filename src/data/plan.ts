import type { PlanWeek } from './types';

export const plan: PlanWeek[] = [
  {
    week: 1, phase: 'Phase 1: Hangul',
    tasks: [
      '14টা basic consonant (ㄱ–ㅎ) শেখো, Hangul page-এ শোনো',
      '10টা basic vowel (ㅏ ㅑ ㅓ ㅕ ㅗ ㅛ ㅜ ㅠ ㅡ ㅣ) শেখো',
      'Syllable builder-এ 20টা syllable বানাও (가, 나, 고, 무...)',
      'Phrasebook → Basics-এর 5টা phrase মুখস্থ',
    ],
  },
  {
    week: 2, phase: 'Phase 1: Hangul',
    tasks: [
      'Double consonant (ㄲ ㄸ ㅃ ㅆ ㅉ) আর compound vowel (ㅐ ㅔ ㅘ ㅝ...) শেখো',
      '받침 (final consonant) সহ syllable পড়তে শেখো: 밥, 물, 집',
      'Flashcard: General deck-এর প্রথম 15টা',
      'রাস্তার sign/menu-এর ছবি দেখে আস্তে আস্তে পড়ো (internet থেকে)',
    ],
  },
  {
    week: 3, phase: 'Phase 2: Survival',
    tasks: [
      'Basics category-এর সব phrase',
      'নিজের পরিচয়: নাম, দেশ, university, department (Korean-এ লেখো)',
      'Sino-Korean number 1–100 (일, 이, 삼...)',
      'Pronunciation practice: Basics-এ 80%+ score',
    ],
  },
  {
    week: 4, phase: 'Phase 2: Survival',
    tasks: [
      'Number game প্রতিদিন 10টা (Easy level)',
      'Native number 1–10 (하나, 둘, 셋...) — বয়স, ঘণ্টা, জিনিস গোনা',
      'Shopping-এর সব phrase',
      '“이거 얼마예요?” আর দাম বুঝতে practice',
    ],
  },
  {
    week: 5, phase: 'Phase 2: Survival',
    tasks: [
      'Restaurant-এর সব phrase',
      'Food checker-এর avoid list (돼지고기, 젤라틴, 주정...) মুখস্থ',
      'Grammar: 주세요, 있어요 / 없어요',
      'Listening mode-এ Restaurant category 3 বার শোনো',
    ],
  },
  {
    week: 6, phase: 'Phase 3: Life in Korea',
    tasks: [
      'Bus / Taxi-র সব phrase',
      'Direction: 왼쪽, 오른쪽, 직진 (সোজা)',
      'ঘড়ি আর সময় বলা: 세 시 삼십 분',
      'KakaoMap / Naver Map install করে Korean নামে জায়গা খোঁজো',
    ],
  },
  {
    week: 7, phase: 'Phase 3: Life in Korea',
    tasks: [
      'Bank / ARC-এর সব phrase',
      'Hospital-এর সব phrase',
      'Arrival Setup checklist (💰 Money & Setup) পড়ে plan বানাও',
      'Emergency number (112, 119, 1345) মুখস্থ',
    ],
  },
  {
    week: 8, phase: 'Phase 4: Lab ready',
    tasks: [
      'Dorm-এর সব phrase',
      'Lab-এর সব phrase',
      'Polite speech বোঝো: -요 (normal polite) vs -습니다 (formal)',
      'Garbage guide পড়ে 분리수거 (separation) বোঝো',
    ],
  },
  {
    week: 9, phase: 'Phase 4: Lab ready',
    tasks: [
      'Smart Farm deck-এর সব card',
      'Professor-কে email template-এ নিজের নাম দিয়ে একটা draft',
      'নিজের research topic 3–4 লাইন Korean-এ লেখো',
      'Senior-কে KakaoTalk template practice',
    ],
  },
  {
    week: 10, phase: 'Phase 5: Listening',
    tasks: [
      'প্রতিদিন 15 মিনিট Korean video (subtitle সহ)',
      'Listening mode: সব category একবার করে',
      'Voice flashcard mode-এ 20টা card',
      'Dialect page: Gyeongsang (Jinju)-এর common শব্দ',
    ],
  },
  {
    week: 11, phase: 'Phase 5: Review',
    tasks: [
      'সব due flashcard clear করো',
      'Role-play: restaurant, bus, bank (নিজে নিজে জোরে বলো)',
      'Pronunciation: কম score-এর phrase-গুলো আবার',
      'Backup export করো, phone-এ “Add to Home screen” করো ✈️',
    ],
  },
];

export const planTaskKey = (week: number, idx: number) => `w${week}-t${idx}`;
