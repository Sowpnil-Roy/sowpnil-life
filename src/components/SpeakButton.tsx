import { useState, type MouseEvent } from 'react';
import { speak } from '../lib/speech';
import { t } from '../lib/i18n';

interface Props {
  text: string;
  lang?: string;
  slow?: boolean;
  label?: string;
  className?: string;
}

export default function SpeakButton({ text, lang = 'ko-KR', slow = false, label, className = '' }: Props) {
  const [playing, setPlaying] = useState(false);

  const onClick = async (e: MouseEvent) => {
    e.stopPropagation();
    setPlaying(true);
    await speak(text, lang, slow ? 0.6 : undefined);
    setPlaying(false);
  };

  // Design: lekha diye button ("শোনো" holud, "ধীরে" sada), emoji na
  const text2 = label ?? (slow ? t('ধীরে', 'Slow') : t('শোনো', 'Listen'));
  return (
    <button
      type="button"
      className={`icon-btn speak-btn ${slow ? 'slow' : 'accent'} ${playing ? 'playing' : ''} ${className}`}
      onClick={onClick}
      aria-label={slow ? t('আস্তে শোনো', 'Listen slowly') : t('শোনো', 'Listen')}
      title={slow ? t('আস্তে শোনো', 'Listen slowly') : t('শোনো', 'Listen')}
    >
      <span className="btn-label">{text2}</span>
    </button>
  );
}
