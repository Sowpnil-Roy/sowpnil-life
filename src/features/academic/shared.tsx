import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import ChecklistItem from '../../components/ChecklistItem';
import { EditBanner, EditToggle } from '../../components/EditControls';
import EditableList, { type FieldDef } from '../../components/EditableList';
import type { AcademicTask } from '../../data/types';
import type { TickMap } from '../../lib/academic';
import { t, tx } from '../../lib/i18n';

/** Task edit er ghor (function, jate render er shomoy bhasha onujayi label ashe) */
export const taskFields = (): FieldDef<AcademicTask>[] => [
  { key: 'title', label: t('কাজ', 'Task'), placeholder: t('কী করবে?', 'What will you do?') },
  { key: 'detail', label: t('বিস্তারিত (ঐচ্ছিক)', 'Details (optional)'), kind: 'textarea' },
  { key: 'link', label: t('🔗 লিংক (ঐচ্ছিক)', '🔗 Link (optional)'), kind: 'link' },
];

export const blankTask = (): Omit<AcademicTask, 'id'> => ({ title: '' });

/** Upore: "← Academic Prep" + ✏️ Edit button; edit mode e banner */
export function AcTop({
  editing,
  setEditing,
  edited,
  onReset,
  back = true,
}: {
  editing: boolean;
  setEditing: (v: boolean) => void;
  edited: boolean;
  onReset: () => void;
  back?: boolean;
}) {
  return (
    <>
      <div className="page-tools">
        {back && (
          <Link to="/academic" className="btn btn-sm btn-ghost ac-back">
            ← {t('একাডেমিক প্রস্তুতি', 'Academic Prep')}
          </Link>
        )}
        <span className="spacer" />
        <EditToggle on={editing} onToggle={() => setEditing(!editing)} />
      </div>
      {editing && <EditBanner edited={edited} onReset={onReset} />}
    </>
  );
}

/** Tick deya jay emon task list; edit mode e add/edit/delete */
export function TaskList({
  tasks,
  onTasks,
  ticks,
  onToggle,
  editing,
  addLabel,
  idPrefix = 'task',
}: {
  tasks: AcademicTask[];
  onTasks: (t: AcademicTask[]) => void;
  ticks: TickMap;
  onToggle: (id: string) => void;
  editing: boolean;
  addLabel?: string;
  idPrefix?: string;
}) {
  return (
    <EditableList<AcademicTask>
      items={tasks}
      onChange={onTasks}
      editing={editing}
      fields={taskFields()}
      blank={blankTask}
      idPrefix={idPrefix}
      addLabel={addLabel ?? t('কাজ যোগ করো', 'Add task')}
      className="stack-sm"
      empty={<div className="muted small">{t('কোনো কাজ নেই। ✏️ এডিট চেপে যোগ করো।', 'No tasks yet. Tap ✏️ Edit to add some.')}</div>}
      render={t => (
        <ChecklistItem checked={!!ticks[t.id]} onToggle={() => onToggle(t.id)} title={t.title || '—'} detail={t.detail} link={t.link} />
      )}
    />
  );
}

/** Ekta lekha: edit mode e textarea */
export function EditableText({
  value,
  onValue,
  editing,
  label,
  rows = 2,
  children,
}: {
  value: string;
  onValue: (v: string) => void;
  editing: boolean;
  label: string;
  rows?: number;
  children: ReactNode;
}) {
  if (!editing) return <>{children}</>;
  return (
    <label className="field edit-card">
      <span className="field-label">✏️ {label}</span>
      <textarea rows={rows} value={tx(value)} onChange={e => onValue(e.target.value)} />
    </label>
  );
}
