import { useState } from 'react';
import MicButton from '../../components/MicButton';
import ScoreResult from '../../components/ScoreResult';
import SpeakButton from '../../components/SpeakButton';
import { builderFinals, consonants, vowels } from '../../data/hangul';
import type { HangulLetter } from '../../data/types';
import { compose, INITIAL, MEDIAL, romanize } from '../../lib/hangul';
import { isEn, t, tx } from '../../lib/i18n';
import { bestMatch } from '../../lib/score';
import { speak } from '../../lib/speech';
import { CourseHero, LessonGrid, OpenLesson, useCourse } from './Course';

type Tab = 'learn' | 'cons' | 'vowel' | 'build';

/** Ekta jamo ke shunar moto syllable banao: ㄱ → 가, ㅓ → 어 */
const sampleOf = (l: HangulLetter, isVowel: boolean) => (isVowel ? compose('ㅇ', l.ch) : compose(l.ch, 'ㅏ'));

function LetterGrid({ letters, isVowel }: { letters: HangulLetter[]; isVowel: boolean }) {
  const [sel, setSel] = useState<HangulLetter | null>(null);

  return (
    <>
      {sel && (
        <div className="card letter-detail">
          <div className="letter-big">{sel.ch}</div>
          <div className="stack-sm">
            <div>
              <b>{tx(sel.rom)}</b>
              {/* Bangla ucharon hint: English mode e dorkar nai */}
              {!isEn() && (
                <>
                  {' '}
                  · <span className="bn-script">{sel.bn}</span>
                </>
              )}
            </div>
            <div className="muted small">
              {t('নাম:', 'Name:')} {sel.name}
            </div>
            <div className="row">
              <span className="ko-inline big">{sel.example}</span>
              <SpeakButton text={sel.example} />
            </div>
            <div className="muted small">
              {sel.exampleRom} · {tx(sel.exampleBn)}
            </div>
          </div>
        </div>
      )}
      <div className="jamo-grid">
        {letters.map(l => (
          <button
            key={l.ch}
            className={`jamo-cell ${sel?.ch === l.ch ? 'selected' : ''}`}
            onClick={() => {
              setSel(l);
              speak(sampleOf(l, isVowel));
            }}
          >
            <span className="jamo">{l.ch}</span>
            <span className="jamo-rom">{tx(l.rom)}</span>
          </button>
        ))}
      </div>
      <p className="muted small center">
        {isVowel
          ? t('ট্যাপ করলে শুনবে (ㅇ + স্বরবর্ণ, যেমন 아)', 'Tap to listen (ㅇ + vowel, e.g. 아)')
          : t('ট্যাপ করলে শুনবে (ব্যঞ্জনবর্ণ + ㅏ, যেমন 가)', 'Tap to listen (consonant + ㅏ, e.g. 가)')}
      </p>
    </>
  );
}

function Builder() {
  const [i, setI] = useState('ㄱ');
  const [m, setM] = useState('ㅏ');
  const [f, setF] = useState(' ');
  const [result, setResult] = useState<{ score: number; text: string } | null>(null);
  const [error, setError] = useState('');
  const syl = compose(i, m, f);

  const pick = (setter: (v: string) => void) => (v: string) => {
    setter(v);
    setResult(null);
  };

  return (
    <div className="stack">
      <div className="card builder-result">
        <div className="muted small">
          {i} + {m}
          {f !== ' ' ? ` + ${f}` : ''} =
        </div>
        <div className="builder-syl">{syl}</div>
        <div className="rom">{romanize(syl)}</div>
        <div className="row center">
          <SpeakButton text={syl} />
          <SpeakButton text={syl} slow />
          <MicButton
            lang="ko-KR"
            label={t('বলো', 'Speak')}
            onResult={alts => {
              setError('');
              setResult(bestMatch(syl, alts));
            }}
            onError={setError}
          />
        </div>
        {result && <ScoreResult score={result.score} target={syl} heard={result.text} />}
        {error && <div className="notice error small">{error}</div>}
      </div>

      <JamoPicker title={t('1️⃣ ব্যঞ্জনবর্ণ (শুরু)', '1️⃣ Consonant (first)')} items={[...INITIAL]} value={i} onPick={pick(setI)} />
      <JamoPicker title={t('2️⃣ স্বরবর্ণ', '2️⃣ Vowel')} items={[...MEDIAL]} value={m} onPick={pick(setM)} />
      <JamoPicker title={t('3️⃣ 받침 / নিচের অক্ষর (ঐচ্ছিক)', '3️⃣ 받침 / final (optional)')} items={builderFinals} value={f} onPick={pick(setF)} />
      <p className="muted small">
        {t(
          '💡 একা একটা সিলেবলের উচ্চারণ কিছু ব্রাউজারে একটু অদ্ভুত শোনাতে পারে; শব্দ (যেমন 한국) বেশি ভালো শোনায়।',
          '💡 A single syllable can sound a bit odd in some browsers; whole words (like 한국) sound better.',
        )}
      </p>
    </div>
  );
}

