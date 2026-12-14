import { useState } from 'react';
import CopyButton from '../../components/CopyButton';
import EditableList from '../../components/EditableList';
import PageHeader from '../../components/PageHeader';
import ProgressBar from '../../components/ProgressBar';
import { emailFields, type EmailForm } from '../../data/academic';
import {
  ACADEMIC_KEYS,
  combineEdits,
  countTicked,
  fillTemplate,
  mailtoLink,
  missingFields,
  useAc,
  type TextItem,
  type TickMap,
} from '../../lib/academic';
import { t, tx } from '../../lib/i18n';
import { useSettings } from '../../lib/settings';
import { useStored } from '../../lib/useStored';
import { AcTop, TaskList } from './shared';

type Lang = 'en' | 'ko';

export default function EmailPage() {
  const [settings] = useSettings();
  const [form, setForm] = useStored<EmailForm>(ACADEMIC_KEYS.emailForm, {
    myName: settings.name ?? '',
    professorName: '',
    myUniversity: '',
    myInterest: '',
    myEmail: '',
  });
  const [ticks, setTicks] = useStored<TickMap>(ACADEMIC_KEYS.email, {});
  const [lang, setLang] = useState<Lang>('en');
  const [editing, setEditing] = useState(false);
  const checklist = useAc('emailChecklist');
  const tips = useAc('emailTips');
  const templates = useAc('emailTemplates');
  const edits = combineEdits(checklist, tips, templates);
  const emailChecklist = checklist.value;
  const emailTemplates = templates.value;
  const setTpl = (k: 'subject' | 'body', v: string) =>
    templates.set(prev => ({ ...prev, [lang]: { ...prev[lang], [k]: v } }));

  const values: Record<string, string> = { ...form };
  const tpl = emailTemplates[lang];
  const subject = fillTemplate(tpl.subject, values);
  const body = fillTemplate(tpl.body, values);
  const missing = missingFields(`${tpl.subject}\n${tpl.body}`, values);
  const labelOf = (k: string) => tx(emailFields.find(f => f.key === k)?.label) ?? k;

  const toggle = (id: string) => setTicks(prev => ({ ...prev, [id]: !prev[id] }));

  return (
    <>
      <PageHeader title={t('✉️ প্রফেসরকে ইমেইল', '✉️ Professor Email')} back />
      <div className="page stack">
        <AcTop editing={editing} setEditing={setEditing} edited={edits.edited} onReset={edits.reset} />
        <p className="muted small">
          {t(
            'প্রফেসরকে প্রথম পরিচয়ের ইমেইল। ঘরগুলো পূরণ করো, নিচে ইমেইল তৈরি হয়ে যাবে → 📋 কপি করো বা মেইল অ্যাপে খোলো।',
            'Your first intro email to the professor. Fill in the boxes and the email is ready below → 📋 copy it or open it in your mail app.',
          )}
        </p>

        <div className="card stack-sm">
          {emailFields.map(f => (
            <label key={f.key} className="field">
              <span className="field-label">{tx(f.label)}</span>
              <input
                type={f.type ?? 'text'}
                value={form[f.key] ?? ''}
                placeholder={tx(f.placeholder)}
                onChange={e => setForm(prev => ({ ...prev, [f.key]: e.target.value }))}
              />
            </label>
          ))}
        </div>

        <div className="tabs ac-tabs" role="tablist">
          <button className={lang === 'en' ? 'active' : ''} onClick={() => setLang('en')} role="tab" aria-selected={lang === 'en'}>
            {t('ইংরেজি', 'English')}
          </button>
          <button className={lang === 'ko' ? 'active' : ''} onClick={() => setLang('ko')} role="tab" aria-selected={lang === 'ko'}>
            한국어
          </button>
        </div>

        {editing ? (
          <div className="card stack-sm edit-card" lang={lang}>
            <div className="muted small">
              {t('✏️ টেমপ্লেট বদলাও। এই ঘরগুলো নিজে থেকে পূরণ হবে:', '✏️ Edit the template. These boxes get filled in automatically:')} [myName],
              [professorName], [myUniversity], [myInterest], [myEmail]
            </div>
            <label className="field">
              <span className="field-label">{t('বিষয়ের (subject) টেমপ্লেট', 'Subject template')}</span>
              <input value={tpl.subject} onChange={e => setTpl('subject', e.target.value)} />
            </label>
            <label className="field">
              <span className="field-label">{t('মূল লেখার টেমপ্লেট', 'Body template')}</span>
              <textarea rows={12} value={tpl.body} onChange={e => setTpl('body', e.target.value)} />
            </label>
          </div>
        ) : (
          <div className="card stack-sm ac-email" lang={lang}>
            <div className="field-label">{t('বিষয় (subject)', 'Subject')}</div>
            <div className="ac-subject">{subject}</div>
            <div className="field-label">{t('মূল লেখা', 'Body')}</div>
            <div className="preview ac-body">{body}</div>
          </div>
        )}

        {lang === 'ko' && (
          <div className="notice small">
            {t(
              '⚠️ কোরিয়ান ভার্সন পাঠানোর আগে কোনো কোরিয়ান বন্ধুকে দিয়ে চেক করিয়ে নিও।',
              '⚠️ Ask a Korean friend to check the Korean version before you send it.',
            )}
          </div>
        )}
        {missing.length > 0 && (
          <div className="muted small">
            {t('⚠️ এখনো বাকি:', '⚠️ Still missing:')} {missing.map(labelOf).join(', ')}
          </div>
        )}

        <div className="row two">
          <CopyButton text={subject} label={t('📋 বিষয় কপি করো', '📋 Copy Subject')} copiedLabel={t('কপি হয়েছে ✅', 'Copied ✅')} ms={2000} />
          <CopyButton text={body} label={t('📋 মূল লেখা কপি করো', '📋 Copy Body')} copiedLabel={t('কপি হয়েছে ✅', 'Copied ✅')} ms={2000} />
        </div>
        <a className="btn btn-ghost" href={mailtoLink(subject, body)}>
          {t('📧 মেইল অ্যাপে খোলো', '📧 Open in Mail')}
        </a>

        <div className="card stack-sm">
          <div className="section-title">{t('✅ ইমেইল চেকলিস্ট', '✅ Email checklist')}</div>
          <ProgressBar value={countTicked(emailChecklist, ticks)} total={emailChecklist.length} />
          <TaskList tasks={emailChecklist} onTasks={checklist.set} ticks={ticks} onToggle={toggle} editing={editing} idPrefix="em" />
        </div>

        <div className="card ac-tips">
          <div className="section-title">{t('💡 টিপস', '💡 Tips')}</div>
          <EditableList<TextItem>
            items={tips.value}
            onChange={tips.set}
            editing={editing}
            fields={[{ key: 'text', label: t('টিপ', 'Tip') }]}
            blank={() => ({ text: '' })}
            idPrefix="tip"
            addLabel={t('টিপ যোগ করো', 'Add tip')}
            render={x => <li>{tx(x.text)}</li>}
            as="ul"
          />
        </div>
      </div>
    </>
  );
}
