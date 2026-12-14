import { useState } from 'react';
import MicButton from './MicButton';
import type { ListenLang } from '../lib/voice';
import { t } from '../lib/i18n';

interface Props {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  voice?: boolean;
  /** Bolar bhasha baire theke (design: hero te "ভয়েসের ভাষা") — dile niche chip dekhay na */
  lang?: ListenLang;
}

export const VOICE_LANGS: { id: ListenLang; label: string }[] = [
  { id: 'bn-BD', label: 'বাং' }, // i18n-ok: bhashar naam
  { id: 'en-US', label: 'EN' },
  { id: 'ko-KR', label: '한' },
];

export default function SearchBar({ value, onChange, placeholder, voice = true, lang: outerLang }: Props) {
  const [innerLang, setLang] = useState<ListenLang>('bn-BD');
  const lang = outerLang ?? innerLang;
  const [error, setError] = useState('');

  return (
    <div className="search-wrap">
      <div className="search-bar">
        <span className="search-label">{t('খুঁজো', 'Search')}</span>
        <input
          type="search"
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder ?? t('যেমন: পানি, বাস, দাম…', 'e.g. water, bus, price…')}
          aria-label={t('খোঁজো', 'Search')}
        />
        {value && (
          <button className="icon-btn" onClick={() => onChange('')} aria-label={t('মুছে ফেলো', 'Clear')}>
            ✕
          </button>
        )}
        {voice && (
          <MicButton
            lang={lang}
            onResult={alts => {
              setError('');
              onChange(alts[0] ?? '');
            }}
            onError={setError}
          />
        )}
      </div>
      {voice && !outerLang && (
        <div className="search-langs">
          <span className="muted small">{t('🎤 বলার ভাষা:', '🎤 Voice language:')}</span>
          {VOICE_LANGS.map(l => (
            <button key={l.id} className={`chip small ${lang === l.id ? 'active' : ''}`} onClick={() => setLang(l.id)}>
              {l.id === 'bn-BD' ? t('বাং', 'BN') : l.label}
            </button>
          ))}
        </div>
      )}
      {error && <div className="notice error small">{error}</div>}
    </div>
  );
}