function JamoPicker({ title, items, value, onPick }: { title: string; items: string[]; value: string; onPick: (v: string) => void }) {
  return (
    <div>
      <div className="section-title">{title}</div>
      <div className="chips wrap">
        {items.map(x => (
          <button key={x} className={`chip jamo-chip ${value === x ? 'active' : ''}`} onClick={() => onPick(x)}>
            {x === ' ' ? t('✕ নেই', '✕ None') : x}
          </button>
        ))}
      </div>
    </div>
  );
}

// "শেখো" tab: design er moto prothom 10 ta mul akkhor (5 byanjon + 5 swor)
const BASIC = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅏ', 'ㅓ', 'ㅗ', 'ㅜ', 'ㅣ'];

function BasicGrid() {
  const letters = BASIC.map(ch => {
    const v = vowels.find(x => x.ch === ch);
    return { l: (v ?? consonants.find(x => x.ch === ch))!, isVowel: !!v };
  }).filter(x => x.l);
  return (
    <>
      <div className="jamo-grid basic-grid">
        {letters.map(({ l, isVowel }) => (
          <button key={l.ch} className="jamo-cell" onClick={() => speak(sampleOf(l, isVowel))} aria-label={`${l.ch} ${tx(l.rom)}`}>
            <span className="jamo">{l.ch}</span>
            <span className="jamo-rom">{tx(l.rom)}</span>
          </button>
        ))}
      </div>
      <p className="muted small center">{t('ট্যাপ করলে শুনবে। পুরো তালিকা: ব্যঞ্জনবর্ণ / স্বরবর্ণ ট্যাবে।', 'Tap to listen. Full lists: Consonants / Vowels tabs.')}</p>
    </>
  );
}

export default function HangulPage() {
  const [tab, setTab] = useState<Tab>('learn');
  const c = useCourse();

  if (c.openId) {
    return (
      <div className="page hangul-page">
        <OpenLesson c={c} />
      </div>
    );
  }

  const tabs: { id: Tab; label: string }[] = [
    { id: 'learn', label: t('শেখো', 'Learn') },
    { id: 'cons', label: t('ব্যঞ্জনবর্ণ', 'Consonants') },
    { id: 'vowel', label: t('স্বরবর্ণ', 'Vowels') },
    { id: 'build', label: t('বিল্ডার', 'Builder') },
  ];

  return (
    <div className="page hangul-page">
      <div className="hg-top">
        <CourseHero c={c} />
        <div className="hg-right">
          <div className="tabs hangul-tabs" role="tablist" aria-label={t('হাঙ্গুল অংশ', 'Hangul sections')}>
            {tabs.map(x => (
              <button key={x.id} role="tab" aria-selected={tab === x.id} className={tab === x.id ? 'active' : ''} onClick={() => setTab(x.id)}>
                {x.label}
              </button>
            ))}
          </div>
          <div className="hg-panel">
            {tab === 'learn' && <BasicGrid />}
            {tab === 'cons' && <LetterGrid key="c" letters={consonants} isVowel={false} />}
            {tab === 'vowel' && <LetterGrid key="v" letters={vowels} isVowel />}
            {tab === 'build' && <Builder />}
          </div>
        </div>
      </div>
      <LessonGrid c={c} />
    </div>
  );
}
