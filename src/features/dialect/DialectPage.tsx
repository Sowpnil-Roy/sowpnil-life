import { useMemo, useState } from 'react';
import PageHeader from '../../components/PageHeader';
import SpeakButton from '../../components/SpeakButton';
import { dialect, dialectCats } from '../../data/dialect';
import type { DialectCat, DialectEntry } from '../../data/types';
import { both, t, tx } from '../../lib/i18n';

type Tab = 'list' | 'quiz';

const shuffle = <T,>(arr: T[]) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const PAGE = 12;

export default function DialectPage() {
  const [tab, setTab] = useState<Tab>('list');
  const [cat, setCat] = useState<DialectCat | 'all'>('all');
  const [q, setQ] = useState('');
  const [shown, setShown] = useState(PAGE);
  const query = q.trim().toLowerCase();
  const inCat = cat === 'all' ? dialect : dialect.filter(d => d.cat === cat);
  const list = query
    ? // English mode e o khoja jay: Bangla + English eksathe
      inCat.filter(d => [d.dialect, both(d.standard), d.rom, both(d.bn), d.kw ?? '', both(d.ex)].some(f => f.toLowerCase().includes(query)))
    : inCat;
  // Design: prothome 12 ta, tarpor "আরও __টা শব্দ দেখাও"
  const visible = list.slice(0, shown);
  const rest = list.length - visible.length;
  const pickCat = (c: DialectCat | 'all') => {
    setCat(c);
    setShown(PAGE);
  };

  return (
    <>
      <PageHeader title={t('আঞ্চলিক ভাষা (사투리)', 'Dialect (사투리)')} back badge={t(`${dialect.length}টা শব্দ`, `${dialect.length} words`)} />
      <div className="page">
        <div className="dl-bar">
          <div className="dl-tabs" role="tablist">
            <button className={`btn ${tab === 'list' ? 'btn-navy' : ''}`} role="tab" aria-selected={tab === 'list'} onClick={() => setTab('list')}>
              {t(`সব শব্দ (${dialect.length})`, `All words (${dialect.length})`)}
            </button>
            <button className={`btn ${tab === 'quiz' ? 'btn-navy' : 'btn-primary'}`} role="tab" aria-selected={tab === 'quiz'} onClick={() => setTab('quiz')}>
              {t('কুইজ', 'Quiz')}
            </button>
          </div>
          <div className="chips wrap dl-cats" role="group" aria-label={t('ধরন', 'Category')}>
            <button className={`chip small ${cat === 'all' ? 'active' : ''}`} onClick={() => pickCat('all')}>
              {t('সব', 'All')}
            </button>
            {dialectCats.map(c => (
              <button key={c.id} className={`chip small ${cat === c.id ? 'active' : ''}`} onClick={() => pickCat(c.id)}>
                {tx(c.label)}
              </button>
            ))}
          </div>
        </div>

        {tab === 'list' ? (
          <>
            <div className="dl-search">
              <input
                type="search"
                value={q}
                onChange={e => {
                  setQ(e.target.value);
                  setShown(PAGE);
                }}
                placeholder={t('খুঁজো: কেন, 와, তাড়াতাড়ি…', 'Search: why, 와, quickly…')}
                aria-label={t('খোঁজো', 'Search')}
              />
              <span className="muted small">{t(`${list.length}টা শব্দ`, `${list.length} ${list.length === 1 ? 'word' : 'words'}`)}</span>
            </div>
            <div className="dialect-list">
              {visible.map(d => (
                <DialectCard key={d.dialect} d={d} />
              ))}
            </div>
            {list.length === 0 && <div className="empty">{t('কিছু পাওয়া যায়নি', 'Nothing found')}</div>}
            {rest > 0 && (
              <button className="btn dl-more" onClick={() => setShown(n => n + 24)}>
                {t(`আরও ${rest}টা শব্দ দেখাও`, `Show ${rest} more ${rest === 1 ? 'word' : 'words'}`)}
              </button>
            )}
          </>
        ) : (
          <DialectQuiz key={cat} pool={inCat} />
        )}
      </div>
    </>
  );
}

