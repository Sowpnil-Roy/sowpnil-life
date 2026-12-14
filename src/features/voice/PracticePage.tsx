import { useState, type FormEvent, type ReactNode } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import MicButton from '../../components/MicButton';
import PageHeader from '../../components/PageHeader';
import ScoreResult from '../../components/ScoreResult';
import SpeakButton from '../../components/SpeakButton';
import { allPhrases, categories, findPhrase } from '../../data/phrases';
import type { VoiceRecord } from '../../data/types';
import { localDate } from '../../lib/date';
import { uid } from '../../lib/editable';
import { romanize } from '../../lib/hangul';
import { t, tx } from '../../lib/i18n';
import { bestMatch } from '../../lib/score';
import { useStored } from '../../lib/useStored';
import { isVoiceSupported } from '../../lib/voice';

/** User er nijer banano practice bakko */
export interface MySentence {
  id: string;
  ko: string;
  bn: string;
}

interface Target {
  id: string;
  ko: string;
  rom: string;
  bn: string;
}

type View = 'cat' | 'today' | 'weak' | 'mine';
const DAILY_COUNT = 5;
const HANGUL = /[가-힣]/;

/** Aj er 5 ta: date dhore fixed (shara din eki thake) */
function todaysSet(date: string) {
  let seed = Math.floor(new Date(`${date}T00:00:00`).getTime() / 86_400_000);
  const picked: typeof allPhrases = [];
  const pool = [...allPhrases];
  while (picked.length < DAILY_COUNT && pool.length) {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    picked.push(pool.splice(seed % pool.length, 1)[0]);
  }
  return picked;
}

const scoreClass = (best: number) => `mini-score s-${best >= 90 ? 'great' : best >= 70 ? 'good' : 'retry'}`;

