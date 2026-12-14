import { useState } from 'react';
import PageHeader from '../../components/PageHeader';
import SpeakButton from '../../components/SpeakButton';
import { garbage } from '../../data/garbage';
import { both, t, tx } from '../../lib/i18n';

export default function GarbagePage() {
  const [q, setQ] = useState('');
  const query = q.trim().toLowerCase();
  const list = query
    ? garbage.filter(g =>
        // both(): Bangla + English dui bhashatei khoja
        [both(g.title), g.ko, g.rom, both(g.how), ...g.items.map(both), ...(g.tips ?? []).map(both), g.kw ?? ''].some(f =>
          f.toLowerCase().includes(query),
        ),
      )
    : garbage;

  const BG = ['var(--surface)', 'var(--butter)', 'var(--sky)', 'var(--lilac)', 'var(--pink)', 'var(--mint)', 'var(--butter)', 'var(--surface)', 'var(--coral)'];
  const TILTS = [-1, 0.8, -0.5, 1, -0.8, 0.5];
  const ask = '쓰레기는 어디에 버려요?';

  return (
    <>
      <PageHeader title={t('ময়লা ফেলার নিয়ম', 'Garbage guide')} back desc="">
        <span className="ph-desc">
          {t('কোরিয়ায় ', 'In Korea, ')}
          <b lang="ko">분리수거</b>
          {t(
            ' (ময়লা আলাদা করা) বাধ্যতামূলক। ভুল করলে জরিমানা হতে পারে! ডর্ম/এলাকাভেদে নিয়ম একটু আলাদা, তাই ডর্মে জিজ্ঞেস করো।',
            ' (sorting waste) is required. Getting it wrong can mean a fine! Rules differ a little by dorm/area, so ask at your dorm.',
          )}
        </span>
      </PageHeader>
      <div className="page">
        <div className="g-ask">
          <span className="g-ask-label">{t('ডর্মে জিজ্ঞেস করো:', 'Ask at your dorm:')}</span>
          <b className="g-ask-ko" lang="ko">
            {ask}
          </b>
          <SpeakButton text={ask} className="plain" />
        </div>

        <input
          type="search"
          className="g-search"
          value={q}
          onChange={e => setQ(e.target.value)}
          placeholder={t('খুঁজো: ডিম, বক্স, বোতল, হাড়…', 'Search: egg, box, bottle, bone…')}
          aria-label={t('খোঁজো', 'Search')}
        />
        <div className="g-grid">
          {list.map(g => {
            const i = garbage.indexOf(g);
            return (
              <div key={g.id} className="garbage-card" style={{ background: BG[i % BG.length], transform: `rotate(${TILTS[i % TILTS.length]}deg)` }}>
                <span className="g-bin" aria-hidden="true">
                  <span className="g-lid" />
                  <span className="g-num">{i + 1}</span>
                </span>
                <b className="g-title">{tx(g.title)}</b>
                <span className="g-ko" lang="ko">
                  {g.ko}
                </span>
                <div className="g-foot">
                  <span className="g-rom">{g.rom}</span>
                  <SpeakButton text={g.ko} className="plain" />
                </div>
                <details className="g-more" open={!!query}>
                  <summary>{t('কী ফেলবে, কীভাবে', 'What goes in, how')}</summary>
                  <div className="stack-sm">
                    <div className="how">{tx(g.how)}</div>
                    <ul>
                      {g.items.map(it => (
                        <li key={it}>{tx(it)}</li>
                      ))}
                    </ul>
                    {g.tips?.map(tip => (
                      <div key={tip} className="tip small">
                        {tx(tip)}
                      </div>
                    ))}
                  </div>
                </details>
              </div>
            );
          })}
        </div>
        {list.length === 0 && <div className="empty">{t('পাওয়া যায়নি। ডর্ম অফিসে জিজ্ঞেস করো।', 'Not found. Ask at the dorm office.')}</div>}
      </div>
    </>
  );
}
