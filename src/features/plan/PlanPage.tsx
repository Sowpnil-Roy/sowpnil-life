import { useState } from 'react';
import { ColorDots } from '../../components/EditControls';
import EditableList from '../../components/EditableList';
import PageHeader from '../../components/PageHeader';
import ProgressBar from '../../components/ProgressBar';
import { colorStyle, moveItem, uid } from '../../lib/editable';
import { t, tx } from '../../lib/i18n';
import { planStats, usePlanNotes, type PlanItem, type PlanNote } from '../../lib/plan';

type Filter = 'all' | 'todo' | 'done';
const FILTERS: { id: Filter; bn: string; en: string }[] = [
  { id: 'all', bn: 'সব', en: 'All' },
  { id: 'todo', bn: 'বাকি', en: 'To do' },
  { id: 'done', bn: 'শেষ', en: 'Done' },
];

const isDone = (n: PlanNote) => n.items.length > 0 && n.items.every(i => i.done);

export default function PlanPage() {
  const { value: notes, set: setNotes, reset, edited } = usePlanNotes();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [selId, setSelId] = useState<string | null>(null);
  const [filter, setFilter] = useState<Filter>('all');
  const stats = planStats(notes);

  const patchNote = (id: string, patch: Partial<PlanNote>) =>
    setNotes(prev => prev.map(n => (n.id === id ? { ...n, ...patch } : n)));

  const addNote = () => {
    const note: PlanNote = { id: uid('note'), title: '', sub: '', color: 't5', body: '', items: [] };
    setNotes(prev => [note, ...prev]);
    setEditingId(note.id);
    setSelId(note.id);
    setFilter('all');
  };

  const deleteNote = (n: PlanNote) => {
    const name = tx(n.title) || t('এই নোট', 'this note');
    if (!window.confirm(t(`"${name}" মুছে ফেলবে?`, `Delete "${name}"?`))) return;
    setNotes(prev => prev.filter(x => x.id !== n.id));
    if (editingId === n.id) setEditingId(null);
    if (selId === n.id) setSelId(null);
  };

  const shown = notes.filter(n => (filter === 'all' ? true : filter === 'done' ? isDone(n) : !isDone(n)));
  // Design: ekta shoptaho dekhay (chip theke bachai); na bachle je shoptaho ekhon cholche
  const sel = shown.find(n => n.id === selId) ?? shown.find(n => n.id === stats.currentNote?.id) ?? shown[0];
  const selIdx = sel ? notes.findIndex(x => x.id === sel.id) : -1;
  const cur = stats.currentNote;

  return (
    <>
      <PageHeader title={t('পড়ার পরিকল্পনা', 'Study Plan')} badge={t(`মোট ${stats.done}/${stats.total} · ${stats.pct}%`, `Total ${stats.done}/${stats.total} · ${stats.pct}%`)} />
      <div className="page plan-page">
        <div className="plan-weeks">
          {sel?.sub && <span className="plan-phase">{tx(sel.sub)}</span>}
          <div className="chips wrap" role="tablist" aria-label={t('সপ্তাহ', 'Week')}>
            {shown.map(n => (
              <button
                key={n.id}
                role="tab"
                aria-selected={sel?.id === n.id}
                className={`chip ${sel?.id === n.id ? 'active' : ''} ${isDone(n) ? 'is-done' : ''}`}
                onClick={() => setSelId(n.id)}
              >
                {isDone(n) ? '✓ ' : ''}
                {tx(n.title) || t('নাম ছাড়া নোট', 'Untitled note')}
              </button>
            ))}
          </div>
        </div>

        <div className="split plan-split">
          <div className="main">
            {sel ? (
              <NoteCard
                key={sel.id}
                note={sel}
                open
                onOpen={() => {}}
                editing={editingId === sel.id}
                onEdit={v => setEditingId(v ? sel.id : null)}
                onPatch={p => patchNote(sel.id, p)}
                onDelete={() => deleteNote(sel)}
                onMove={dir => setNotes(prev => moveItem(prev, selIdx, dir))}
                first={selIdx === 0}
                last={selIdx === notes.length - 1}
              />
            ) : (
              <div className="empty card">
                {notes.length
                  ? t('এই ফিল্টারে কোনো নোট নেই', 'No notes for this filter')
                  : t('কোনো নোট নেই। ＋ নতুন নোট চাপো।', 'No notes yet. Tap ＋ New note.')}
              </div>
            )}
          </div>

          <div className="side">
            {cur && stats.currentItem && (
              <div className="card bg-mint plan-now" style={{ transform: 'rotate(1deg)' }}>
                <b className="plan-now-title">{tx(cur.title)}</b>
                <span className="plan-now-task">{tx(stats.currentItem.text)}</span>
                {sel?.id !== cur.id && (
                  <button className="ul-link plan-now-go" onClick={() => setSelId(cur.id)}>
                    {t('এই সপ্তাহে যাও →', 'Go to this week →')}
                  </button>
                )}
              </div>
            )}

            <div className="card plan-tools">
              <span className="plan-total-label">{t('সব মিলিয়ে', 'Overall')}</span>
              <span className="plan-total stat-num">
                {stats.done}/{stats.total}
              </span>
              <ProgressBar value={stats.done} total={stats.total} />
              <div className="chips wrap">
                {FILTERS.map(f => (
                  <button key={f.id} className={`chip small ${filter === f.id ? 'active' : ''}`} onClick={() => setFilter(f.id)}>
                    {t(f.bn, f.en)}
                  </button>
                ))}
              </div>
              <button className="btn btn-primary" onClick={addNote}>
                ＋ {t('নতুন নোট', 'New note')}
              </button>
              <div className="muted small">
                {t('💡 নোটের এডিট বাটনে চাপলে নাম, রং, কাজ সব বদলাতে পারবে।', '💡 Press Edit on a note to change its name, colour and tasks.')}
              </div>
              {edited && (
                <button
                  className="btn btn-ghost"
                  onClick={() => {
                    if (
                      window.confirm(
                        t(
                          'সব নোট মুছে আগের 11 সপ্তাহের প্ল্যান ফেরত আসবে। নিশ্চিত?',
                          'All notes will be deleted and the default 11-week plan will come back. Are you sure?',
                        ),
                      )
                    ) {
                      reset();
                      setEditingId(null);
                      setSelId(null);
                    }
                  }}
                >
                  {t('↺ আগের প্ল্যানে ফেরত যাও', '↺ Back to the default plan')}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

interface CardProps {
  note: PlanNote;
  open: boolean;
  onOpen: (v: boolean) => void;
  editing: boolean;
  onEdit: (v: boolean) => void;
  onPatch: (p: Partial<PlanNote>) => void;
  onDelete: () => void;
  onMove: (dir: -1 | 1) => void;
  first: boolean;
  last: boolean;
}

function NoteCard({ note, open, onOpen, editing, onEdit, onPatch, onDelete, onMove, first, last }: CardProps) {
  const [quick, setQuick] = useState('');
  const done = note.items.filter(i => i.done).length;
  const total = note.items.length;
  const setItems = (items: PlanItem[]) => onPatch({ items });

  const quickAdd = () => {
    const text = quick.trim();
    if (!text) return;
    setItems([...note.items, { id: uid('task'), text, done: false }]);
    setQuick('');
  };

  return (
    <article className={`note-card ${editing ? 'editing' : ''}`} style={colorStyle(note.color)}>
      <div className="note-head">
        <button className="note-title-btn" onClick={() => onOpen(!open)} aria-expanded={open || editing}>
          <span className="note-title">{tx(note.title) || t('নাম ছাড়া নোট', 'Untitled note')}</span>
          {note.sub && <span className="muted small">{tx(note.sub)}</span>}
        </button>
        {total > 0 && <span className={done === total ? 'badge ok' : 'badge'}>{done === total ? '✓' : `${done}/${total}`}</span>}
        <button
          className={`icon-btn sm ${editing ? 'on' : ''}`}
          aria-label={editing ? t('এডিট শেষ', 'Done editing') : t('নোট এডিট করো', 'Edit note')}
          onClick={() => onEdit(!editing)}
        >
          {editing ? t('শেষ', 'Done') : t('এডিট', 'Edit')}
        </button>
      </div>

      {editing ? (
        <div className="stack-sm note-edit">
          <label className="field">
            <span className="field-label">{t('নাম', 'Name')}</span>
            <input
              value={tx(note.title)}
              onChange={e => onPatch({ title: e.target.value })}
              placeholder={t('যেমন: সপ্তাহ 12 / TOPIK প্রস্তুতি', 'e.g. Week 12 / TOPIK prep')}
              autoFocus
            />
          </label>
          <label className="field">
            <span className="field-label">{t('ছোট লেখা (ঐচ্ছিক)', 'Short line (optional)')}</span>
            <input value={tx(note.sub)} onChange={e => onPatch({ sub: e.target.value })} placeholder={t('যেমন: ধাপ 4: ল্যাব', 'e.g. Phase 4: Lab')} />
          </label>
          <div className="field">
            <span className="field-label">{t('🎨 রং', '🎨 Colour')}</span>
            <ColorDots value={note.color} onPick={c => onPatch({ color: c })} />
          </div>
          <label className="field">
            <span className="field-label">{t('📝 নোট', '📝 Note')}</span>
            <textarea
              rows={3}
              value={tx(note.body)}
              onChange={e => onPatch({ body: e.target.value })}
              placeholder={t('যা খুশি লেখো...', 'Write anything...')}
            />
          </label>
          <div className="field-label">{t('☑️ কাজের তালিকা', '☑️ Task list')}</div>
          <EditableList<PlanItem>
            items={note.items}
            onChange={setItems}
            editing
            idPrefix="task"
            fields={[{ key: 'text', label: t('কাজ', 'Task'), placeholder: t('কী করবে?', 'What will you do?') }]}
            blank={() => ({ text: '', done: false })}
            render={() => null}
            addLabel={t('কাজ যোগ করো', 'Add task')}
          />
          <div className="row note-actions">
            <button className="btn btn-sm btn-ghost" disabled={first} onClick={() => onMove(-1)} aria-label={t('নোট উপরে নাও', 'Move note up')}>
              ↑ {t('উপরে', 'Up')}
            </button>
            <button className="btn btn-sm btn-ghost" disabled={last} onClick={() => onMove(1)} aria-label={t('নোট নিচে নাও', 'Move note down')}>
              ↓ {t('নিচে', 'Down')}
            </button>
            <span className="spacer" />
            <button className="btn btn-sm btn-danger" onClick={onDelete}>
              {t('🗑️ নোট মুছে ফেলো', '🗑️ Delete note')}
            </button>
          </div>
          <button className="btn btn-primary" onClick={() => onEdit(false)}>
            {t('✅ শেষ', '✅ Done')}
          </button>
        </div>
      ) : (
        open && (
          <div className="stack-sm note-body">
            {note.items.map(it => (
              <label key={it.id} className={`check-item ${it.done ? 'done' : ''}`}>
                <input
                  type="checkbox"
                  checked={it.done}
                  onChange={() => setItems(note.items.map(x => (x.id === it.id ? { ...x, done: !x.done } : x)))}
                />
                <span>{tx(it.text) || '—'}</span>
              </label>
            ))}
            {note.body && <p className="note-text">{tx(note.body)}</p>}
            <div className="row note-quick">
              <input
                className="grow"
                value={quick}
                onChange={e => setQuick(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && quickAdd()}
                placeholder={t('＋ নতুন কাজ লিখে এন্টার চাপো', '＋ Type a new task and press Enter')}
                aria-label={t('নতুন কাজ', 'New task')}
              />
              {quick.trim() && (
                <button className="btn btn-sm btn-primary" onClick={quickAdd}>
                  {t('যোগ', 'Add')}
                </button>
              )}
            </div>
          </div>
        )
      )}
    </article>
  );
}
