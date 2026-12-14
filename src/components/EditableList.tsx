import { Fragment, useState, type ReactNode } from 'react';
import { moveItem, uid } from '../lib/editable';
import { t, tx } from '../lib/i18n';
import { ColorDots } from './EditControls';

export type FieldKind = 'text' | 'textarea' | 'select' | 'tags' | 'link' | 'words' | 'color' | 'check';

export interface FieldDef<T> {
  key: Extract<keyof T, string>;
  label: string;
  kind?: FieldKind;
  options?: { value: string; label: string }[];
  placeholder?: string;
  lang?: string;
}

interface Props<T extends { id: string }> {
  items: T[];
  onChange: (next: T[]) => void;
  editing: boolean;
  fields: FieldDef<T>[];
  /** Notun item er shuru value (id chara) */
  blank: () => Omit<T, 'id'>;
  idPrefix: string;
  render: (item: T, index: number) => ReactNode;
  addLabel?: string;
  className?: string;
  /** View mode er wrapper tag (li dile 'ul') */
  as?: 'div' | 'ul';
  empty?: ReactNode;
}

type Word = { ko: string; rom: string; bn: string };
type Link = { label: string; url: string };

const wordsToText = (w: Word[] | undefined) => (w ?? []).map(x => [x.ko, x.rom, tx(x.bn)].join(' | ')).join('\n');
const textToWords = (s: string): Word[] =>
  s
    .split('\n')
    .map(line => line.split('|').map(p => p.trim()))
    .filter(p => p[0])
    .map(([ko, rom = '', bn = '']) => ({ ko, rom, bn }));

/**
 * Edit mode off: render() diye shadharon view.
 * Edit mode on: prottek item er form (lekha bodlano, ↑↓ shorano, 🗑️ muche fela) + "＋ notun" button.
 */
export default function EditableList<T extends { id: string }>({
  items,
  onChange,
  editing,
  fields,
  blank,
  idPrefix,
  render,
  addLabel,
  className,
  as: Wrap = 'div',
  empty,
}: Props<T>) {
  const [focusId, setFocusId] = useState<string | null>(null);
  const [undo, setUndo] = useState<{ item: T; index: number } | null>(null);

  if (!editing) {
    if (!items.length && empty) return <>{empty}</>;
    return (
      <Wrap className={className}>
        {items.map((it, i) => (
          <Fragment key={it.id}>{render(it, i)}</Fragment>
        ))}
      </Wrap>
    );
  }

  const patch = (id: string, key: string, value: unknown) =>
    onChange(items.map(it => (it.id === id ? ({ ...it, [key]: value } as T) : it)));

  const add = () => {
    const item = { ...blank(), id: uid(idPrefix) } as T;
    onChange([...items, item]);
    setFocusId(item.id);
    setUndo(null);
  };

  const removeAt = (index: number) => {
    setUndo({ item: items[index], index });
    onChange(items.filter((_, i) => i !== index));
  };

  const restore = () => {
    if (!undo) return;
    const next = [...items];
    next.splice(Math.min(undo.index, next.length), 0, undo.item);
    onChange(next);
    setUndo(null);
  };

  return (
    <div className="edit-list">
      {items.map((it, i) => (
        <div className="edit-card" key={it.id}>
          <div className="edit-card-head">
            <span className="badge">#{i + 1}</span>
            <span className="spacer" />
            <button className="icon-btn sm" aria-label={t('উপরে নাও', 'Move up')} disabled={i === 0} onClick={() => onChange(moveItem(items, i, -1))}>
              ↑
            </button>
            <button
              className="icon-btn sm"
              aria-label={t('নিচে নাও', 'Move down')}
              disabled={i === items.length - 1}
              onClick={() => onChange(moveItem(items, i, 1))}
            >
              ↓
            </button>
            <button className="icon-btn sm danger" aria-label={t('মুছে ফেলো', 'Delete')} onClick={() => removeAt(i)}>
              🗑️
            </button>
          </div>
          {fields.map((f, fi) => (
            <FieldInput
              key={f.key}
              field={f}
              value={(it as Record<string, unknown>)[f.key]}
              autoFocus={focusId === it.id && fi === 0}
              onValue={v => patch(it.id, f.key, v)}
            />
          ))}
        </div>
      ))}
      {undo && (
        <div className="notice small row">
          <span className="grow">{t('🗑️ মুছে ফেলা হয়েছে', '🗑️ Deleted')}</span>
          <button className="btn btn-sm btn-ghost" onClick={restore}>
            {t('↩️ ফেরত আনো', '↩️ Undo')}
          </button>
        </div>
      )}
      <button className="btn btn-ghost add-btn" onClick={add}>
        ＋ {addLabel ?? t('নতুন যোগ করো', 'Add new')}
      </button>
    </div>
  );
}

