import { useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ColorDots } from '../../components/EditControls';
import PageHeader from '../../components/PageHeader';
import ProgressBar from '../../components/ProgressBar';
import { ACADEMIC_KEYS, countTicked, useAc, type CustomSection, type TickMap } from '../../lib/academic';
import { colorStyle } from '../../lib/editable';
import { t, tx } from '../../lib/i18n';
import { useStored } from '../../lib/useStored';
import { AcTop, TaskList } from './shared';

/** User er nijer banano Academic section: nam, icon, rong, kaj — shob nije thik kore */
export default function CustomSectionPage() {
  const { sectionId } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const customE = useAc('custom');
  const [ticks, setTicks] = useStored<TickMap>(ACADEMIC_KEYS.custom, {});
  const [editing, setEditing] = useState(params.get('edit') === '1');
  const section = customE.value.find(s => s.id === sectionId);

  if (!section) {
    return (
      <>
        <PageHeader title={t('পাওয়া যায়নি', 'Not found')} back />
        <div className="page stack">
          <div className="empty">{t('এই সেকশন নেই (হয়তো মুছে ফেলা হয়েছে)।', 'This section does not exist (maybe it was deleted).')}</div>
          <Link to="/academic" className="btn btn-primary">
            ← {t('একাডেমিক প্রস্তুতি', 'Academic Prep')}
          </Link>
        </div>
      </>
    );
  }

  const patch = (p: Partial<CustomSection>) => customE.set(prev => prev.map(s => (s.id === section.id ? { ...s, ...p } : s)));
  const toggle = (id: string) => setTicks(prev => ({ ...prev, [id]: !prev[id] }));
  const remove = () => {
    const name = tx(section.title) || t('এই সেকশন', 'this section');
    if (!window.confirm(t(`"${name}" আর এর সব কাজ মুছে ফেলবে?`, `Delete "${name}" and all its tasks?`))) return;
    customE.set(prev => prev.filter(s => s.id !== section.id));
    navigate('/academic', { replace: true });
  };

  return (
    <>
      <PageHeader title={tx(section.title) || t('নতুন সেকশন', 'New section')} glyph={section.icon && section.icon !== '📌' ? section.icon : '새'} glyphTone="butter" back />
      <div className="page stack">
        <AcTop editing={editing} setEditing={setEditing} edited={false} onReset={() => undefined} />

        {editing ? (
          <div className="card stack-sm edit-card">
            <div className="row two">
              <label className="field">
                <span className="field-label">{t('আইকন (ইমোজি)', 'Icon (emoji)')}</span>
                <input value={section.icon} onChange={e => patch({ icon: e.target.value })} maxLength={8} />
              </label>
              <label className="field">
                <span className="field-label">{t('নাম', 'Name')}</span>
                <input
                  value={tx(section.title)}
                  onChange={e => patch({ title: e.target.value })}
                  placeholder={t('যেমন: TOPIK প্রস্তুতি', 'e.g. TOPIK prep')}
                  autoFocus
                />
              </label>
            </div>
            <label className="field">
              <span className="field-label">{t('ছোট লেখা (ঐচ্ছিক)', 'Short line (optional)')}</span>
              <input
                value={tx(section.sub)}
                onChange={e => patch({ sub: e.target.value })}
                placeholder={t('যেমন: লেভেল 2 পর্যন্ত', 'e.g. Up to Level 2')}
              />
            </label>
            <div className="field">
              <span className="field-label">{t('🎨 রং', '🎨 Colour')}</span>
              <ColorDots value={section.color} onPick={c => patch({ color: c })} />
            </div>
          </div>
        ) : (
          <div className="card" style={colorStyle(section.color)}>
            {section.sub && <div className="muted small">{tx(section.sub)}</div>}
            <ProgressBar value={countTicked(section.tasks, ticks)} total={section.tasks.length} label={t('অগ্রগতি', 'Progress')} />
          </div>
        )}

        <div className="card stack-sm">
          <div className="section-title">{t('✅ কাজের তালিকা', '✅ Task list')}</div>
          <TaskList tasks={section.tasks} onTasks={tasks => patch({ tasks })} ticks={ticks} onToggle={toggle} editing={editing} idPrefix="ct" />
        </div>

        {editing && (
          <button className="btn btn-danger" onClick={remove}>
            {t('🗑️ পুরো সেকশন মুছে ফেলো', '🗑️ Delete the whole section')}
          </button>
        )}
      </div>
    </>
  );
}
