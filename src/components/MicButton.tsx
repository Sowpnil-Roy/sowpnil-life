import { useState, type MouseEvent } from 'react';
import { isVoiceSupported, listen, stopListening, voiceErrorMessage, type ListenLang } from '../lib/voice';
import { stopSpeaking } from '../lib/speech';
import { t } from '../lib/i18n';

interface Props {
  lang: ListenLang;
  onResult: (alternatives: string[]) => void;
  onError?: (message: string) => void;
  label?: string;
  big?: boolean;
  className?: string;
}

export default function MicButton({ lang, onResult, onError, label, big = false, className = '' }: Props) {
  const [listening, setListening] = useState(false);
  const supported = isVoiceSupported();

  const onClick = async (e: MouseEvent) => {
    e.stopPropagation();
    if (listening) {
      stopListening();
      return;
    }
    stopSpeaking();
    setListening(true);
    try {
      const alts = await listen(lang);
      onResult(alts);
    } catch (err) {
      onError?.(voiceErrorMessage((err as Error).message));
    } finally {
      setListening(false);
    }
  };

  return (
    <button
      type="button"
      className={`mic-btn ${big ? 'big' : ''} ${listening ? 'listening' : ''} ${className}`}
      onClick={onClick}
      disabled={!supported}
      title={supported ? t('বলো', 'Speak') : t('এই ব্রাউজারে ভয়েস নেই (Chrome ব্যবহার করো)', 'No voice input in this browser (use Chrome)')}
      aria-label={listening ? t('থামাও', 'Stop') : t('বলো', 'Speak')}
    >
      {label ? null : '🎤'}{label && <span className="btn-label">{listening ? t('শুনছি...', 'Listening...') : label}</span>}
    </button>
  );
}
