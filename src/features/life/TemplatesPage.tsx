import { useState } from 'react';
import CopyButton from '../../components/CopyButton';
import PageHeader from '../../components/PageHeader';
import { templates } from '../../data/templates';
import type { MessageTemplate } from '../../data/types';
import { t, tx } from '../../lib/i18n';
import { useSettings } from '../../lib/settings';

// Key = body r [..] er bhitorer lekha (data te jemon). Function, jate render er shomoy bhasha thik thake.
const HINTS = (): Record<string, string> => ({
  'নাম': t('তোমার নাম (কোরিয়ানে লিখলে ভালো, যেমন 라힘)', 'Your name (Korean is better, e.g. 라힘)'),
  'বিষয়': t('বিষয় / কী বলতে চাও', 'Subject / what you want to say'),
  'তারিখ': t('তারিখ, যেমন 3월 15일', 'Date, e.g. 3월 15일'),
  'সময়': t('সময়, যেমন 오후 2시', 'Time, e.g. 오후 2시'),
  'ঘর': t('রুম নম্বর, যেমন 305', 'Room number, e.g. 305'),
  'জিনিস': t('কী নষ্ট: 난방, 온수, 에어컨...', 'What is broken: 난방, 온수, 에어컨...'),
  '학번': t('স্টুডেন্ট আইডি নম্বর', 'Student ID number'),
  'কাগজ': '재학증명서 / 성적증명서',
});

/** [নাম] er moto placeholder er dekhano naam (English mode e [Name]) */
const keyLabel = (k: string) => `[${tx(k)}]`;

/** Kar jonno (data r templateTo English e, tai ekhane dui bhashay) */
const TO_LABEL: Record<MessageTemplate['to'], { bn: string; en: string; glyph: string; tone: string }> = {
  professor: { bn: 'প্রফেসর', en: 'Professor', glyph: '교', tone: 'pink' },
  senior: { bn: 'সিনিয়র / ল্যাব', en: 'Senior / Lab', glyph: '선', tone: 'sky' },
  landlord: { bn: 'বাড়িওয়ালা / ডর্ম', en: 'Landlord / Dorm', glyph: '집', tone: 'mint' },
  office: { bn: 'অফিস', en: 'Office', glyph: '사', tone: 'butter' },
};
const TO_ORDER: MessageTemplate['to'][] = ['professor', 'senior', 'landlord', 'office'];
const toLabel = (to: MessageTemplate['to']) => t(TO_LABEL[to].bn, TO_LABEL[to].en);

const placeholdersOf = (body: string) => [...new Set([...body.matchAll(/\[([^\]]+)\]/g)].map(m => m[1]))];

export default function TemplatesPage() {
  const [settings] = useSettings();
  const [selId, setSelId] = useState<string | null>(null);
  const [values, setValues] = useState<Record<string, string>>({});
  const [to, setTo] = useState<MessageTemplate['to'] | 'all'>('all');
  const tpl = templates.find(x => x.id === selId);

  if (!tpl) {
    const steps = [
      t('টেমপ্লেট বাছো', 'Pick a template'),
      t('ফাঁকা জায়গা পূরণ করো', 'Fill in the blanks'),
      t('কপি করো', 'Copy'),
      t('KakaoTalk/ইমেইলে পেস্ট', 'Paste in KakaoTalk/email'),
    ];
    const STEP_BG = ['butter', 'sky', 'pink', 'mint'];
    const STEP_TILT = [-1, 0.8, -0.5, 1];
    const shown = templates.filter(tp => to === 'all' || tp.to === to);
    return (
      <>
        <PageHeader title={t('মেসেজ টেমপ্লেট', 'Message templates')} back />
        <div className="page">
          <ol className="tpl-steps">
            {steps.map((st, i) => (
              <li key={st} className={`tpl-step bg-${STEP_BG[i]}`} style={{ transform: `rotate(${STEP_TILT[i]}deg)` }}>
                <span className="tpl-step-num">{i + 1}</span>
                <span>{st}</span>
              </li>
            ))}
          </ol>
          <div className="chips wrap tpl-filter" role="group" aria-label={t('কার জন্য', 'Who for')}>
            <button className={`chip ${to === 'all' ? 'active' : ''}`} aria-pressed={to === 'all'} onClick={() => setTo('all')}>
              {t('সব', 'All')}
            </button>
            {TO_ORDER.map(k => (
              <button key={k} className={`chip ${to === k ? 'active' : ''}`} aria-pressed={to === k} onClick={() => setTo(k)}>
                {toLabel(k)}
              </button>
            ))}
          </div>
          <div className="tpl-grid">
            {shown.map(tp => (
              <button
                key={tp.id}
                className="list-item tpl-item"
                onClick={() => {
                  setSelId(tp.id);
                  setValues(settings.name ? { 'নাম': settings.name } : {});
                }}
              >
                <span className={`glyph tpl-glyph bg-${TO_LABEL[tp.to].tone}`} aria-hidden="true">
                  {TO_LABEL[tp.to].glyph}
                </span>
                <span className="tpl-text">
                  <b>{tx(tp.title)}</b>
                  <span className="tpl-to">{toLabel(tp.to)}</span>
                </span>
                <span className="tpl-arrow" aria-hidden="true">
                  →
                </span>
              </button>
            ))}
          </div>
        </div>
      </>
    );
  }

  const keys = placeholdersOf(tpl.body);
  // Khali placeholder: English mode e [Name] er moto dekhay; key (values) shob shomoy data r Bangla
  const filled = tpl.body.replace(/\[([^\]]+)\]/g, (_whole, k: string) => values[k]?.trim() || keyLabel(k));
  const hints = HINTS();
  const missing = keys.filter(k => !values[k]?.trim());

  return (
    <>
      <PageHeader title={tx(tpl.title)} glyph={TO_LABEL[tpl.to].glyph} badge={toLabel(tpl.to)} desc="" back />
      <div className="page tpl-edit">
        <button className="btn btn-sm btn-ghost tpl-back" onClick={() => setSelId(null)}>
          {t('← সব টেমপ্লেট', '← All templates')}
        </button>
        {tpl.note && <div className="notice small">{tx(tpl.note)}</div>}

        <div className="card stack-sm">
          {keys.map(k => (
            <label key={k} className="field">
              <span className="field-label">{keyLabel(k)}</span>
              <input
                value={values[k] ?? ''}
                onChange={e => setValues(v => ({ ...v, [k]: e.target.value }))}
                placeholder={hints[k] ?? tx(k)}
              />
            </label>
          ))}
        </div>

        <div className="card preview" lang="ko">
          {filled}
        </div>
        {missing.length > 0 && (
          <div className="muted small">
            {t('এখনো বাকি: ', 'Still empty: ')}
            {missing.map(keyLabel).join(', ')}
          </div>
        )}
        <CopyButton text={filled} />
        {!settings.name && (
          <p className="muted small">
            {t('সেটিংসে তোমার নাম দিলে [নাম] নিজে থেকেই পূরণ হবে।', 'Add your name in Settings and [Name] fills in automatically.')}
          </p>
        )}
      </div>
    </>
  );
}
