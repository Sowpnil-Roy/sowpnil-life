import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import MicButton from '../../components/MicButton';
import PageHeader from '../../components/PageHeader';
import ProgressBar from '../../components/ProgressBar';
import ScoreResult from '../../components/ScoreResult';
import SpeakButton from '../../components/SpeakButton';
import type { Deck, SrsState, VocabCard } from '../../data/types';
import { localDate } from '../../lib/date';
import { t, tx } from '../../lib/i18n';
import { bestMatch } from '../../lib/score';
import { allCards, isDue, review, shuffle } from '../../lib/srs';
import { useStored } from '../../lib/useStored';

type DeckFilter = Deck | 'all';
type Mode = 'normal' | 'voice';

// Label render er shomoy t(bn, en) diye dekhano hoy
const DECKS: { id: DeckFilter; bn: string; en: string }[] = [
  { id: 'all', bn: 'সব', en: 'All' },
  { id: 'general', bn: 'সাধারণ', en: 'General' },
  { id: 'smartfarm', bn: 'স্মার্ট ফার্ম', en: 'Smart Farm' },
  { id: 'transcript', bn: 'কথোপকথন', en: 'Conversation' },
];

const SESSION_SIZE = 20;

export default function FlashcardsPage() {
  const [params, setParams] = useSearchParams();
  const deck = (DECKS.find(d => d.id === params.get('deck'))?.id ?? 'all') as DeckFilter;
  const [mode, setMode] = useState<Mode>('normal');
  const [srs, setSrs] = useStored<SrsState>('kl.srs', {});
  const [custom, setCustom] = useStored<VocabCard[]>('kl.customCards', []);

  const [queue, setQueue] = useState<VocabCard[] | null>(null);
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [voiceRes, setVoiceRes] = useState<{ score: number; text: string } | null>(null);
  const [voiceErr, setVoiceErr] = useState('');
  const [tally, setTally] = useState({ ok: 0, bad: 0 });

  const today = localDate();
  const deckCards = allCards(custom).filter(c => deck === 'all' || c.deck === deck);
  const due = deckCards.filter(c => isDue(srs[c.id], today));
  const learned = deckCards.filter(c => (srs[c.id]?.box ?? 0) >= 4).length;
  const nStart = Math.min(due.length, SESSION_SIZE);
  const nExtra = Math.min(deckCards.length, SESSION_SIZE);

  const start = (cards: VocabCard[]) => {
    // Notun card er age purono due card
    const reviewFirst = [...shuffle(cards.filter(c => srs[c.id])), ...shuffle(cards.filter(c => !srs[c.id]))];
    setQueue(reviewFirst.slice(0, SESSION_SIZE));
    setIdx(0);
    setFlipped(false);
    setVoiceRes(null);
    setTally({ ok: 0, bad: 0 });
  };

  const card = queue?.[idx];

  const answer = (correct: boolean) => {
    if (!card || !queue) return;
    setSrs(prev => ({ ...prev, [card.id]: review(prev[card.id]?.box ?? 0, correct) }));
    setTally(p => (correct ? { ...p, ok: p.ok + 1 } : { ...p, bad: p.bad + 1 }));
    if (!correct) setQueue([...queue, card]); // ei session e abar ashbe
    setIdx(i => i + 1);
    setFlipped(false);
    setVoiceRes(null);
    setVoiceErr('');
  };

  const deleteCustom = (id: string) => {
    if (!confirm(t('এই কার্ডটা ডিলিট করবে?', 'Delete this card?'))) return;
    setCustom(prev => prev.filter(c => c.id !== id));
    setSrs(prev => {
      const { [id]: _removed, ...rest } = prev;
      void _removed;
      return rest;
    });
    // Queue theke o shoriye dao, porer card e jao (review hishebe gona hobe na)
    setQueue(q => (q ? q.filter((c, i) => i < idx || c.id !== id) : q));
    setFlipped(false);
    setVoiceRes(null);
  };

  // ---------- Start screen (design: bam e stat + mode, dan e card er stack + shuru) ----------
  if (!queue) {
    return (
      <>
        <PageHeader title={t('ফ্ল্যাশকার্ড', 'Flashcards')} badge={t(`আজ ${due.length}টা বাকি`, `${due.length} due today`)} />
        <div className="page fc-page">
          <div className="tabs deck-tabs" role="tablist" aria-label={t('ডেক', 'Deck')}>
            {DECKS.map(d => (
              <button
                key={d.id}
                role="tab"
                aria-selected={deck === d.id}
                className={`chip ${deck === d.id ? 'active' : ''}`}
                onClick={() => setParams(d.id === 'all' ? {} : { deck: d.id }, { replace: true })}
              >
                {t(d.bn, d.en)}
              </button>
            ))}
          </div>

          <div className="split even fc-split">
            <div className="fc-left">
              <div className="stat3">
                <div className="big-stat st bg-accent tilt-l2">
                  <span className="bs-num stat-num">{due.length}</span>
                  <span className="bs-label">{t('আজ বাকি', 'Due today')}</span>
                </div>
                <div className="big-stat st bg-mint tilt-r">
                  <span className="bs-num stat-num">{learned}</span>
                  <span className="bs-label">{t('শেখা হয়েছে', 'Learned')}</span>
                </div>
                <div className="big-stat st bg-white" style={{ transform: 'rotate(-0.5deg)' }}>
                  <span className="bs-num stat-num">{deckCards.length}</span>
                  <span className="bs-label">{t('মোট কার্ড', 'Total cards')}</span>
                </div>
              </div>

              <div className="card stack-sm">
                <ProgressBar value={learned} total={deckCards.length} label={t('বক্স ৪+ (মনে আছে)', 'Box 4+ (remembered)')} />
                <div className="section-title fc-mode-title">{t('মোড', 'Mode')}</div>
                <div className="tabs">
                  <button className={mode === 'normal' ? 'active' : ''} onClick={() => setMode('normal')}>
                    {t('দেখে', 'Look')}
                  </button>
                  <button className={mode === 'voice' ? 'active' : ''} onClick={() => setMode('voice')}>
                    {t('ভয়েসে', 'Voice')}
                  </button>
                </div>
              </div>

              <div className="card bg-lilac fc-tip">
                <b>{t('লাইটনার বক্স:', 'Leitner box:')}</b>{' '}
                {t(
                  '“জানতাম” চাপলে কার্ড আরও পরে আসে (১ → ৩ → ৭ → ১৪ → ৩০ দিন)। “ভুলে গেছি” চাপলে কালকেই আবার আসে।',
                  '“I knew it” brings the card back later and later (1 → 3 → 7 → 14 → 30 days). “Forgot” brings it back tomorrow.',
                )}
              </div>
            </div>

            <div className="fc-right">
              <div className="fc-stack">
                <div className="fc-stack-back b2" aria-hidden="true" />
                <div className="fc-stack-back b1" aria-hidden="true" />
                <div className="fc-stack-front">
                  <span className="fc-stack-ko" lang="ko">
                    카드
                  </span>
                  <span className="fc-stack-text">
                    {mode === 'normal'
                      ? t('কোরিয়ান দেখো, অর্থ মনে করো, তারপর কার্ড উল্টাও।', 'Look at the Korean, recall the meaning, then flip the card.')
                      : t('মানে দেখে কোরিয়ানে জোরে বলো, অ্যাপ চেক করবে।', 'Look at the meaning and say it out loud in Korean; the app will check.')}
                  </span>
                </div>
              </div>

              {deckCards.length === 0 ? (
                <div className="empty">
                  {t(
                    'এই ডেকে কোনো কার্ড নেই। লাইভ ট্রান্সলেটরের ট্রান্সক্রিপ্টে লাইন ট্যাপ করে কার্ড যোগ করো।',
                    'No cards in this deck. Tap a line in a Live Translator transcript to add a card.',
                  )}
                </div>
              ) : (
                <div className="fc-actions">
                  {due.length > 0 ? (
                    <button className="btn btn-primary big" onClick={() => start(due)}>
                      {t(`শুরু করো (${nStart}টা কার্ড) →`, `Start (${nStart} card${nStart === 1 ? '' : 's'}) →`)}
                    </button>
                  ) : (
                    <div className="notice ok">{t('🎉 আজকের রিভিউ শেষ! কাল আবার এসো।', '🎉 Done for today! Come back tomorrow.')}</div>
                  )}
                  <button className="btn btn-ghost big" onClick={() => start(deckCards)}>
                    {t(`বাড়তি অনুশীলন (${nExtra}টা র‍্যান্ডম)`, `Extra practice (${nExtra} random)`)}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </>
    );
  }

  // ---------- Session shesh ----------
  if (!card) {
    return (
      <>
        <PageHeader title={t('ফ্ল্যাশকার্ড', 'Flashcards')} />
        <div className="page center fc-done">
          <div className="hero">
            <div className="hero-num">🎉</div>
            <div>{t('সেশন শেষ!', 'Session done!')}</div>
            <div className="hero-streak">
              ✅ {tally.ok} · 🔁 {tally.bad}
            </div>
          </div>
          <button className="btn btn-primary" onClick={() => setQueue(null)}>
            {t('ফিরে যাও', 'Go back')}
          </button>
        </div>
      </>
    );
  }

  // ---------- Card ----------
  const showAnswer = mode === 'normal' ? flipped : flipped || !!voiceRes;
  return (
    <>
      <PageHeader title={t('ফ্ল্যাশকার্ড', 'Flashcards')} />
      <div className="page fc-session">
        <div className="row">
          <button className="btn btn-sm btn-ghost" onClick={() => setQueue(null)}>
            {t('✕ থামাও', '✕ Stop')}
          </button>
          <span className="spacer" />
          <span className="muted small">
            {idx + 1} / {queue.length}
          </span>
        </div>
        <ProgressBar value={idx} total={queue.length} />

        <div className={`flashcard ${showAnswer ? 'flipped' : ''}`} onClick={() => mode === 'normal' && setFlipped(true)}>
          {mode === 'normal' ? (
            <>
              <div className="fc-ko">{card.ko}</div>
              <SpeakButton text={card.ko} />
              {showAnswer ? (
                <div className="fc-back">
                  <div className="rom">{card.rom}</div>
                  <div className="bn big">{tx(card.bn)}</div>
                </div>
              ) : (
                <button className="btn btn-sm btn-ghost">{t('👀 মানে দেখো', '👀 Show meaning')}</button>
              )}
            </>
          ) : (
            <>
              <div className="muted small">{t('কোরিয়ানে বলো:', 'Say it in Korean:')}</div>
              <div className="fc-bn">{tx(card.bn)}</div>
              <MicButton
                lang="ko-KR"
                big
                label={t('বলো', 'Speak')}
                onResult={alts => {
                  setVoiceErr('');
                  setVoiceRes(bestMatch(card.ko, alts));
                }}
                onError={setVoiceErr}
              />
              {voiceErr && <div className="notice error small">{voiceErr}</div>}
              {voiceRes && <ScoreResult score={voiceRes.score} target={card.ko} heard={voiceRes.text} />}
              {showAnswer ? (
                <div className="fc-back">
                  <div className="fc-ko small-ko">{card.ko}</div>
                  <div className="rom">{card.rom}</div>
                  <SpeakButton text={card.ko} />
                </div>
              ) : (
                <button className="btn btn-sm btn-ghost" onClick={() => setFlipped(true)}>
                  {t('👀 উত্তর দেখো', '👀 Show answer')}
                </button>
              )}
            </>
          )}
        </div>

        {showAnswer && (
          <div className="row two">
            <button
              className={`btn btn-danger big ${voiceRes && voiceRes.score < 70 ? 'suggest' : ''}`}
              onClick={() => answer(false)}
            >
              {t('😵 ভুলে গেছি', '😵 Forgot')}
            </button>
            <button
              className={`btn btn-success big ${voiceRes && voiceRes.score >= 70 ? 'suggest' : ''}`}
              onClick={() => answer(true)}
            >
              {t('😎 জানতাম', '😎 I knew it')}
            </button>
          </div>
        )}
        {card.deck === 'transcript' && (
          <button className="btn btn-sm btn-ghost" onClick={() => deleteCustom(card.id)}>
            {t('🗑️ এই কার্ড ডিলিট', '🗑️ Delete this card')}
          </button>
        )}
      </div>
    </>
  );
}
