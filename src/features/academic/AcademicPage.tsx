import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import EditableList from '../../components/EditableList';
import ProgressBar from '../../components/ProgressBar';
import { combineEdits, useAc, useAcademicProgress, type CustomSection, type Progress } from '../../lib/academic';
import { daysBetween, localDate } from '../../lib/date';
import { colorStyle, uid } from '../../lib/editable';
import { t, tx } from '../../lib/i18n';
import { noEmoji } from '../../lib/pageMeta';
import { AcTop } from './shared';

export default function AcademicPage() {
  const prog = useAcademicProgress();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const hubE = useAc('hub');
  const customE = useAc('custom');
  const edits = combineEdits(hubE, customE);
  const hub = hubE.value;
  const daysLeft = hub.classStart ? daysBetween(localDate(), hub.classStart) : 0;
  const setHub = (patch: Partial<typeof hub>) => hubE.set(prev => ({ ...prev, ...patch }));

  const tiles: { to: string; icon: string; label: string; sub: string; p: Progress; color?: string }[] = [
    {
      to: '/academic/email',
      icon: '✉️',
      label: t('প্রফেসরকে ইমেইল', 'Professor Email'),
      sub: t('পরিচয়ের ইমেইল + চেকলিস্ট', 'Intro email + checklist'),
      p: prog.email,
    },
    { to: '/academic/python', icon: '🐍', label: 'Python', sub: t('সেন্সর ডেটার জন্য', 'For sensor data'), p: prog.python },
    {
      to: '/academic/iot',
      icon: '🔌',
      label: t('IoT-র বেসিক', 'IoT Basics'),
      sub: t('Arduino, Raspberry Pi, সেন্সর', 'Arduino, Raspberry Pi, sensors'),
      p: prog.iot,
    },
    { to: '/academic/reading', icon: '📖', label: t('পড়াশোনা', 'Reading'), sub: t('টপিক + পেপারের তালিকা', 'Topics + paper list'), p: prog.reading },
    {
      to: '/academic/lab',
      icon: '🙇',
      label: t('ল্যাব কালচার', 'Lab Culture'),
      sub: t('কোরিয়ান ল্যাবে কী করবে, কী না', "Do's and don'ts in a Korean lab"),
      p: prog.lab,
    },
    ...customE.value.map(c => ({
      to: `/academic/s/${c.id}`,
      icon: c.icon || '📌',
      label: tx(c.title) || t('নাম ছাড়া সেকশন', 'Untitled section'),
      sub: tx(c.sub),
      p: prog.sections[c.id] ?? { done: 0, total: 0, pct: 0 },
      color: c.color,
    })),
  ];

  const newSection = () => {
    const s: CustomSection = { id: uid('sec'), icon: '📌', title: '', sub: '', color: 't3', tasks: [] };
    customE.set(prev => [...prev, s]);
    navigate(`/academic/s/${s.id}?edit=1`);
  };

  // Design: tile gulo pink → butter → sky → mint → lilac ghure ghure
  const TONES = ['pink', 'butter', 'sky', 'mint', 'lilac'];
  const TILTS = [-1, 0.8, -0.5, 1, -0.8, 0.5];

  return (
    <>
      <div className="page">
        <div className="ac-top">
          <section className="ac-hero page-hero">
            {hub.motto && <span className="ph-badge ac-badge">{tx(hub.motto)}</span>}
            <h1>{t('একাডেমিক প্রস্তুতি', 'Academic Prep')}</h1>
            <p className="ph-desc">
              {t(
                'ইমেইল, Python, IoT চেকলিস্ট, শেষ করা পড়ার টপিক আর তোমার নিজের সেকশন মিলিয়ে হিসাব।',
                'Counts the Email, Python and IoT checklists, finished reading topics and your own sections.',
              )}
            </p>
            <div className="ac-prog">
              <ProgressBar value={prog.overall.done} total={prog.overall.total} label={t('সব মিলিয়ে প্রস্তুতি', 'Overall prep')} />
            </div>
            <AcTop editing={editing} setEditing={setEditing} edited={edits.edited} onReset={edits.reset} back={false} />
          </section>
          {hub.showCountdown && hub.classStart && (
            <div className="ac-count">
              {daysLeft > 0 ? (
                <>
                  <span className="ac-count-num">{daysLeft}</span>
                  <span className="ac-count-label">{t('দিন পর ক্লাস শুরু', daysLeft === 1 ? 'day until classes start' : 'days until classes start')}</span>
                </>
              ) : (
                <span className="ac-count-label ac-hero-started">{t('ক্লাস শুরু হয়ে গেছে! 화이팅!', 'Classes have started! 화이팅!')}</span>
              )}
            </div>
          )}
        </div>

        {editing && (
          <div className="card stack-sm edit-card">
            <label className="field">
              <span className="field-label">{t('লক্ষ্য (উপরের লেখা)', 'Goal (top line)')}</span>
              <input value={tx(hub.motto)} onChange={e => setHub({ motto: e.target.value })} />
            </label>
            <label className="field">
              <span className="field-label">{t('ক্লাস শুরুর তারিখ', 'Class start date')}</span>
              <input type="date" value={hub.classStart} onChange={e => setHub({ classStart: e.target.value })} />
            </label>
            <label className="check-item inline">
              <input type="checkbox" checked={hub.showCountdown} onChange={e => setHub({ showCountdown: e.target.checked })} />
              <span>{t('কাউন্টডাউন (কত দিন বাকি) দেখাও', 'Show countdown (days left)')}</span>
            </label>
            <label className="field">
              <span className="field-label">{t('নিচের নোট', 'Bottom note')}</span>
              <textarea rows={2} value={tx(hub.note)} onChange={e => setHub({ note: e.target.value })} />
            </label>
          </div>
        )}

        <div className="ac-tiles">
          {tiles.map((tile, i) => (
            <Link
              key={tile.to}
              to={tile.to}
              className={`ac-tile ${tile.color ? '' : `tone-${TONES[i % TONES.length]}`}`}
              style={{ ...colorStyle(tile.color), transform: `rotate(${TILTS[i % TILTS.length]}deg)` }}
            >
              <span className={`ac-ring ${tile.p.pct === 100 ? 'done' : ''}`} style={{ ['--p' as string]: tile.p.pct }} aria-hidden="true">
                <span>{tile.p.pct}%</span>
              </span>
              <span className="ac-tile-body">
                <span className="ac-tile-label">{tile.label}</span>
                {tile.sub && <span className="ac-tile-sub">{tile.sub}</span>}
              </span>
            </Link>
          ))}
          <button className="ac-tile ac-tile-add" onClick={newSection}>
            <span className="ac-ring" aria-hidden="true">
              <span>+</span>
            </span>
            <span className="ac-tile-body">
              <span className="ac-tile-label">{t('+ নতুন সেকশন', '+ New section')}</span>
              <span className="ac-tile-sub">{t('নিজের চেকলিস্ট বানাও', 'Make your own checklist')}</span>
            </span>
          </button>
        </div>

        {editing && customE.value.length > 0 && (
          <div className="stack-sm">
            <div className="section-title">{t('আমার সেকশন', 'My sections')}</div>
            <EditableList<CustomSection>
              items={customE.value}
              onChange={customE.set}
              editing
              idPrefix="sec"
              addLabel={t('নতুন সেকশন', 'New section')}
              fields={[
                { key: 'icon', label: t('আইকন (ইমোজি)', 'Icon (emoji)') },
                { key: 'title', label: t('নাম', 'Name') },
                { key: 'sub', label: t('ছোট লেখা', 'Short line') },
                { key: 'color', label: t('🎨 রং', '🎨 Colour'), kind: 'color' },
              ]}
              blank={() => ({ icon: '📌', title: '', sub: '', color: 't3', tasks: [] })}
              render={() => null}
            />
            <div className="muted small">
              {t('💡 সেকশনের কাজ বদলাতে সেকশনটা খুলে এডিট চাপো।', "💡 To change a section's tasks, open it and tap Edit.")}
            </div>
          </div>
        )}

        {hub.note && !editing && <div className="card ac-note-card">{noEmoji(tx(hub.note))}</div>}
      </div>
    </>
  );
}
