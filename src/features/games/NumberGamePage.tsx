import { useState } from 'react';
import MicButton from '../../components/MicButton';
import PageHeader from '../../components/PageHeader';
import SpeakButton from '../../components/SpeakButton';
import {
  breakdown,
  digitsOf,
  formatNum,
  LEVELS,
  nativeNumbers,
  normalizeAnswer,
  randomIn,
  readingOf,
  sinoKorean,
  STREAK_TO_UNLOCK,
  type NumSystem,
} from '../../lib/numbers';
import { t, tx } from '../../lib/i18n';
import { speak } from '../../lib/speech';
import { useStored } from '../../lib/useStored';

type Mode = 'read' | 'listen';
type Result = { ok: boolean; heard?: string } | null;
/** Koto gulo level khola (1 = shudhu prothom ta) */
type Unlocked = Record<NumSystem, number>;

// Function: render er shomoy bhasha onujayi label
const SYSTEMS = (): { id: NumSystem; label: string }[] => [
  { id: 'sino', label: t('সাইনো: 일, 이, 삼 (দাম, ফোন)', 'Sino: 일, 이, 삼 (prices, phone)') },
  { id: 'native', label: t('নেটিভ: 하나, 둘 (গোনা, বয়স)', 'Native: 하나, 둘 (counting, age)') },
];

