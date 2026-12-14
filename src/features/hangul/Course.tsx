import { useEffect, useMemo, useState } from 'react';
import SpeakButton from '../../components/SpeakButton';
import { consonants, vowels } from '../../data/hangul';
import { course, jamoInfo, type CourseStep, type Lesson } from '../../data/hangulCourse';
import { compose, jamoParts, MEDIAL } from '../../lib/hangul';
import { isEn, t, tx } from '../../lib/i18n';
import { speak } from '../../lib/speech';
import { useStored } from '../../lib/useStored';

/** kl.hangul.course: { l3: { best: 80 } } — lesson shesh + best quiz score */
export type CourseProgress = Record<string, { best: number }>;
export const COURSE_KEY = 'kl.hangul.course';

const isVowel = (ch: string) => MEDIAL.includes(ch);
/** Ekta oikkhor shonar moto syllable: ㄱ → 가, ㅓ → 어 */
const soundOf = (ch: string) => (isVowel(ch) ? compose('ㅇ', ch) : compose(ch, 'ㅏ'));
const letterData = (ch: string) => [...consonants, ...vowels].find(l => l.ch === ch);

const shuffle = <T,>(arr: T[]) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const allWords = course.flatMap(l => l.steps).filter((s): s is Extract<CourseStep, { kind: 'word' }> => s.kind === 'word');
const allSentences = course.flatMap(l => l.steps).filter((s): s is Extract<CourseStep, { kind: 'sentence' }> => s.kind === 'sentence');

interface QuizQ {
  prompt: string;
  big?: string;
  emoji?: string;
  options: string[];
  answer: string;
  speakText?: string;
}

/** Lesson er jinish theke 5 ta proshno banai */
function makeQuiz(lesson: Lesson): QuizQ[] {
  const qs: QuizQ[] = [];
  const pickOthers = (pool: string[], answer: string, n = 3) => shuffle([...new Set(pool.filter(x => x !== answer))]).slice(0, n);

  for (const s of lesson.steps) {
    if (s.kind === 'letter') {
      const roms = Object.keys(jamoInfo).map(ch => letterRom(ch));
      qs.push({
        prompt: t('এই অক্ষরের আওয়াজ কী?', 'What sound does this letter make?'),
        big: s.ch,
        answer: letterRom(s.ch),
        options: shuffle([letterRom(s.ch), ...pickOthers(roms, letterRom(s.ch))]),
        speakText: soundOf(s.ch),
      });
    } else if (s.kind === 'word') {
      if (Math.random() < 0.5) {
        qs.push({
          prompt: t(`"${s.en}" (${s.bn}) কোরিয়ানে কোনটা?`, `Which one is "${tx(s.en)}" in Korean?`),
          emoji: s.emoji,
          answer: s.ko,
          options: shuffle([s.ko, ...pickOthers(allWords.map(w => w.ko), s.ko)]),
        });
      } else {
        qs.push({
          prompt: t('এই শব্দের মানে কী?', 'What does this word mean?'),
          big: s.ko,
          answer: meaning(s),
          options: shuffle([meaning(s), ...pickOthers(allWords.map(meaning), meaning(s))]),
          speakText: s.ko,
        });
      }
    } else if (s.kind === 'sentence') {
      qs.push({
        prompt: t(`"${s.bn}" কোরিয়ানে কোনটা?`, `Which one is "${s.en}" in Korean?`),
        emoji: s.emoji,
        answer: s.ko,
        options: shuffle([s.ko, ...pickOthers(allSentences.map(x => x.ko), s.ko)]),
      });
    } else if (s.parts && s.result) {
      const others = allWords.map(w => [...w.ko][0]);
      qs.push({
        prompt: `${s.parts.join(' + ')} = ?`,
        answer: s.result,
        options: shuffle([s.result, ...pickOthers(others, s.result)]),
      });
    }
  }
  return shuffle(qs).slice(0, 5);
}

/** Shobder mane: Bangla mode e bn, English mode e en (quiz option er jonno) */
const meaning = (w: { en: string; bn: string }) => (isEn() ? tx(w.en) : w.bn);

function letterRom(ch: string) {
  const rom = letterData(ch)?.rom;
  return rom ? tx(rom).replace(' / ', '/') : ch;
}

/* ================= Lesson list ================= */

