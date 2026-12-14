import { useState } from 'react';
import CopyButton from '../../components/CopyButton';
import PageHeader from '../../components/PageHeader';
import ProgressBar from '../../components/ProgressBar';
import type { AcademicWeek } from '../../data/types';
import { ACADEMIC_KEYS, combineEdits, countTicked, useAc, type TickMap } from '../../lib/academic';
import { moveItem, uid } from '../../lib/editable';
import { isEn, t, tx } from '../../lib/i18n';
import { useStored } from '../../lib/useStored';
import { AcTop, EditableText, TaskList } from './shared';

export default function PythonPage() {
  const [ticks, setTicks] = useStored<TickMap>(ACADEMIC_KEYS.python, {});
  const toggle = (id: string) => setTicks(prev => ({ ...prev, [id]: !prev[id] }));
  const [editing, setEditing] = useState(false);
  const weeksE = useAc('pythonWeeks');
  const introE = useAc('pythonIntro');
  const snippetE = useAc('pythonSnippet');
  const edits = combineEdits(weeksE, introE, snippetE);
  const weeks = weeksE.value;
  const allTasks = weeks.flatMap(w => w.tasks);

  // Prothom je week e kaj baki, sheta khola thakbe
  const currentWeek = weeks.find(w => w.tasks.some(t => !ticks[t.id]))?.id;

  const patchWeek = (id: string, patch: Partial<AcademicWeek>) =>
    weeksE.set(prev => prev.map(w => (w.id === id ? { ...w, ...patch } : w)));
  const addWeek = () => weeksE.set(prev => [...prev, { id: uid('pyw'), title: `Week ${prev.length + 1}: `, tasks: [] }]);
  const deleteWeek = (w: AcademicWeek) => {
    const name = tx(w.title);
    if (!window.confirm(t(`"${name}" আর এর সব কাজ মুছে ফেলবে?`, `Delete "${name}" and all its tasks?`))) return;
    weeksE.set(prev => prev.filter(x => x.id !== w.id));
  };

  return (
    <>
      <PageHeader title="🐍 Python" back />
      <div className="page stack">
        <AcTop editing={editing} setEditing={setEditing} edited={edits.edited} onReset={edits.reset} />
        <div className="card stack-sm">
          <div className="section-title">{t('সেন্সর ডেটার জন্য Python', 'Python for sensor data')}</div>
          <EditableText value={introE.value} onValue={introE.set} editing={editing} label={t('পরিচিতি', 'Intro')} rows={3}>
            <p className="muted small ac-note">{tx(introE.value)}</p>
          </EditableText>
          <ProgressBar
            value={countTicked(allTasks, ticks)}
            total={allTasks.length}
            label={t(`${weeks.length} সপ্তাহের রোডম্যাপ`, `${weeks.length}-week roadmap`)}
          />
        </div>

        {weeks.map((w, wi) => {
          const done = countTicked(w.tasks, ticks);
          const complete = w.tasks.length > 0 && done === w.tasks.length;
          if (editing) {
            return (
              <div key={w.id} className="card stack-sm week">
                <div className="edit-card-head">
                  <span className="badge">#{wi + 1}</span>
                  <span className="spacer" />
                  <button
                    className="icon-btn sm"
                    aria-label={t('সপ্তাহ উপরে নাও', 'Move week up')}
                    disabled={wi === 0}
                    onClick={() => weeksE.set(prev => moveItem(prev, wi, -1))}
                  >
                    ↑
                  </button>
                  <button
                    className="icon-btn sm"
                    aria-label={t('সপ্তাহ নিচে নাও', 'Move week down')}
                    disabled={wi === weeks.length - 1}
                    onClick={() => weeksE.set(prev => moveItem(prev, wi, 1))}
                  >
                    ↓
                  </button>
                  <button className="icon-btn sm danger" aria-label={t('সপ্তাহ মুছে ফেলো', 'Delete week')} onClick={() => deleteWeek(w)}>
                    🗑️
                  </button>
                </div>
                <label className="field">
                  <span className="field-label">{t('সপ্তাহের নাম', 'Week name')}</span>
                  <input value={tx(w.title)} onChange={e => patchWeek(w.id, { title: e.target.value })} />
                </label>
                <TaskList tasks={w.tasks} onTasks={tasks => patchWeek(w.id, { tasks })} ticks={ticks} onToggle={toggle} editing idPrefix="py" />
              </div>
            );
          }
          return (
            <details key={w.id} className={`card week ${w.id === currentWeek ? 'current' : ''}`} open={w.id === currentWeek}>
              <summary>
                <b>{tx(w.title)}</b>
                <span className={complete ? 'badge ok' : 'badge'}>{complete ? '✅' : `${done}/${w.tasks.length}`}</span>
              </summary>
              <div className="stack-sm">
                <ProgressBar value={done} total={w.tasks.length} />
                <TaskList tasks={w.tasks} onTasks={tasks => patchWeek(w.id, { tasks })} ticks={ticks} onToggle={toggle} editing={false} />
              </div>
            </details>
          );
        })}
        {editing && (
          <button className="btn btn-ghost add-btn" onClick={addWeek}>
            ＋ {t('নতুন সপ্তাহ যোগ করো', 'Add new week')}
          </button>
        )}

        <div className="card stack-sm">
          <div className="section-title">{t('🧪 মিনি প্রজেক্টের শুরু (সপ্তাহ 4)', '🧪 Mini project starter (Week 4)')}</div>
          <p className="muted small ac-note">
            {isEn() && 'For a '}
            <code>greenhouse.csv</code> {t('ফাইলে', 'file with')} <code>time, temperature, humidity, co2, light</code>{' '}
            {t('কলাম থাকলে এটা প্রতি ঘণ্টার চার্ট বানাবে।', 'columns, this makes an hourly chart.')}
          </p>
          {editing ? (
            <label className="field">
              <span className="field-label">{t('✏️ কোড', '✏️ Code')}</span>
              <textarea className="code-edit" rows={12} value={snippetE.value} onChange={e => snippetE.set(e.target.value)} spellCheck={false} />
            </label>
          ) : (
            <pre className="code-block">
              <code>{snippetE.value}</code>
            </pre>
          )}
          <CopyButton text={snippetE.value} label={t('📋 কোড কপি করো', '📋 Copy code')} copiedLabel={t('কপি হয়েছে ✅', 'Copied ✅')} ms={2000} />
        </div>
      </div>
    </>
  );
}
