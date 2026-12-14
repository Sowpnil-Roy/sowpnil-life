import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Phrase, VoiceRecord } from '../data/types';
import { t, tx } from '../lib/i18n';
import { useStored } from '../lib/useStored';
import SpeakButton from './SpeakButton';
import ShowToKoreanModal from './ShowToKoreanModal';

interface Props {
  phrase: Phrase;
  showPractice?: boolean;
  tag?: string;
  /** Sobuj chhoto lekha (Home: "আজকের বাক্য · মৌলিক কথা") */
  label?: string;
  className?: string;
  /** false hole "সেভ" button dekhay na (design: jorurি page) */
  showFav?: boolean;
}

export default function PhraseCard({ phrase, showPractice = true, tag, label, className = '', showFav = true }: Props) {
  const [favorites, setFavorites] = useStored<string[]>('kl.favorites', []);
  const [voice] = useStored<Record<string, VoiceRecord>>('kl.voice', {});
  const [show, setShow] = useState(false);
  const fav = favorites.includes(phrase.id);
  const best = voice[phrase.id]?.best;

  const toggleFav = () =>
    setFavorites(prev => (prev.includes(phrase.id) ? prev.filter(id => id !== phrase.id) : [...prev, phrase.id]));

  return (
    <div className={`card phrase-card ${className}`}>
      {tag && <div className="tag">{tag}</div>}
      {label && <span className="tp-label">{label}</span>}
      <div className="ko">{phrase.ko}</div>
      <div className="rom">{phrase.rom}</div>
      <div className="bn">{tx(phrase.bn)}</div>
      {phrase.note && <div className="note">💡 {tx(phrase.note)}</div>}
      <div className="phrase-actions">
        <SpeakButton text={phrase.ko} />
        <SpeakButton text={phrase.ko} slow />
        <button className="icon-btn" onClick={() => setShow(true)} title={t('কোরিয়ানকে দেখাও', 'Show to a Korean')} aria-label={t('কোরিয়ানকে দেখাও', 'Show to a Korean')}>
          <span className="btn-label">{t('বড় করে', 'Show big')}</span>
        </button>
        {showPractice && (
          <Link to={`/practice?id=${phrase.id}`} className="icon-btn" title={t('উচ্চারণ অনুশীলন', 'Pronunciation practice')} aria-label={t('অনুশীলন', 'Practice')}>
            <span className="btn-label">{t('বলো', 'Speak')}</span>
            {best !== undefined && <span className={`mini-score s-${best >= 90 ? 'great' : best >= 70 ? 'good' : 'retry'}`}>{best}%</span>}
          </Link>
        )}
        {showFav && (
          <button className={`icon-btn fav ${fav ? 'on' : ''}`} onClick={toggleFav} aria-label={t('প্রিয়', 'Favorite')} aria-pressed={fav}>
            <span className="btn-label">{fav ? t('★ সেভ করা', '★ Saved') : t('সেভ', 'Save')}</span>
          </button>
        )}
      </div>
      <ShowToKoreanModal ko={show ? phrase.ko : null} sub={tx(phrase.bn)} onClose={() => setShow(false)} />
    </div>
  );
}
