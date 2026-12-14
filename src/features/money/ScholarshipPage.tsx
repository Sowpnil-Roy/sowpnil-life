import { Link } from 'react-router-dom';
import CopyButton from '../../components/CopyButton';
import MoneyInput from '../../components/MoneyInput';
import PageHeader from '../../components/PageHeader';
import { coverItems, type CoverAnswer } from '../../data/money';
import { ACADEMIC_KEYS, mailtoLink } from '../../lib/academic';
import { t, tx } from '../../lib/i18n';
import {
  buildOfficeEmail,
  buildQuestions,
  coverOf,
  EMPTY_SCHOLARSHIP,
  MONEY_KEYS,
  type Scholarship,
} from '../../lib/money';
import { useStored } from '../../lib/useStored';

// label render er shomoy t() diye (bhasha bodlale notun lekha)
const answers = (): { id: CoverAnswer; label: string }[] => [
  { id: 'yes', label: t('✅ হ্যাঁ', '✅ Yes') },
  { id: 'no', label: t('❌ না', '❌ No') },
  { id: 'unknown', label: t('❓ জানি না', "❓ Don't know") },
];

export default function ScholarshipPage() {
  const [s, setS] = useStored<Scholarship>(MONEY_KEYS.scholarship, EMPTY_SCHOLARSHIP);
  const [academicForm] = useStored<{ myName?: string }>(ACADEMIC_KEYS.emailForm, {});
  const patch = (p: Partial<Scholarship>) => setS(prev => ({ ...EMPTY_SCHOLARSHIP, ...prev, ...p }));

  const academicName = academicForm.myName?.trim() ?? '';
  const name = academicName || s.myName || '';
  const unknownCount = coverItems.filter(c => coverOf(s, c.id) === 'unknown').length;
  const questions = buildQuestions(s);
  const email = buildOfficeEmail(name, s.name ?? '', questions);
  const ANSWERS = answers();

  return (
    <>
      <PageHeader title={t('🎓 স্কলারশিপ', '🎓 Scholarship')} back />
      <div className="page stack">
        <Link to="/money" className="btn btn-sm btn-ghost mn-back">
          {t('← টাকা ও সেটআপ', '← Money & Setup')}
        </Link>
        <p className="muted small">
          {t(
            'স্কলারশিপ লেটার দেখে লেখো। না জানা জিনিস "জানি না" রাখো, নিচে অফিসকে পাঠানোর প্রশ্ন তৈরি হবে।',
            'Fill this in from your scholarship letter. Mark anything unclear as "Don\'t know" and questions for the office appear below.',
          )}
        </p>

        <div className="card stack-sm">
          <label className="field">
            <span className="field-label">{t('স্কলারশিপের নাম', 'Scholarship name')}</span>
            <input
              value={s.name ?? ''}
              onChange={e => patch({ name: e.target.value })}
              placeholder={t('যেমন: GNU International Graduate Scholarship', 'e.g. GNU International Graduate Scholarship')}
            />
          </label>
        </div>

        <div className="card stack-sm">
          <div className="section-title">{t('কী কী কভার করে?', 'What does it cover?')}</div>
          {unknownCount > 0 ? (
            <div className="mn-unknown-count">
              {t(
                `❓ ${unknownCount}টা বিষয় এখনো পরিষ্কার না`,
                `❓ ${unknownCount} ${unknownCount === 1 ? 'item is' : 'items are'} still unclear`,
              )}
            </div>
          ) : (
            <div className="notice ok small">{t('✅ সব বিষয় পরিষ্কার!', '✅ Everything is clear!')}</div>
          )}
          {coverItems.map(c => {
            const ans = coverOf(s, c.id);
            return (
              <div key={c.id} className={`mn-cover ${ans === 'unknown' ? 'unknown' : ''}`}>
                <div className="mn-cover-label">{tx(c.label)}</div>
                <div className="seg mn-seg" role="group" aria-label={tx(c.label)}>
                  {ANSWERS.map(a => (
                    <button
                      key={a.id}
                      type="button"
                      className={ans === a.id ? 'active' : ''}
                      aria-pressed={ans === a.id}
                      onClick={() => patch({ covers: { ...(s.covers ?? {}), [c.id]: a.id } })}
                    >
                      {a.label}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="card stack-sm">
          <div className="section-title">{t('💵 স্টাইপেন্ড', '💵 Stipend')}</div>
          <MoneyInput
            label={t('মাসিক স্টাইপেন্ড', 'Monthly stipend')}
            amount={s.stipend ?? 0}
            currency={s.currency ?? 'KRW'}
            onChange={(amount, currency) => patch({ stipend: amount, currency })}
          />
          <div className="row two">
            <label className="field">
              <span className="field-label">{t('প্রতি মাসের কত তারিখ', 'Day of the month')}</span>
              <input
                type="text"
                inputMode="numeric"
                value={s.payDay ?? ''}
                placeholder={t('যেমন: 25', 'e.g. 25')}
                onChange={e => {
                  const d = e.target.value.replace(/\D/g, '').slice(0, 2);
                  patch({ payDay: d && Number(d) > 31 ? '31' : d === '0' || d === '00' ? '' : d });
                }}
              />
            </label>
            <label className="field">
              <span className="field-label">{t('প্রথম পেমেন্ট (মাস)', 'First payment (month)')}</span>
              <input type="month" value={s.firstPayMonth ?? ''} onChange={e => patch({ firstPayMonth: e.target.value })} />
            </label>
          </div>
          <div className="muted small">
            {t(
              '💡 পরিমাণ আর তারিখ স্কলারশিপ লেটার বা ইন্টারন্যাশনাল অফিস থেকে নিশ্চিত করো।',
              '💡 Confirm the amount and dates with your scholarship letter or the International Office.',
            )}
          </div>
        </div>

        <div className="card stack-sm">
          <label className="field">
            <span className="field-label">{t('📝 নোট', '📝 Notes')}</span>
            <textarea
              rows={3}
              value={s.notes ?? ''}
              onChange={e => patch({ notes: e.target.value })}
              placeholder={t('লেটারে যা আছে, অফিস যা বলেছে...', 'What the letter says, what the office told you...')}
            />
          </label>
        </div>

        <div className="card stack-sm">
          <div className="section-title">{t('❓ ইন্টারন্যাশনাল অফিসকে কী জিজ্ঞেস করবো', '❓ What to ask the International Office')}</div>
          <ol className="mn-questions">
            {questions.map(q => (
              <li key={q.en}>{t(q.bn, q.en)}</li>
            ))}
          </ol>
        </div>

        <div className="card stack-sm">
          <div className="section-title">{t('✉️ ইংরেজি ইমেইলের খসড়া', '✉️ English email draft')}</div>
          {academicName ? (
            <div className="muted small">
              {t(`নাম: ${academicName} (🎓 একাডেমিক প্রস্তুতি থেকে)`, `Name: ${academicName} (from 🎓 Academic Prep)`)}
            </div>
          ) : (
            <label className="field">
              <span className="field-label">{t('তোমার নাম', 'Your name')}</span>
              <input
                value={s.myName ?? ''}
                onChange={e => patch({ myName: e.target.value })}
                placeholder={t('যেমন: Md. Rahim Uddin', 'e.g. Md. Rahim Uddin')}
              />
            </label>
          )}
          <div className="field-label">{t('বিষয়', 'Subject')}</div>
          <div className="ac-subject">{email.subject}</div>
          <div className="field-label">{t('মূল লেখা', 'Body')}</div>
          <div className="preview ac-body mn-email-body">{email.body}</div>
          <div className="row two">
            <CopyButton text={email.subject} label={t('📋 বিষয় কপি করো', '📋 Copy Subject')} copiedLabel={t('কপি হয়েছে ✅', 'Copied ✅')} ms={2000} />
            <CopyButton text={email.body} label={t('📋 মূল লেখা কপি করো', '📋 Copy Body')} copiedLabel={t('কপি হয়েছে ✅', 'Copied ✅')} ms={2000} />
          </div>
          <a className="btn btn-ghost" href={mailtoLink(email.subject, email.body)}>
            {t('📧 মেইল অ্যাপে খোলো', '📧 Open in Mail')}
          </a>
        </div>
      </div>
    </>
  );
}
