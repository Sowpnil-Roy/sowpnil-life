import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import SpeakButton from './SpeakButton';
import { t } from '../lib/i18n';

interface Props {
  ko: string | null;
  sub?: string;
  onClose: () => void;
}

/** 📺 Full screen e boro Korean lekha: dokandar/driver ke dekhao */
export default function ShowToKoreanModal({ ko, sub, onClose }: Props) {
  useEffect(() => {
    if (!ko) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [ko, onClose]);

  if (!ko) return null;
  const size = ko.length > 30 ? '2.2rem' : ko.length > 14 ? '3.2rem' : '4.4rem';

  return createPortal(
    <div className="show-modal" onClick={onClose} role="dialog" aria-modal="true">
      <div className="show-ko" style={{ fontSize: size }}>
        {ko}
      </div>
      {sub && <div className="show-sub">{sub}</div>}
      <div className="show-actions" onClick={e => e.stopPropagation()}>
        <SpeakButton text={ko} label={t('শোনাও', 'Play')} className="light" />
        <button className="btn btn-ghost light" onClick={onClose}>
          {t('✕ বন্ধ', '✕ Close')}
        </button>
      </div>
      <div className="show-hint">{t('যেকোনো জায়গায় ট্যাপ করলে বন্ধ হবে', 'Tap anywhere to close')}</div>
    </div>,
    document.body,
  );
}
