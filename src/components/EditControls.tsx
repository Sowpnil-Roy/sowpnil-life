import { NOTE_COLORS } from '../lib/editable';
import { t, tx } from '../lib/i18n';

/** Page er "✏️ Edit" ↔ "✅ শেষ" button */
export function EditToggle({ on, onToggle, label }: { on: boolean; onToggle: () => void; label?: string }) {
  return (
    <button className={`btn btn-sm ${on ? 'btn-primary' : 'btn-ghost'} edit-toggle`} onClick={onToggle} aria-pressed={on}>
      {on ? t('✓ শেষ', '✓ Done') : (label ?? t('এডিট', 'Edit'))}
    </button>
  );
}

/** Edit mode e upore choto bar: ki kora jay + default e ferar button */
export function EditBanner({ onReset, edited }: { onReset: () => void; edited: boolean }) {
  return (
    <div className="notice small edit-banner">
      <span className="grow">
        {t(
          '✏️ এডিট মোড: লেখা বদলাও, ↑↓ দিয়ে সাজাও, 🗑️ দিয়ে মুছো, ＋ দিয়ে নতুন যোগ করো।',
          '✏️ Edit mode: change the text, reorder with ↑↓, delete with 🗑️, add new with ＋.',
        )}
      </span>
      {edited && (
        <button
          className="btn btn-sm btn-ghost"
          onClick={() => {
            if (window.confirm(t('এই পেজের সব পরিবর্তন মুছে আগের অবস্থায় (default) ফেরত যাবে?', 'All changes on this page will be undone and it goes back to the default. Continue?'))) onReset();
          }}
        >
          {t('↺ আগের মতো', '↺ Default')}
        </button>
      )}
    </div>
  );
}

export function ColorDots({ value, onPick }: { value: string; onPick: (c: string) => void }) {
  return (
    <div className="color-dots" role="radiogroup" aria-label={t('রং', 'Colour')}>
      {NOTE_COLORS.map(c => (
        <button
          key={c.id || 'none'}
          role="radio"
          aria-checked={value === c.id}
          aria-label={tx(c.label)}
          title={tx(c.label)}
          className={`color-dot ${value === c.id ? 'active' : ''}`}
          style={{ background: c.id ? `var(--${c.id})` : 'var(--surface)' }}
          onClick={() => onPick(c.id)}
        />
      ))}
    </div>
  );
}