/** Course er progress + kon lesson khola: HangulPage eta diye hero, lesson grid ar player dekhay */
export function useCourse() {
  const [progress, setProgress] = useStored<CourseProgress>(COURSE_KEY, {});
  const [openId, setOpenId] = useState<string | null>(null);
  const nextIdx = course.findIndex(l => !progress[l.id]);
  const doneCount = course.filter(l => progress[l.id]).length;
  return { progress, setProgress, openId, setOpenId, nextIdx, doneCount, total: course.length, lessons: course };
}
export type CourseState = ReturnType<typeof useCourse>;

/** Khola lesson (player) */
export function OpenLesson({ c }: { c: CourseState }) {
  const idx = course.findIndex(l => l.id === c.openId);
  if (idx < 0) return null;
  const lesson = course[idx];
  return (
    <LessonPlayer
      key={lesson.id}
      lesson={lesson}
      index={idx}
      onExit={() => c.setOpenId(null)}
      onFinish={score => c.setProgress(p => ({ ...p, [lesson.id]: { best: Math.max(p[lesson.id]?.best ?? 0, score) } }))}
      onNext={idx + 1 < course.length ? () => c.setOpenId(course[idx + 1].id) : undefined}
    />
  );
}

/** Navy hero: "০/১১ পাঠ" · শূন্য থেকে হাঙ্গুল · progress · শুরু করো (design) */
export function CourseHero({ c }: { c: CourseState }) {
  const pct = Math.round((c.doneCount / c.total) * 100);
  return (
    <section className="hg-hero course-intro">
      <span className="hg-sticker" aria-hidden="true">
        가
      </span>
      <span className="ph-badge">{t(`${c.doneCount}/${c.total} পাঠ`, `${c.doneCount}/${c.total} lessons`)}</span>
      <h1>{t('শূন্য থেকে হাঙ্গুল', 'Hangul from scratch')}</h1>
      <p className="ph-desc">
        {t(
          'অক্ষর → ছবির সাথে শব্দ → বাক্য। ধাপে ধাপে, ধীরে ধীরে। প্রতিটা পাঠ ৩–৫ মিনিট।',
          'Letters → words with pictures → sentences. Step by step, slowly. Each lesson takes 3–5 minutes.',
        )}
      </p>
      <div className="hg-progress" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <div style={{ width: `${Math.max(pct, 2)}%` }} />
      </div>
      {c.nextIdx >= 0 ? (
        <button className="hh-cta yellow hg-cta" onClick={() => c.setOpenId(course[c.nextIdx].id)}>
          {c.doneCount ? t('চালিয়ে যাও', 'Continue') : t('শুরু করো', 'Start')}: {tx(course[c.nextIdx].title)} →
        </button>
      ) : (
        <span className="hg-done">{t('🎉 সব পাঠ শেষ!', '🎉 All lessons done!')}</span>
      )}
    </section>
  );
}