function DialectCard({ d }: { d: DialectEntry }) {
  return (
    <div className="dialect-row">
      <div className="dl-top">
        <span className="dialect-col">
          <span className="dl-tag sat">사투리</span>
          <span className="dl-ko">{d.dialect}</span>
        </span>
        <span className="arrow" aria-hidden="true">
          →
        </span>
        <span className="dialect-col">
          <span className="dl-tag std">표준어</span>
          <span className="dl-ko">{tx(d.standard)}</span>
        </span>
        <SpeakButton text={d.standard.replace(/\(.*?\)/g, '').split('/')[0].trim()} className="dl-speak" />
      </div>
      <span className="rom dl-rom">{d.rom}</span>
      <span className="bn dl-bn">{tx(d.bn)}</span>
      {d.ex && (
        <span className="dialect-ex" lang="ko">
          {tx(d.ex)}
        </span>
      )}
    </div>
  );
}

/** Dialect dekhe mane bachai (4 ta option) */
function DialectQuiz({ pool }: { pool: DialectEntry[] }) {
  // Option er jonno puro list theke nei, jate choto category te o 4 ta option thake
  const make = (prev?: DialectEntry) => {
    const candidates = pool.length > 1 ? pool.filter(d => d !== prev) : pool;
    const item = candidates[Math.floor(Math.random() * candidates.length)];
    // Bhul option: ek-i bangla mane duibar jeno na ashe
    const seen = new Set([item.bn]);
    const wrong = shuffle(dialect)
      .filter(d => (seen.has(d.bn) ? false : (seen.add(d.bn), true)))
      .slice(0, 3);
    return { item, options: shuffle([item, ...wrong]) };
  };
  const [round, setRound] = useState(() => make());
  const [picked, setPicked] = useState<DialectEntry | null>(null);
  const [score, setScore] = useState({ ok: 0, total: 0 });
  const done = picked !== null;
  const correct = picked === round.item;

  const pick = (o: DialectEntry) => {
    if (done) return;
    setPicked(o);
    setScore(s => ({ ok: s.ok + (o === round.item ? 1 : 0), total: s.total + 1 }));
  };
  const next = () => {
    setRound(make(round.item));
    setPicked(null);
  };
  const pct = useMemo(() => (score.total ? Math.round((score.ok / score.total) * 100) : 0), [score]);

  return (
    <div className="card stack quiz-card">
      <div className="row">
        <span className="muted small grow">{t('এই 사투리-র মানে কী?', 'What does this 사투리 mean?')}</span>
        <span className="badge">
          ✓ {score.ok}/{score.total}
          {score.total > 0 ? ` · ${pct}%` : ''}
        </span>
      </div>
      <div className="quiz-q">
        <span className="ko-inline quiz-ko" lang="ko">
          {round.item.dialect}
        </span>
        <span className="rom">{round.item.rom}</span>
        {round.item.ex && <span className="muted small">{round.item.ex.split('=')[0]}</span>}
      </div>
      <div className="quiz-options">
        {round.options.map(o => {
          const state = !done ? '' : o === round.item ? 'right' : o === picked ? 'wrong' : 'dim';
          return (
            <button key={o.dialect} className={`quiz-opt ${state}`} onClick={() => pick(o)} disabled={done && state === 'dim'}>
              {tx(o.bn)}
            </button>
          );
        })}
      </div>
      {done && (
        <div className={`notice ${correct ? 'ok' : 'error'}`}>
          {correct ? t('🎉 ঠিক!', '🎉 Correct!') : t('❌ হয়নি।', '❌ Not quite.')} <b className="ko-inline">{round.item.dialect}</b> = 표준어{' '}
          <b className="ko-inline">{tx(round.item.standard)}</b>
          <div className="row">
            <SpeakButton text={round.item.standard.replace(/\(.*?\)/g, '').split('/')[0].trim()} />
          </div>
        </div>
      )}
      <button className="btn btn-primary" onClick={next} disabled={!done}>
        {t('পরেরটা →', 'Next →')}
      </button>
    </div>
  );
}