export default function PracticePage() {
  const [params, setParams] = useSearchParams();
  const id = params.get('id');
  const mineId = params.get('mine');
  const from = (params.get('from') as View | null) ?? 'cat';
  const found = id ? findPhrase(id) : undefined;
  const [voice, setVoice] = useStored<Record<string, VoiceRecord>>('kl.voice', {});
  const [mine, setMine] = useStored<MySentence[]>('kl.practice.mine', []);
  const [day, setDay] = useStored<{ date: string; ids: string[] }>('kl.practice.day', { date: '', ids: [] });
  const [result, setResult] = useState<{ score: number; text: string } | null>(null);
  const [error, setError] = useState('');
  const [view, setView] = useState<View>(from);
  const [pickCat, setPickCat] = useState(categories[0].id);
  const [newKo, setNewKo] = useState('');
  const [newBn, setNewBn] = useState('');
  const [formError, setFormError] = useState('');

  const today = localDate();
  const todayIds = day.date === today ? day.ids : [];
  const daily = todaysSet(today);

  const go = (q: Record<string, string>) => {
    setResult(null);
    setError('');
    setParams(q);
  };

  const myTarget = mineId ? mine.find(m => m.id === mineId) : undefined;

  // ---------- Practice screen ----------
  if (found || myTarget) {
    let target: Target;
    let list: Target[];
    let backLink: { to: string; label: string } | null = null;
    let where: string;
    let paramKey: 'id' | 'mine';
    if (myTarget) {
      target = { ...myTarget, rom: romanize(myTarget.ko) };
      list = mine.map(m => ({ ...m, rom: romanize(m.ko) }));
      where = t('✏️ নিজের বাক্য', '✏️ My sentences');
      paramKey = 'mine';
    } else {
      const { phrase, category } = found!;
      target = phrase;
      paramKey = 'id';
      if (from === 'today') {
        list = daily.map(d => d.phrase);
        where = t('⭐ আজকের ৫টা', "⭐ Today's 5");
      } else if (from === 'weak') {
        list = allPhrases.map(x => x.phrase).filter(p => voice[p.id] && voice[p.id].best < 70);
        if (!list.some(p => p.id === phrase.id)) list = [phrase, ...list];
        where = t('🔁 দুর্বলগুলো', '🔁 Weak ones');
      } else {
        list = category.phrases;
        where = `${category.icon} ${tx(category.title)}`;
        backLink = {
          to: `/phrases/${category.id}`,
          label: t(`${where}-এর সব বাক্য দেখো`, `See all ${where} phrases`),
        };
      }
    }
    const pos = Math.max(0, list.findIndex(p => p.id === target.id));
    const prev = list[pos - 1];
    const next = list[pos + 1];
    const rec = voice[target.id];
    const nav = (x: Target) => go(from === 'cat' && paramKey === 'id' ? { [paramKey]: x.id } : { [paramKey]: x.id, from });

    const onHeard = (alts: string[]) => {
      setError('');
      const r = bestMatch(target.ko, alts);
      setResult(r);
      setVoice(v => {
        const old = v[target.id] ?? { best: 0, tries: 0 };
        return { ...v, [target.id]: { best: Math.max(old.best, r.score), tries: old.tries + 1 } };
      });
      setDay(d => {
        const ids = d.date === today ? d.ids : [];
        return { date: today, ids: ids.includes(target.id) ? ids : [...ids, target.id] };
      });
    };

    return (
      <>
        <PageHeader title={t('🎤 বলার অনুশীলন', '🎤 Speaking practice')} back />
        <div className="page stack">
          <div className="row">
            <button className="btn btn-sm btn-ghost practice-back" onClick={() => go({})}>
              {t('📋 অন্য বাক্য', '📋 Other phrases')}
            </button>
            <span className="spacer" />
            <span className="muted small">
              {where} · {pos + 1}/{list.length}
            </span>
          </div>

          <div className="card practice-card">
            <div className="ko big-ko">{target.ko}</div>
            <div className="rom">{target.rom}</div>
            {target.bn && <div className="bn">{tx(target.bn)}</div>}
            <div className="practice-steps">
              <div className="step">
                <span className="step-label">{t('1. শোনো', '1. Listen')}</span>
                <div className="row center">
                  <SpeakButton text={target.ko} />
                  <SpeakButton text={target.ko} slow />
                </div>
              </div>
              <div className="step">
                <span className="step-label">{t('2. বলো', '2. Speak')}</span>
                <MicButton lang="ko-KR" big onResult={onHeard} onError={setError} />
              </div>
            </div>
            {error && <div className="notice error small">{error}</div>}
            {result && <ScoreResult score={result.score} target={target.ko} heard={result.text} />}
            {rec && (
              <div className="muted small">
                {t(`🏆 সেরা: ${rec.best}% · ${rec.tries} বার চেষ্টা`, `🏆 Best: ${rec.best}% · ${rec.tries} ${rec.tries === 1 ? 'try' : 'tries'}`)}
              </div>
            )}
          </div>

          <div className="row two">
            <button className="btn btn-ghost" disabled={!prev} onClick={() => prev && nav(prev)}>
              {t('← আগেরটা', '← Previous')}
            </button>
            <button className="btn btn-primary" disabled={!next} onClick={() => next && nav(next)}>
              {t('পরেরটা →', 'Next →')}
            </button>
          </div>
          {backLink && (
            <Link to={backLink.to} className="muted small center link-tap">
              {backLink.label}
            </Link>
          )}
          <p className="muted small">
            {t(
              '💡 মাইকের কাছে স্পষ্ট করে বলো। লাল সিলেবলগুলো আবার শোনো, তারপর আবার বলো। এই স্কোর ব্রাউজারের ভয়েস রিকগনিশনের ওপর নির্ভর করে, তাই 100% নিখুঁত না।',
              "💡 Speak clearly near the mic. Listen to the red syllables again, then try again. The score depends on the browser's speech recognition, so it isn't 100% exact.",
            )}
          </p>
        </div>
      </>
    );
  }

  // ---------- Bachai screen ----------
  const cat = categories.find(c => c.id === pickCat) ?? categories[0];
  const weak = allPhrases.filter(x => voice[x.phrase.id] && voice[x.phrase.id].best < 70);
  const dailyDone = daily.filter(d => todayIds.includes(d.phrase.id)).length;
  const firstDaily = daily.find(d => !todayIds.includes(d.phrase.id)) ?? daily[0];

  const addMine = (e: FormEvent) => {
    e.preventDefault();
    const ko = newKo.trim();
    if (!ko) return;
    if (!HANGUL.test(ko)) {
      setFormError(t('⚠️ কোরিয়ান (한글) অক্ষরে লেখো। যেমন: 저는 진주에 살아요', '⚠️ Write it in Korean (한글) letters, e.g. 저는 진주에 살아요'));
      return;
    }
    setMine(prev => [{ id: uid('my'), ko, bn: newBn.trim() }, ...prev]);
    setNewKo('');
    setNewBn('');
    setFormError('');
  };

  // Design: ko + mane | "– %" | শোনো | বলো (holud)
  const row = (p: { id: string; ko: string; bn: string }, q: Record<string, string>, extra?: ReactNode) => {
    const best = voice[p.id]?.best;
    return (
      <div key={p.id} className="pr-row list-row">
        <button className="pr-main" onClick={() => go(q)}>
          <span className="pr-ko ko-inline">{p.ko}</span>
          {p.bn && <span className="pr-bn">{tx(p.bn)}</span>}
        </button>
        {todayIds.includes(p.id) && <span className="badge ok">{t('✓ আজ', '✓ Today')}</span>}
        <span className={`pr-score ${best !== undefined ? scoreClass(best) : 'none'}`}>{best !== undefined ? `${best}%` : '— %'}</span>
        <SpeakButton text={p.ko} className="plain" />
        <button className="btn btn-primary btn-sm pr-say" onClick={() => go(q)}>
          {t('বলো', 'Speak')}
        </button>
        {extra}
      </div>
    );
  };

  return (
    <>
      <PageHeader title={t('বলার অনুশীলন', 'Speaking practice')} back />
      <div className="page">
        {!isVoiceSupported() && (
          <div className="notice error">
            {t('এই ব্রাউজারে ভয়েস রিকগনিশন নেই। অ্যান্ড্রয়েডে Chrome দিয়ে খোলো।', 'This browser has no voice recognition. Open it in Chrome on Android.')}
          </div>
        )}
        <div className="split pr-split">
          <div className="side">
            <div className="card bg-accent daily-card" style={{ transform: 'rotate(-1deg)' }}>
              <div className="row-between">
                <b className="card-title">{t('আজকের ৫টা', "Today's 5")}</b>
                <span className="pr-daily-count">
                  {dailyDone}/{DAILY_COUNT}
                </span>
              </div>
              <div className="pr-daily-desc">{t('প্রতিদিন ৫টা নতুন দরকারি বাক্য। শোনো → বলো → স্কোর।', '5 new useful phrases every day. Listen → Speak → Score.')}</div>
              <button className="btn btn-navy big" onClick={() => go({ id: firstDaily.phrase.id, from: 'today' })}>
                {dailyDone === DAILY_COUNT
                  ? t('🎉 সব শেষ! আবার অনুশীলন করো', '🎉 All done! Practice again')
                  : dailyDone
                    ? t('চালিয়ে যাও →', 'Continue →')
                    : t('শুরু করো →', 'Start →')}
              </button>
            </div>

            <div className="card stack-sm">
              <div className="section-title">{t('ফিল্টার', 'Filter')}</div>
              <div className="tabs practice-tabs" role="tablist">
                <button className={view === 'cat' ? 'active' : ''} onClick={() => setView('cat')} role="tab" aria-selected={view === 'cat'}>
                  {t('সব', 'All')}
                </button>
                <button className={view === 'today' ? 'active' : ''} onClick={() => setView('today')} role="tab" aria-selected={view === 'today'}>
                  {t('আজকের', 'Today')}
                </button>
                <button className={view === 'weak' ? 'active' : ''} onClick={() => setView('weak')} role="tab" aria-selected={view === 'weak'}>
                  {t('দুর্বল', 'Weak')}
                </button>
                <button className={view === 'mine' ? 'active' : ''} onClick={() => setView('mine')} role="tab" aria-selected={view === 'mine'}>
                  {t('আমার', 'Mine')}
                </button>
              </div>
            </div>

            {view === 'cat' && (
              <div className="card stack-sm">
                <div className="section-title">{t('বিষয়', 'Topic')}</div>
                <div className="chips wrap">
                  {categories.map(c => (
                    <button key={c.id} className={`chip small ${pickCat === c.id ? 'active' : ''}`} onClick={() => setPickCat(c.id)}>
                      {tx(c.title)}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="main">
        {view === 'cat' && <div className="list">{cat.phrases.map(p => row(p, { id: p.id }))}</div>}

        {view === 'today' && <div className="list">{daily.map(d => row(d.phrase, { id: d.phrase.id, from: 'today' }))}</div>}

        {view === 'weak' &&
          (weak.length ? (
            <>
              <p className="muted small">{t('যেগুলোতে সেরা স্কোর 70%-এর কম, সেগুলো এখানে। আবার চেষ্টা করো!', 'Phrases with a best score under 70% are here. Try them again!')}</p>
              <div className="list">{weak.map(x => row(x.phrase, { id: x.phrase.id, from: 'weak' }))}</div>
            </>
          ) : (
            <div className="empty">
              {t(
                '🎉 কোনো দুর্বল বাক্য নেই। আগে কিছু বাক্য অনুশীলন করো, 70%-এর কম হলে এখানে আসবে।',
                '🎉 No weak phrases. Practice some phrases first; any under 70% will show up here.',
              )}
            </div>
          ))}

        {view === 'mine' && (
          <>
            <form className="card stack-sm" onSubmit={addMine}>
              <div className="section-title">{t('✏️ নিজের বাক্য যোগ করো', '✏️ Add your own sentence')}</div>
              <div className="muted small">
                {t(
                  'যে কথা প্রায়ই বলতে হয় (যেমন নিজের ঠিকানা, পরিচয়), সেটা লিখে অনুশীলন করো।',
                  'Write what you often need to say (like your address or an introduction) and practice it.',
                )}
              </div>
              <label className="field">
                <span className="field-label">{t('কোরিয়ান বাক্য *', 'Korean sentence *')}</span>
                <input
                  value={newKo}
                  onChange={e => {
                    setNewKo(e.target.value);
                    setFormError('');
                  }}
                  placeholder="저는 진주에 살아요"
                  lang="ko"
                />
              </label>
              <label className="field">
                <span className="field-label">{t('বাংলা মানে (ঐচ্ছিক)', 'Meaning (optional)')}</span>
                <input value={newBn} onChange={e => setNewBn(e.target.value)} placeholder={t('আমি জিনজুতে থাকি', 'I live in Jinju')} />
              </label>
              {formError && <div className="notice error small">{formError}</div>}
              <button type="submit" className="btn btn-primary" disabled={!newKo.trim()}>
                {t('＋ যোগ করো', '＋ Add')}
              </button>
            </form>
            {mine.length ? (
              <div className="list">
                {mine.map(m =>
                  row(
                    m,
                    { mine: m.id },
                    <button
                      className="icon-btn sm danger"
                      aria-label={t('মুছে ফেলো', 'Delete')}
                      onClick={() => {
                        if (window.confirm(t(`"${m.ko}" মুছে ফেলবে?`, `Delete "${m.ko}"?`))) setMine(prev => prev.filter(x => x.id !== m.id));
                      }}
                    >
                      {t('মুছো', 'Delete')}
                    </button>,
                  ),
                )}
              </div>
            ) : (
              <div className="empty">{t('এখনো কোনো বাক্য নেই।', 'No sentences yet.')}</div>
            )}
          </>
        )}
          </div>
        </div>
      </div>
    </>
  );
}
