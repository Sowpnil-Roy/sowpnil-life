export interface Phrase {
  id: string; // "rest-01"
  ko: string; // "이거 주세요"
  rom: string; // "igeo juseyo"
  bn: string; // "Eta din"
  note?: string;
  kw?: string[]; // 🎤 voice search keyword (Bangla script + English)
}

export interface PhraseCategory {
  id: string;
  icon: string;
  title: string;
  desc?: string;
  /** Hidden search words (Banglish/English) */
  kw?: string;
  phrases: Phrase[];
}

export type Deck = 'general' | 'smartfarm' | 'transcript';

export interface VocabCard {
  id: string;
  deck: Deck;
  ko: string;
  rom: string;
  bn: string;
}

export interface PlanWeek {
  week: number;
  phase: string;
  tasks: string[];
}

export type IngredientLevel = 'avoid' | 'check' | 'ok';

export interface Ingredient {
  ko: string; // "젤라틴"
  en: string; // "gelatin"
  bn: string; // "Gelatin (beshirbhag pork theke)"
  level: IngredientLevel;
  kw?: string; // hidden Banglish search
}

export interface MessageTemplate {
  id: string;
  title: string; // "Professor ke email"
  to: 'professor' | 'senior' | 'landlord' | 'office';
  body: string; // [naam], [bishoy] placeholder shoho
  note?: string; // Banglish e mane
}

export interface TranscriptLine {
  ko: string;
  translated: string;
  lang: 'en' | 'bn';
  time: string; // ISO
}

export interface Transcript {
  id: string;
  date: string; // ISO
  lines: TranscriptLine[];
}

export interface HangulLetter {
  ch: string; // "ㄱ"
  name: string; // "기역"
  rom: string; // "g / k"
  bn: string; // "গ / ক"
  example: string; // "가방"
  exampleRom: string;
  exampleBn: string;
}

export type DialectCat = 'greet' | 'ask' | 'reply' | 'adv' | 'people' | 'food' | 'do' | 'ending';

export interface DialectEntry {
  dialect: string; // Gyeongsang
  standard: string; // 표준어
  rom: string; // dialect er romanization
  bn: string; // mane
  kw?: string; // hidden Banglish search
  cat: DialectCat;
  ex?: string; // choto udahoron (Korean)
}

export interface EmergencyNumber {
  number: string;
  title: string;
  detail: string;
  icon: string;
}

export interface GarbageCategory {
  id: string;
  icon: string;
  ko: string;
  rom: string;
  title: string;
  how: string; // kon bag/bin
  items: string[];
  tips?: string[];
  kw?: string; // hidden Banglish search
}

export interface SrsRecord {
  box: number; // 0..5
  due: string; // YYYY-MM-DD
}
export type SrsState = Record<string, SrsRecord>;

export interface VoiceRecord {
  best: number;
  tries: number;
}

/* ---------- 🎓 Academic Prep ---------- */
export interface AcademicTask {
  id: string;
  title: string;
  detail?: string;
  link?: { label: string; url: string };
}

export interface AcademicWeek {
  id: string;
  title: string; // "Week 1: Python basics"
  tasks: AcademicTask[];
}

export interface ReadingTopic {
  id: string;
  title: string;
  why: string; // smart farm e keno dorkar (Banglish)
  keywords: string[]; // Google Scholar search er jonno
  ko?: string; // Korean term (thakle)
  rom?: string;
}

export type ReadingStatus = 'todo' | 'reading' | 'done';

export interface MyPaper {
  id: string;
  title: string;
  url?: string;
  topicId?: string;
  status: ReadingStatus;
  note?: string;
}

export interface CultureTip {
  id: string;
  icon: string;
  title: string;
  detail: string;
  type: 'do' | 'dont';
  ko?: string; // optional Korean phrase
  rom?: string;
}

export interface SmartFarmSensor {
  id: string;
  icon: string;
  name: string; // "DHT22 / SHT31"
  measures: string; // ki mape
  words: { ko: string; rom: string; bn: string }[];
}

/* ---------- 💰 Money & Setup ---------- */
export type Currency = 'KRW' | 'BDT' | 'USD';

export interface BudgetLine {
  id: string;
  label: string; // Banglish
  amount: number; // user deya, default 0
  currency: Currency;
  note?: string;
  custom?: boolean; // user nije add koreche (muche fela jay)
}

export interface BudgetGroup {
  id: 'predeparture' | 'firstMonths' | 'monthly';
  title: string;
  hint: string;
  lines: BudgetLine[];
}

export interface SetupStep {
  id: string;
  phase: 'before' | 'day1' | 'week1' | 'within90' | 'afterArc';
  icon: string;
  title: string;
  detail: string;
  docs?: string[]; // sathe ki ki nite hobe
  ko?: string; // oikhane bolar phrase
  rom?: string;
  bn?: string;
  link?: { label: string; url: string };
}

export interface AppInfo {
  id: string;
  icon: string;
  name: string;
  why: string;
  when: 'now' | 'arrival' | 'afterArc';
  tip?: string;
}
