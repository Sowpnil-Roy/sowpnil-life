import {
  boardCommonUse,
  boardCompare,
  bookSuggestion,
  CLASS_START,
  cultureTips,
  emailChecklist,
  emailTemplates,
  emailTips,
  iotTasks,
  pythonSnippet,
  pythonWeeks,
  readingTip,
  readingTopics,
  sensors,
} from '../data/academic';
import type { AcademicTask, ReadingStatus } from '../data/types';
import { useEditable } from './editable';
import { t } from './i18n';
import { useStored } from './useStored';

/* ============ ✏️ Editable data ============ */

export interface TextItem {
  id: string;
  text: string;
}
export interface CompareRow {
  id: string;
  label: string;
  arduino: string;
  pi: string;
}
export interface Book {
  id: string;
  title: string;
  author: string;
  publisher: string;
}
/** User er nijer banano section (hub e notun tile) */
export interface CustomSection {
  id: string;
  icon: string;
  title: string;
  sub: string;
  color: string;
  tasks: AcademicTask[];
}
export interface HubSettings {
  classStart: string;
  showCountdown: boolean;
  motto: string;
  note: string;
}

const AC_DEFAULTS = {
  emailChecklist,
  emailTips: emailTips.map((text, i) => ({ id: `tip-${i}`, text })) as TextItem[],
  emailTemplates,
  pythonIntro:
    'Smart farm lab-এ temperature, humidity, CO₂-এর data CSV-তে আসে। pandas দিয়ে এসব data পরিষ্কার করা আর chart বানানো শিখলে lab-এ অনেক কাজে লাগবে।',
  pythonWeeks,
  pythonSnippet,
  boardCompare: boardCompare.map((r, i) => ({ id: `bc-${i}`, ...r })) as CompareRow[],
  boardCommonUse,
  sensors,
  iotTasks,
  iotTip: 'Hardware না কিনেও Wokwi simulator-এ free-তে practice করা যায়।',
  readingTopics,
  readingTip,
  books: [{ id: 'book-0', ...bookSuggestion }] as Book[],
  cultureTips,
  custom: [] as CustomSection[],
  hub: {
    classStart: CLASS_START,
    showCountdown: true,
    motto: 'March-এর আগে Smart Farm-এর জন্য ready হও',
    note: '💡 Professor-এর reply পেলে যে paper/skill বলবে, সেগুলো 📖 Reading-এ add করো আর Python/IoT plan-এ মন দাও।',
  } as HubSettings,
};

export type AcData = typeof AC_DEFAULTS;
export type AcKey = keyof AcData;
export const acStorageKey = (k: AcKey) => `kl.academic.edit.${k}`;

/** Academic er je kono data: default dekhay, user edit korle sheta (kl.academic.edit.*) */
export function useAc<K extends AcKey>(k: K) {
  return useEditable<AcData[K]>(acStorageKey(k), AC_DEFAULTS[k]);
}

/** Ek page e onek gulo editable thakle: kono ekta bodlano hoyeche kina + shob reset */
export function combineEdits(...parts: { edited: boolean; reset: () => void }[]) {
  return { edited: parts.some(p => p.edited), reset: () => parts.forEach(p => p.reset()) };
}

/** Shob key "kl.academic." diye shuru, tai Backup e automatic chole ashe. */
export const ACADEMIC_KEYS = {
  email: 'kl.academic.email',
  emailForm: 'kl.academic.emailForm',
  python: 'kl.academic.python',
  iot: 'kl.academic.iot',
  readingTopics: 'kl.academic.readingTopics',
  papers: 'kl.academic.papers',
  lab: 'kl.academic.lab',
  custom: 'kl.academic.customTicks',
} as const;

export type TickMap = Record<string, boolean>;
export type TopicStatusMap = Record<string, ReadingStatus>;

export interface Progress {
  done: number;
  total: number;
  pct: number;
}

const progress = (done: number, total: number): Progress => ({
  done,
  total,
  pct: total ? Math.round((done / total) * 100) : 0,
});