/** "১১টা পাঠ" grid */
export function LessonGrid({ c }: { c: CourseState }) {
  return (
    <section className="hg-lessons">
      <h2 className="more-head">{t(`${c.total}টা পাঠ`, `${c.total} lessons`)}</h2>
      <ol className="lesson-path">
        {course.map((l, i) => {
          const p = c.progress[l.id];
          const state = p ? 'done' : i === c.nextIdx ? 'next' : 'todo';
          return (
            <li key={l.id}>
              <button className={`lesson-item ${state}`} onClick={() => c.setOpenId(l.id)}>
                <span className={`lesson-num n${i % 6}`}>{p ? '✓' : i + 1}</span>
                <span className="grow lesson-text">
                  <b>{tx(l.title)}</b>
                  <span className="lesson-sub">{tx(l.sub)}</span>
                </span>
                {p ? <span className="badge ok">{p.best}%</span> : state === 'next' && <span className="badge accent">{t('এখন', 'Now')}</span>}
              </button>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/* ================= Lesson player ================= */

function LessonPlayer({
  lesson,
  index,
  onExit,
  onFinish,
  onNext,
}: {
  lesson: Lesson;
  index: number;
  onExit: () => void;
  onFinish: (score: number) => void;
  onNext?: () => void;
}) {
  const [step, setStep] = useState(0);
  const quiz = useMemo(() => makeQuiz(lesson), [lesson]);
  const [qi, setQi] = useState(-1); // -1 = ekhono quiz shuru hoy ni
  const [picked, setPicked] = useState<string | null>(null);
  const [correct, setCorrect] = useState(0);
  const total = lesson.steps.length + quiz.length;
  const inQuiz = qi >= 0;
  const finished = qi >= quiz.length;
  const pos = inQuiz ? lesson.steps.length + Math.min(qi, quiz.length) : step;
  const score = quiz.length ? Math.round((correct / quiz.length) * 100) : 100;

  // Notun step / quiz shuru hole upore niye jao (phone e "পরে →" niche thake)
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [step, inQuiz, finished]);

  const startQuiz = () => {
    if (!quiz.length) {
      onFinish(100);
      setQi(0);
      return;
    }
    setQi(0);
    setPicked(null);
  };

  const nextQ = () => {
    const n = qi + 1;
    setQi(n);
    setPicked(null);
    if (n >= quiz.length) onFinish(Math.round((correct / quiz.length) * 100));
  };

  return (
    <div className="stack lesson">
      <div className="row lesson-top">
        <button className="btn btn-sm btn-ghost lesson-exit" onClick={onExit}>
          {t('✕ লেসন তালিকা', '✕ Lesson list')}
        </button>
        <span className="spacer" />
        <span className="muted small">
          {t('লেসন', 'Lesson')} {index + 1}: {lesson.emoji} {tx(lesson.title)}
        </span>
      </div>
      <div className="progress lesson-progress" role="progressbar" aria-valuenow={pos} aria-valuemax={total} aria-label={t('লেসনের অগ্রগতি', 'Lesson progress')}>
        <div style={{ width: `${Math.round((pos / total) * 100)}%` }} />
      </div>

      {!inQuiz && (
        <>
          <StepView step={lesson.steps[step]} />
          <div className="row two lesson-nav">
            <button className="btn btn-ghost" disabled={step === 0} onClick={() => setStep(s => s - 1)}>
              {t('← আগে', '← Back')}
            </button>
            {step < lesson.steps.length - 1 ? (
              <button className="btn btn-primary" onClick={() => setStep(s => s + 1)}>
                {t('পরে →', 'Next →')}
              </button>
            ) : (
              <button className="btn btn-success" onClick={startQuiz}>
                {t('🎯 কুইজ শুরু', '🎯 Start quiz')}
              </button>
            )}
          </div>
          <div className="muted small center">
            {step + 1}/{lesson.steps.length}
          </div>
        </>
      )}

      {inQuiz && !finished && (
        <QuizView
          key={qi}
          q={quiz[qi]}
          n={qi + 1}
          of={quiz.length}
          picked={picked}
          onPick={o => {
            if (picked) return;
            setPicked(o);
            if (o === quiz[qi].answer) setCorrect(c => c + 1);
          }}
          onNext={nextQ}
        />
      )}

      {finished && (
        <div className="card lesson-done stack-sm">
          <div className="lesson-done-emoji">{score >= 80 ? '🏆' : score >= 50 ? '🎉' : '💪'}</div>
          <b>{t(`লেসন ${index + 1} শেষ!`, `Lesson ${index + 1} done!`)}</b>
          <div>{t(`কুইজ: ${correct}/${quiz.length} ঠিক (${score}%)`, `Quiz: ${correct}/${quiz.length} correct (${score}%)`)}</div>
          <div className="muted small">
            {score >= 80
              ? t('দারুণ! পরের লেসনে যাও।', 'Great! Go to the next lesson.')
              : t('ভালো! চাইলে আরেকবার দেখে নাও, তারপর এগোও।', 'Good! Review it once more if you like, then move on.')}
          </div>
          {onNext && (
            <button className="btn btn-primary" onClick={onNext}>
              {t('পরের লেসন →', 'Next lesson →')}
            </button>
          )}
          <button className="btn btn-ghost" onClick={onExit}>
            {t('📚 লেসন তালিকা', '📚 Lesson list')}
          </button>
        </div>
      )}
    </div>
  );
}

function QuizView({
  q,
  n,
  of,
  picked,
  onPick,
  onNext,
}: {
  q: QuizQ;
  n: number;
  of: number;
  picked: string | null;
  onPick: (o: string) => void;
  onNext: () => void;
}) {
  return (
    <div className="card stack quiz-card">
      <div className="row">
        <span className="muted small grow">
          {t('🎯 কুইজ', '🎯 Quiz')} {n}/{of}
        </span>
        {q.speakText && <SpeakButton text={q.speakText} />}
      </div>
      <div className="quiz-q">
        {q.emoji && <span className="course-emoji">{q.emoji}</span>}
        {q.big && (
          <span className="ko-inline quiz-ko" lang="ko">
            {q.big}
          </span>
        )}
        <span className="quiz-prompt">{q.prompt}</span>
      </div>
      <div className="quiz-options two-col">
        {q.options.map(o => {
          const state = !picked ? '' : o === q.answer ? 'right' : o === picked ? 'wrong' : 'dim';
          return (
            <button key={o} className={`quiz-opt ${state}`} onClick={() => onPick(o)} disabled={!!picked && state === 'dim'} lang={/[가-힣ㄱ-ㅣ]/.test(o) ? 'ko' : undefined}>
              {o}
            </button>
          );
        })}
      </div>
      {picked && (
        <>
          <div className={`notice ${picked === q.answer ? 'ok' : 'error'}`}>
            {picked === q.answer ? t('🎉 ঠিক!', '🎉 Correct!') : t(`❌ হয়নি। ঠিক উত্তর: ${q.answer}`, `❌ Not quite. Correct answer: ${q.answer}`)}
          </div>
          <button className="btn btn-primary" onClick={onNext}>
            {n < of ? t('পরের প্রশ্ন →', 'Next question →') : t('ফলাফল দেখো →', 'See results →')}
          </button>
        </>
      )}
    </div>
  );
}

/* ================= Step views ================= */

function JamoChip({ ch, rom, pos }: { ch: string; rom: string; pos?: 'i' | 'm' | 'f' }) {
  const silent = pos === 'i' && ch === 'ㅇ';
  return (
    <button className={`jamo-chip-lg ${pos === 'f' ? 'final' : ''}`} onClick={() => speak(soundOf(ch))} aria-label={t(`${ch} শোনো`, `Listen to ${ch}`)}>
      <span className="jamo-ch" lang="ko">
        {ch}
      </span>
      <span className="jamo-r">{silent ? t('চুপ', 'silent') : rom || '—'}</span>
    </button>
  );
}

function StepView({ step }: { step: CourseStep }) {
  if (step.kind === 'intro') {
    return (
      <div className="card course-step stack-sm">
        <div className="section-title">💡 {tx(step.title)}</div>
        <p className="course-text">{tx(step.text)}</p>
        {step.parts && step.result && (
          <div className="equation">
            {step.parts.map((p, i) => (
              <span key={i} className="eq-part">
                {i > 0 && <span className="eq-op">+</span>}
                <JamoChip ch={p} rom={jamoParts(step.result!).find(x => x.ch === p)?.rom ?? ''} pos={i === 0 ? 'i' : i === 1 ? 'm' : 'f'} />
              </span>
            ))}
            <span className="eq-op">=</span>
            <span className="eq-result">
              <span className="ko-inline" lang="ko">
                {step.result}
              </span>
              <span className="rom">{step.rom}</span>
            </span>
            <SpeakButton text={step.result} />
          </div>
        )}
      </div>
    );
  }

  if (step.kind === 'letter') {
    const info = jamoInfo[step.ch];
    const sample = soundOf(step.ch);
    const ex = letterData(step.ch);
    return (
      <div className="card course-step stack-sm">
        <div className="muted small">{t('নতুন অক্ষর', 'New letter')}</div>
        <div className="letter-hero">
          <span className="letter-xl" lang="ko">
            {step.ch}
          </span>
          <span className="stack-sm">
            <span className="letter-rom">{step.rom}</span>
            <span className="small">🇬🇧 {tx(info?.en)}</span>
            {/* Bangla ucharon hint: English mode e dorkar nai */}
            {!isEn() && <span className="small">🇧🇩 {info?.bn}</span>}
          </span>
        </div>
        {info?.tip && (
          <div className="notice small">
            {t('🧠 মনে রাখো:', '🧠 Remember:')} {tx(info.tip)}
          </div>
        )}
        <div className="row sample-row">
          <span className="grow">
            {t('শোনো:', 'Listen:')}{' '}
            <b className="ko-inline" lang="ko">
              {isVowel(step.ch) ? `ㅇ + ${step.ch} = ${sample}` : `${step.ch} + ㅏ = ${sample}`}
            </b>
          </span>
          <SpeakButton text={sample} />
        </div>
        {ex && (
          <div className="row sample-row">
            <span className="grow small">
              {t('উদাহরণ:', 'Example:')}{' '}
              <b className="ko-inline" lang="ko">
                {ex.example}
              </b>{' '}
              ({ex.exampleRom}) = {tx(ex.exampleBn)}
            </span>
            <SpeakButton text={ex.example} />
          </div>
        )}
      </div>
    );
  }

  if (step.kind === 'word') {
    const syllables = [...step.ko];
    return (
      <div className="card course-step stack-sm">
        <div className="word-hero">
          <span className="course-emoji" aria-hidden="true">
            {step.emoji}
          </span>
          <span className="muted small">{t('নতুন শব্দ', 'New word')}</span>
        </div>
        <div className="muted small">{t('১) প্রতিটা অক্ষর আলাদা করে পড়ো (ট্যাপ করলে শুনবে):', '1) Read each letter one by one (tap to listen):')}</div>
        <div className="syl-breakdown">
          {syllables.map((syl, si) => (
            <div key={si} className="syl-box">
              <div className="syl-parts">
                {jamoParts(syl).map((p, pi) => (
                  <span key={pi} className="eq-part">
                    {pi > 0 && <span className="eq-op small">+</span>}
                    <JamoChip ch={p.ch} rom={p.rom} pos={p.pos} />
                  </span>
                ))}
              </div>
              <div className="syl-eq">
                ↓{' '}
                <span className="ko-inline" lang="ko">
                  {syl}
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="muted small">{t('২) এবার পুরো শব্দ:', '2) Now the whole word:')}</div>
        <div className="word-result">
          <span className="ko-inline word-ko" lang="ko">
            {step.ko}
          </span>
          <span className="rom">{step.rom}</span>
          <div className="row center">
            <SpeakButton text={step.ko} />
            <SpeakButton text={step.ko} slow />
          </div>
        </div>
        <div className="muted small">{t('৩) মানে:', '3) Meaning:')}</div>
        <div className="meaning-row">
          <span>
            🇬🇧 <b>{tx(step.en)}</b>
          </span>
          <span className="eq-op">→</span>
          <span>
            🇰🇷{' '}
            <b className="ko-inline" lang="ko">
              {step.ko}
            </b>
          </span>
          {/* English mode e Bangla mane lukano (upore English e ache) */}
          {!isEn() && (
            <>
              <span className="eq-op">=</span>
              <span>
                🇧🇩 <b>{step.bn}</b>
              </span>
            </>
          )}
        </div>
      </div>
    );
  }

  // sentence
  return (
    <div className="card course-step stack-sm">
      <div className="word-hero">
        <span className="course-emoji" aria-hidden="true">
          {step.emoji}
        </span>
        <span className="muted small">{t('নতুন বাক্য', 'New sentence')}</span>
      </div>
      <div className="muted small">{t('১) শব্দগুলো আলাদা করে:', '1) Word by word:')}</div>
      <div className="pieces">
        {step.pieces.map((p, i) => (
          <span key={i} className="eq-part">
            {i > 0 && <span className="eq-op">+</span>}
            <button className="piece" onClick={() => speak(p.ko)}>
              <span className="ko-inline" lang="ko">
                {p.ko}
              </span>
              <span className="small">{p.en}</span>
              {!isEn() && <span className="small muted">{p.bn}</span>}
            </button>
          </span>
        ))}
      </div>
      <div className="muted small">{t('২) জুড়ে দিলে:', '2) Put together:')}</div>
      <div className="word-result">
        <span className="ko-inline word-ko" lang="ko">
          {step.ko}
        </span>
        <span className="rom">{step.rom}</span>
        <div className="row center">
          <SpeakButton text={step.ko} />
          <SpeakButton text={step.ko} slow />
        </div>
      </div>
      <div className="meaning-row">
        <span>
          🇬🇧 <b>{step.en}</b>
        </span>
        {!isEn() && (
          <>
            <span className="eq-op">=</span>
            <span>
              🇧🇩 <b>{step.bn}</b>
            </span>
          </>
        )}
      </div>
    </div>
  );
}