function FieldInput<T>({
  field,
  value,
  onValue,
  autoFocus,
}: {
  field: FieldDef<T>;
  value: unknown;
  onValue: (v: unknown) => void;
  autoFocus: boolean;
}) {
  const kind = field.kind ?? 'text';
  const common = { autoFocus, placeholder: field.placeholder, lang: field.lang };

  let input: ReactNode;
  if (kind === 'textarea') {
    input = <textarea rows={3} value={tx(value as string) ?? ''} onChange={e => onValue(e.target.value)} {...common} />;
  } else if (kind === 'select') {
    input = (
      <select value={(value as string) ?? ''} onChange={e => onValue(e.target.value)} autoFocus={autoFocus}>
        {field.options?.map(o => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    );
  } else if (kind === 'tags') {
    input = (
      <input
        value={((value as string[]) ?? []).map(s => tx(s)).join(', ')}
        onChange={e => onValue(e.target.value.split(',').map(s => s.trimStart()))}
        onBlur={e => onValue(e.target.value.split(',').map(s => s.trim()).filter(Boolean))}
        {...common}
      />
    );
  } else if (kind === 'color') {
    return (
      <div className="field">
        <span className="field-label">{field.label}</span>
        <ColorDots value={(value as string) ?? ''} onPick={onValue} />
      </div>
    );
  } else if (kind === 'check') {
    return (
      <label className="check-item inline">
        <input type="checkbox" checked={!!value} onChange={e => onValue(e.target.checked)} />
        <span>{field.label}</span>
      </label>
    );
  } else if (kind === 'words') {
    input = <WordsInput value={value as Word[] | undefined} onValue={onValue} autoFocus={autoFocus} />;
  } else if (kind === 'link') {
    const link = (value as Link | undefined) ?? { label: '', url: '' };
    const set = (k: keyof Link, v: string) => {
      const next = { ...link, [k]: v };
      onValue(next.label.trim() || next.url.trim() ? next : undefined);
    };
    input = (
      <div className="row two">
        <input value={tx(link.label)} onChange={e => set('label', e.target.value)} placeholder={t('লিংকের নাম', 'Link name')} autoFocus={autoFocus} />
        <input value={link.url} onChange={e => set('url', e.target.value)} placeholder="https://..." inputMode="url" />
      </div>
    );
  } else {
    input = <input value={tx(value as string) ?? ''} onChange={e => onValue(e.target.value)} {...common} />;
  }

  return (
    <label className="field">
      <span className="field-label">{field.label}</span>
      {input}
    </label>
  );
}

/** "ko | rom | bn" proti line e ekta shobdo — textarea te lekha rakhi jate type korar shomoy lafiye na jay */
function WordsInput({ value, onValue, autoFocus }: { value: Word[] | undefined; onValue: (v: unknown) => void; autoFocus: boolean }) {
  const [text, setText] = useState(() => wordsToText(value));
  return (
    <textarea
      rows={3}
      value={text}
      autoFocus={autoFocus}
      placeholder={t('온도 | ondo | তাপমাত্রা', '온도 | ondo | temperature')}
      onChange={e => {
        setText(e.target.value);
        onValue(textToWords(e.target.value));
      }}
    />
  );
}