/** Shudhu ekhonkar task id gulo gona hoy (purono/muche fela id baad) */
export const countTicked = (tasks: AcademicTask[], ticks: TickMap) => tasks.filter(t => ticks[t.id]).length;

/** Hub, Home ar prottek tile er % ek jaygay hishab hoy (user er edit kora list dhore) */
export function useAcademicProgress() {
  const [email] = useStored<TickMap>(ACADEMIC_KEYS.email, {});
  const [python] = useStored<TickMap>(ACADEMIC_KEYS.python, {});
  const [iot] = useStored<TickMap>(ACADEMIC_KEYS.iot, {});
  const [topics] = useStored<TopicStatusMap>(ACADEMIC_KEYS.readingTopics, {});
  const [lab] = useStored<TickMap>(ACADEMIC_KEYS.lab, {});
  const [customTicks] = useStored<TickMap>(ACADEMIC_KEYS.custom, {});
  const emailList = useAc('emailChecklist').value;
  const weeks = useAc('pythonWeeks').value;
  const iotList = useAc('iotTasks').value;
  const topicList = useAc('readingTopics').value;
  const tips = useAc('cultureTips').value;
  const custom = useAc('custom').value;

  const pyTasks = weeks.flatMap(w => w.tasks);
  const e = progress(countTicked(emailList, email), emailList.length);
  const p = progress(countTicked(pyTasks, python), pyTasks.length);
  const i = progress(countTicked(iotList, iot), iotList.length);
  const r = progress(topicList.filter(t => topics[t.id] === 'done').length, topicList.length);
  const l = progress(tips.filter(t => lab[t.id]).length, tips.length);
  const sections = Object.fromEntries(custom.map(c => [c.id, progress(countTicked(c.tasks, customTicks), c.tasks.length)]));
  const cDone = custom.reduce((n, c) => n + countTicked(c.tasks, customTicks), 0);
  const cTotal = custom.reduce((n, c) => n + c.tasks.length, 0);

  // Overall = Email + Python + IoT + Reading + nijer section (Lab culture shudhu porar jinish, tai baad)
  const overall = progress(e.done + p.done + i.done + r.done + cDone, e.total + p.total + i.total + r.total + cTotal);

  return { email: e, python: p, iot: i, reading: r, lab: l, sections, overall };
}

/** [key] gulo value diye puron kore; khali thakle [key] e thake */
export function fillTemplate(text: string, values: Record<string, string>): string {
  return text.replace(/\[(\w+)\]/g, (whole, k: string) => values[k]?.trim() || whole);
}

export function missingFields(text: string, values: Record<string, string>): string[] {
  const keys = [...new Set([...text.matchAll(/\[(\w+)\]/g)].map(m => m[1]))];
  return keys.filter(k => !values[k]?.trim());
}

export function mailtoLink(subject: string, body: string): string {
  return `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const STATUS_ORDER: ReadingStatus[] = ['todo', 'reading', 'done'];
/** Status er lekha (render er shomoy call korbe, bhasha onujayi) */
export const statusLabel = (s: ReadingStatus): string =>
  ({
    todo: t('📋 পড়ব', '📋 To read'),
    reading: t('📖 পড়ছি', '📖 Reading'),
    done: t('✅ পড়েছি', '✅ Read'),
  })[s];

export const nextStatus = (s: ReadingStatus): ReadingStatus =>
  STATUS_ORDER[(STATUS_ORDER.indexOf(s) + 1) % STATUS_ORDER.length];

export const scholarUrl = (keywords: string[]) =>
  `https://scholar.google.com/scholar?q=${encodeURIComponent(keywords.join(' '))}`;

/** User er deya link: shudhu http(s) allow (javascript: ityadi block). Scheme na thakle https:// lagay. */
export function safeUrl(raw: string | undefined): string | undefined {
  const s = raw?.trim();
  if (!s) return undefined;
  const withScheme = /^[a-z][a-z0-9+.-]*:/i.test(s) ? s : `https://${s}`;
  try {
    const u = new URL(withScheme);
    return u.protocol === 'http:' || u.protocol === 'https:' ? u.href : undefined;
  } catch {
    return undefined;
  }
}
