import { useEffect, useRef } from 'react';
import { t } from '../lib/i18n';

export interface LiveLine {
  id: string;
  ko: string;
  translated: string;
  lang: 'en' | 'bn';
  status: 'pending' | 'done' | 'error';
  time: string;
}

interface Props {
  lines: LiveLine[];
  interim: string;
  onLineTap?: (line: LiveLine) => void;
  onRetry?: (line: LiveLine) => void;
}

/** 🌐 Translator subtitle: Korean chhoto, translation BORO */
export default function SubtitleView({ lines, interim, onLineTap, onRetry }: Props) {
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [lines.length, interim]);

  return (
    <div className="subtitle-view" aria-live="polite">
      {lines.length === 0 && !interim && (
        <div className="sub-empty">
          <span className="sub-dots" aria-hidden="true">
            • • •
          </span>
          <span>{t('START চাপলে এখানে কোরিয়ান লেখা আর অনুবাদ আসবে।', 'Press START and the Korean text and translation will appear here.')}</span>
          <span className="sub-empty-hint">{t('লাইনে ট্যাপ করলে ফ্ল্যাশকার্ডে যোগ হবে।', 'Tap a line to add it to flashcards.')}</span>
        </div>
      )}
      {lines.map(l => (
        <div key={l.id} className="sub-line" onClick={() => onLineTap?.(l)}>
          <div className="sub-ko">{l.ko}</div>
          {l.status === 'pending' && <div className="sub-tr pending">...</div>}
          {l.status === 'done' && <div className="sub-tr">{l.translated}</div>}
          {l.status === 'error' && (
            <div className="sub-tr error">
              {t('⚠️ অনুবাদ হয়নি', '⚠️ Translation failed')}{' '}
              {onRetry && (
                <button
                  className="btn btn-sm btn-ghost"
                  onClick={e => {
                    e.stopPropagation();
                    onRetry(l);
                  }}
                >
                  {t('🔁 আবার', '🔁 Retry')}
                </button>
              )}
            </div>
          )}
        </div>
      ))}
      {interim && <div className="sub-interim">{interim}</div>}
      <div ref={endRef} />
    </div>
  );
}