export default function NumberGamePage() {
  const [unlocked, setUnlocked] = useStored<Unlocked>('kl.numbers', { sino: 1, native: 1 });
  const [system, setSystem] = useState<NumSystem>('sino');
  // Shuru te: je level porjonto khola, sheta (notun user = Level 1)
  const [levelIdx, setLevelIdx] = useState(() => Math.max(0, (unlocked.sino ?? 1) - 1));
  const [mode, setMode] = useState<Mode>('read');
  const levels = LEVELS[system];
  const level = levels[Math.min(levelIdx, levels.length - 1)];
  const [n, setN] = useState(() => randomIn(level));
  const [input, setInput] = useState('');
  const [result, setResult] = useState<Result>(null);
  const [reveal, setReveal] = useState(false);
  const [hint, setHint] = useState(false);
  const [score, setScore] = useState({ ok: 0, total: 0 });
  const [streak, setStreak] = useState(0);
  const [levelUp, setLevelUp] = useState<number | null>(null);
  const [error, setError] = useState('');

  const open = unlocked[system] ?? 1;
  const answer = readingOf(n, system, level.won);

  const next = (lvIdx = levelIdx, md = mode, sys = system) => {
    const lv = LEVELS[sys][Math.min(lvIdx, LEVELS[sys].length - 1)];
    const x = randomIn(lv, n);
    setN(x);
    setInput('');
    setResult(null);
    setReveal(false);
    setHint(false);
    setError('');
    if (md === 'listen') speak(readingOf(x, sys, lv.won));
  };

  const pickLevel = (i: number, sys = system) => {
    setLevelIdx(i);
    setStreak(0);
    setLevelUp(null);
    next(i, mode, sys);
  };

  const record = (ok: boolean, heard?: string) => {
    setResult({ ok, heard });
    if (!result) {
      // Shudhu prothom chesta score e dhora hoy
      setScore(s => ({ ok: s.ok + (ok ? 1 : 0), total: s.total + 1 }));
      // Hint ba uttor dekhe dile tana-thik gona hoy na
      const s = ok && !hint && !reveal ? streak + 1 : 0;
      setStreak(s);
      if (s >= STREAK_TO_UNLOCK && levelIdx + 1 < levels.length) {
        if (open < levelIdx + 2) setUnlocked(u => ({ ...u, [system]: levelIdx + 2 }));
        setLevelUp(levelIdx + 1);
      }
    }
    if (ok) setReveal(true);
  };

  const checkTyped = () => {
    if (!input.trim()) return;
    if (mode === 'listen') record(digitsOf(input) === n);
    else record(normalizeAnswer(input) === normalizeAnswer(answer));
  };

  // Chrome er speech recognition onek shomoy "12,500원" digit e dey, tai duitai dhori
  const checkSpoken = (alts: string[]) => {
    setError('');
    const ok = alts.some(a => digitsOf(a) === n || normalizeAnswer(a) === normalizeAnswer(answer));
    record(ok, alts[0]);
  };

  const parts = breakdown(n, system);

  const modeSeg = (
    <div className="hero-seg seg num-mode" role="group" aria-label={t('মোড', 'Mode')}>
      <button
        className={mode === 'read' ? 'active' : ''}
        aria-pressed={mode === 'read'}
        onClick={() => {
          setMode('read');
          next(levelIdx, 'read');
        }}
      >
        {t('পড়ো ও বলো', 'Read & say')}
      </button>
      <button
        className={mode === 'listen' ? 'active' : ''}
        aria-pressed={mode === 'listen'}
        onClick={() => {
          setMode('listen');
          next(levelIdx, 'listen');
        }}
      >
        {t('শুনে লেখো', 'Listen & write')}
      </button>
    </div>
  );

  return (
    <>
      <PageHeader title={t('সংখ্যার খেলা', 'Number game')} back right={modeSeg} />
      <div className="page">
        <div className="tabs num-systems">
          {SYSTEMS().map(s => (
            <button
              key={s.id}
              className={system === s.id ? 'active' : ''}
              aria-pressed={system === s.id}
              onClick={() => {
                if (s.id === system) return;
                setSystem(s.id);
                const i = Math.max(0, Math.min((unlocked[s.id] ?? 1) - 1, LEVELS[s.id].length - 1));
                pickLevel(i, s.id);
              }}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="level-path" role="list" aria-label={t('লেভেল', 'Level')}>
          {levels.map((l, i) => {
            const locked = i >= open;
            const passed = i < open - 1;
            return (
              <button
                key={l.id}
                role="listitem"
                className={`level-step ${i === levelIdx ? 'active' : ''} ${locked ? 'locked' : ''} ${passed ? 'passed' : ''}`}
                disabled={locked}
                onClick={() => pickLevel(i)}
                aria-label={`${t('লেভেল', 'Level')} ${i + 1}: ${l.label}${locked ? t(' (বন্ধ)', ' (locked)') : ''}`}
              >
                <span className="level-num">
                  {t('লেভেল', 'Level')} {i + 1} · {locked ? t('বন্ধ', 'locked') : passed ? t('পার ✓', 'passed ✓') : t('খোলা', 'open')}
                </span>
                <span className="level-label">{l.label}</span>
              </button>
            );
          })}
        </div>

        {levelUp !== null && (
          <div className="notice ok level-up">
            <div>
              {t(`🎉 দারুণ! টানা ${STREAK_TO_UNLOCK}টা ঠিক। `, `🎉 Great! ${STREAK_TO_UNLOCK} in a row. `)}
              <b>{t(`লেভেল ${levelUp + 1} (${levels[levelUp].label})`, `Level ${levelUp + 1} (${levels[levelUp].label})`)}</b>
              {t(' খুলে গেছে।', ' is unlocked.')}
            </div>
            <button className="btn btn-success" onClick={() => pickLevel(levelUp)}>
              {t(`লেভেল ${levelUp + 1}-এ যাও →`, `Go to Level ${levelUp + 1} →`)}
            </button>
          </div>
        )}

        <div className="split num-split">
          <div className="main">
            <div className="card game-card">
              <div className="row-between num-head">
                <b>
                  {t(`লেভেল ${levelIdx + 1}: ${level.label}`, `Level ${levelIdx + 1}: ${level.label}`)} · {tx(level.sub)}
                </b>
                <b className="num-score">
                  {t('স্কোর', 'Score')}: {score.ok}/{score.total}
                </b>
              </div>
              {mode === 'read' ? (
                <>
                  <div className={`price num-big len-${Math.min(formatNum(n, level.won).length, 9)}`}>{formatNum(n, level.won)}</div>
                  <div className="num-prompt">{t('কোরিয়ানে কীভাবে বলে? লেখো বা বলো', 'How do you say it in Korean? Type it or say it')}</div>
                </>
              ) : (
                <>
                  <div className="price num-big">???</div>
                  <div className="row center">
                    <SpeakButton text={answer} label={t('আবার শোনো', 'Listen again')} />
                    <SpeakButton text={answer} slow />
                  </div>
                  <div className="num-prompt">{t('কোন সংখ্যা? সংখ্যায় লেখো', 'Which number? Type it in digits')}</div>
                </>
              )}

              <div className="num-answer-row">
                <input
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && checkTyped()}
                  placeholder={
                    mode === 'read'
                      ? `${t('যেমন', 'e.g.')}: ${readingOf(level.won ? 12500 : level.max <= 20 ? 3 : 25, system, level.won)}`
                      : t('যেমন: 25', 'e.g. 25')
                  }
                  inputMode={mode === 'listen' ? 'numeric' : 'text'}
                  lang={mode === 'read' ? 'ko' : undefined}
                  aria-label={t('উত্তর', 'Answer')}
                />
                <button className="btn btn-success num-check" onClick={checkTyped}>
                  {t('যাচাই', 'Check')}
                </button>
                {mode === 'read' && <MicButton lang="ko-KR" label={t('বলো', 'Speak')} className="pink" onResult={checkSpoken} onError={setError} />}
              </div>
              {error && <div className="notice error small">{error}</div>}

              {result && (
                <div className={`notice ${result.ok ? 'ok' : 'error'}`}>
                  {result.ok ? t('🎉 ঠিক!', '🎉 Correct!') : t('❌ হয়নি, আবার চেষ্টা করো', '❌ Not quite, try again')}
                  {result.heard && (
                    <div className="small">
                      {t('শুনলাম', 'I heard')}: {result.heard}
                    </div>
                  )}
                </div>
              )}

              {hint && !reveal && mode === 'read' && (
                <div className="hint-box">
                  <div className="small muted">{t('ভেঙে দেখো:', 'Break it down:')}</div>
                  <div className="hint-parts">
                    {parts.map((p, i) => (
                      <span key={p.value} className="hint-part">
                        {i > 0 && <span className="hint-plus">+</span>}
                        <span className="hint-chip">
                          <span className="small">{p.value.toLocaleString('en-US')}</span>
                          <span className="ko-inline" lang="ko">
                            {p.ko}
                          </span>
                        </span>
                      </span>
                    ))}
                  </div>
                  <div className="small muted">
                    {t(
                      `এগুলো পাশাপাশি বসাও${level.won ? t(', শেষে 원', ', with 원 at the end') : ''}। (হিন্ট নিলে টানা-ঠিক গোনা হয় না)`,
                      `Put these side by side${level.won ? ', with 원 at the end' : ''}. (Using a hint doesn't count toward the streak)`,
                    )}
                  </div>
                </div>
              )}

              {reveal && (
                <div className="answer">
                  <div className="price small-price">{formatNum(n, level.won)}</div>
                  <div className="ko">{answer}</div>
                  <SpeakButton text={answer} />
                </div>
              )}
              <div className="num-btns">
                {!reveal && mode === 'read' && !hint && (
                  <button className="btn btn-ghost btn-sm" onClick={() => setHint(true)}>
                    {t('হিন্ট', 'Hint')}
                  </button>
                )}
                {!reveal && (
                  <button className="btn btn-ghost btn-sm" onClick={() => setReveal(true)}>
                    {t('উত্তর দেখাও', 'Show answer')}
                  </button>
                )}
                <button className="btn btn-navy btn-sm num-next" onClick={() => next()}>
                  {t('পরের →', 'Next →')}
                </button>
              </div>
            </div>
          </div>

          <div className="side">
            <div className="card bg-butter streak-card tilt-r">
              {levelIdx + 1 < levels.length ? (
                <>
                  <div className="streak-text">
                    {open > levelIdx + 1
                      ? t(
                          `পরপর ${STREAK_TO_UNLOCK}টা ঠিক হলে (হিন্ট ছাড়া) পরের লেভেলে যেতে পারবে।`,
                          `Get ${STREAK_TO_UNLOCK} right in a row (no hints) to move to the next level.`,
                        )
                      : t(
                          `পরপর ${STREAK_TO_UNLOCK}টা ঠিক হলে (হিন্ট ছাড়া) পরের লেভেল খুলবে।`,
                          `Get ${STREAK_TO_UNLOCK} right in a row (no hints) to unlock the next level.`,
                        )}
                  </div>
                  <div
                    className="streak-dots"
                    aria-label={t(
                      `টানা ঠিক ${Math.min(streak, STREAK_TO_UNLOCK)}/${STREAK_TO_UNLOCK}`,
                      `Streak ${Math.min(streak, STREAK_TO_UNLOCK)}/${STREAK_TO_UNLOCK}`,
                    )}
                  >
                    {Array.from({ length: STREAK_TO_UNLOCK }, (_, i) => (
                      <span key={i} className={i < streak ? 'on' : ''} />
                    ))}
                  </div>
                </>
              ) : (
                <div className="streak-text">{t('এটাই শেষ লেভেল। যত খুশি অনুশীলন করো!', 'This is the last level. Practice as much as you like!')}</div>
              )}
            </div>

            <details className="card num-rules">
              <summary>
                <b>{t('নিয়ম: সাইনো-কোরিয়ান (দাম, ফোন নম্বর, তারিখ)', 'Rules: Sino-Korean (prices, phone numbers, dates)')}</b>
              </summary>
              <div className="stack-sm">
                <table className="num-table">
                  <tbody>
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 100, 1000, 10000].map(x => (
                      <tr key={x}>
                        <td>{x.toLocaleString('en-US')}</td>
                        <td className="ko-inline">{sinoKorean(x)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="small">
                  25 = 2 × 10 + 5 → 이 + 십 + 오 = <b>이십오</b>
                  {t('।', '.')}
                  <br />
                  {t('কোরিয়ানরা ', 'Koreans count in ')}
                  <b>10,000 (만)</b>
                  {t(
                    ' ধরে গোনে। ₩50,000 = 오만 원 (5 × 만)। ₩12,500 = 만 이천오백 원।',
                    ' units. ₩50,000 = 오만 원 (5 × 만). ₩12,500 = 만 이천오백 원.',
                  )}
                  <br />
                  {t('1000 = 천 (일천 না), 10000 = 만 (일만 না)।', '1000 = 천 (not 일천), 10000 = 만 (not 일만).')}
                </p>
              </div>
            </details>

            <details className="card num-rules">
              <summary>
                <b>{t('নিয়ম: নেটিভ কোরিয়ান (গোনা, বয়স, ঘণ্টা)', 'Rules: Native Korean (counting, age, hours)')}</b>
              </summary>
              <table className="num-table">
                <tbody>
                  {nativeNumbers.map(([x, ko, rom]) => (
                    <tr key={x}>
                      <td>{x}</td>
                      <td className="ko-inline">{ko}</td>
                      <td className="muted small">{rom}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="small">
                {t(
                  'বন্ধনীর রূপটা শব্দের আগে বসে: 한 개 (1টা), 두 명 (2 জন), 세 시 (3টা বাজে), 스무 살 (20 বছর)।',
                  'The form in brackets goes before a word: 한 개 (1 item), 두 명 (2 people), 세 시 (3 o’clock), 스무 살 (20 years old).',
                )}
              </p>
            </details>

            {open < levels.length && (
              <button
                className="ul-link unlock-all"
                onClick={() => {
                  if (window.confirm(t('সব লেভেল খুলে দেবে? (আগে থেকে পারলে)', 'Unlock all levels? (if you already know them)'))) setUnlocked(u => ({ ...u, [system]: levels.length }));
                }}
              >
                {t('আমি আগেই জানি: সব লেভেল খুলে দাও', 'I already know this: unlock all levels')}
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
