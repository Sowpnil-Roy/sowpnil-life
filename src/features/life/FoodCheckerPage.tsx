import { useRef, useState } from 'react';
import MicButton from '../../components/MicButton';
import PageHeader from '../../components/PageHeader';
import SpeakButton from '../../components/SpeakButton';
import { ingredients } from '../../data/ingredients';
import type { Ingredient, IngredientLevel } from '../../data/types';
import { both, t, tx } from '../../lib/i18n';

// Function: render er shomoy bhasha onujayi lekha (chip + choto badge)
const LEVEL_INFO = (): Record<IngredientLevel, { chip: string; badge: string }> => ({
  avoid: { chip: t('এড়িয়ে চলো', 'Avoid'), badge: t('এড়াও', 'Avoid') },
  check: { chip: t('যাচাই করো', 'Check'), badge: t('যাচাই', 'Check') },
  ok: { chip: t('নিরাপদ', 'Safe'), badge: t('নিরাপদ', 'Safe') },
});
const ORDER: IngredientLevel[] = ['avoid', 'check', 'ok'];
const HANGUL = /[가-힣]/;

/** Packet er ingredient list theke chena shobdo khuje ber kore */
function scan(text: string): Ingredient[] {
  const t = text.trim();
  if (!t) return [];
  let hits: Ingredient[] = [];
  if (HANGUL.test(t)) {
    const compact = t.replace(/\s/g, '');
    const ko = ingredients.filter(i => compact.includes(i.ko));
    // "돼지고기" pele "돼지" alada dekhano dorkar nei
    hits = ko.filter(h => !ko.some(o => o !== h && o.ko.includes(h.ko)));
  }
  // English / Banglish: "gelatin, pork" → prottek shobdo alada khojo
  const words = t.toLowerCase().match(/[a-z]{3,}/g) ?? [];
  if (words.length) {
    hits.push(
      ...ingredients.filter(i => {
        const hay = `${i.en} ${both(i.bn)} ${i.kw ?? ''}`.toLowerCase();
        return words.some(w => hay.includes(w));
      }),
    );
  }
  // Bangla script input: "শূকর, মাংস" -> match against the bn text
  const bnWords = t.match(/[ঀ-৿‌‍]{2,}/g) ?? [];
  if (bnWords.length) {
    hits.push(...ingredients.filter(i => bnWords.some(w => i.bn.includes(w))));
  }
  const seen = new Set<string>();
  return hits
    .filter(h => (seen.has(h.ko) ? false : (seen.add(h.ko), true)))
    .sort((a, b) => ORDER.indexOf(a.level) - ORDER.indexOf(b.level));
}

export default function FoodCheckerPage() {
  const [text, setText] = useState('');
  const [filter, setFilter] = useState<IngredientLevel | 'all'>('all');
  const [error, setError] = useState('');
  const resultRef = useRef<HTMLDivElement>(null);
  const areaRef = useRef<HTMLTextAreaElement>(null);
  const hits = scan(text);
  const verdict: IngredientLevel | null = !hits.length
    ? null
    : hits.some(h => h.level === 'avoid')
      ? 'avoid'
      : hits.some(h => h.level === 'check')
        ? 'check'
        : 'ok';
  const info = LEVEL_INFO();
  const all = [...ingredients].sort((a, b) => ORDER.indexOf(a.level) - ORDER.indexOf(b.level));

  // Lekha dile result live ashe; button chaple result e niye jay (khali hole lekhar ghore)
  const check = () => {
    if (!text.trim()) areaRef.current?.focus();
    else resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <PageHeader title={t('খাবার যাচাই', 'Food checker')} back desc="">
        <span className="ph-desc">
          {t('প্যাকেটের ', 'Copy/paste or type the ')}
          <b lang="ko">원재료명</b>
          {t(
            ' (উপাদান) তালিকা কপি/পেস্ট করো বা লেখো। Papago অ্যাপের ক্যামেরা দিয়ে প্যাকেট থেকে লেখা কপি করা যায়।',
            ' (ingredients) list from the packet. You can copy the text from the packet with the Papago app camera.',
          )}
        </span>
      </PageHeader>
      <div className="page">
        <div className="card food-input">
          <label className="field">
            <span className="field-label">{t('উপাদানের তালিকা', 'Ingredient list')}</span>
            <textarea
              ref={areaRef}
              rows={4}
              lang="ko"
              value={text}
              onChange={e => setText(e.target.value)}
              placeholder={t('যেমন: 밀가루, 설탕, 돼지고기, 정제수… (gelatin, pork, শূকর-ও চলবে)', 'e.g. 밀가루, 설탕, 돼지고기, 정제수… (gelatin, pork works too)')}
            />
          </label>
          <div className="food-btns">
            <button className="btn btn-success food-check" onClick={check}>
              {t('যাচাই করো', 'Check')}
            </button>
            <MicButton
              lang="ko-KR"
              label={t('কোরিয়ানে বলো', 'Say it in Korean')}
              className="pink"
              onResult={alts => {
                setError('');
                setText(prev => (prev ? `${prev}, ` : '') + alts[0]);
              }}
              onError={setError}
            />
            <span className="spacer" />
            {text && (
              <button className="btn btn-sm btn-ghost" onClick={() => setText('')}>
                {t('✕ মুছে ফেলো', '✕ Clear')}
              </button>
            )}
          </div>
          {error && <div className="notice error small">{error}</div>}
        </div>

        {text.trim() && (
          <div className="food-result" ref={resultRef}>
            {verdict === 'avoid' && <div className="verdict avoid">{t('খেয়ো না: শূকর/অ্যালকোহল আছে', 'Don’t eat: contains pork/alcohol')}</div>}
            {verdict === 'check' && (
              <div className="verdict check">{t('সাবধান: উৎস জেনে নাও / হালাল চিহ্ন দেখো', 'Careful: find out the source / look for a halal mark')}</div>
            )}
            {verdict === 'ok' && (
              <div className="verdict ok">{t('চেনা শব্দগুলো নিরাপদ (বাকি তালিকাও একবার দেখো)', 'The known words are safe (check the rest of the list too)')}</div>
            )}
            {verdict === null && (
              <div className="notice small">
                {t('কোনো চেনা শব্দ পাওয়া যায়নি। হালাল চিহ্ন (할랄) আছে কিনা দেখো।', 'No known words found. Check for a halal mark (할랄).')}
              </div>
            )}
            {hits.length > 0 && (
              <div className="ing-grid">
                {hits.map(h => (
                  <IngredientRow key={h.ko} item={h} badge={info[h.level].badge} />
                ))}
              </div>
            )}
          </div>
        )}

        <div className="food-filter">
          <span className="food-filter-label">{t('সব শব্দ', 'All words')}</span>
          {(['all', 'avoid', 'check', 'ok'] as const).map(l => (
            <button key={l} className={`btn food-chip lvl-${l} ${filter === l ? 'active' : ''}`} aria-pressed={filter === l} onClick={() => setFilter(l)}>
              {l === 'all' ? t('সব', 'All') : info[l].chip}
            </button>
          ))}
        </div>
        <div className="ing-grid">
          {all
            .filter(i => filter === 'all' || i.level === filter)
            .map(i => (
              <IngredientRow key={i.ko} item={i} badge={info[i.level].badge} />
            ))}
        </div>
        <div className="notice food-note">
          {t('এটা শুধু গাইড, 100% গ্যারান্টি না। সন্দেহ হলে “যাচাই করো” ধরে নাও। দোকানে জিজ্ঞেস করো: ', 'This is only a guide, not a 100% guarantee. When in doubt, treat it as “check”. Ask at the shop: ')}
          <b className="ko-inline" lang="ko">
            돼지고기 들어가요?
          </b>
        </div>
      </div>
    </>
  );
}

function IngredientRow({ item, badge }: { item: Ingredient; badge: string }) {
  return (
    <div className={`ing-row lv-${item.level}`}>
      <span className="ing-badge">{badge}</span>
      <span className="ing-text">
        <span className="ing-ko" lang="ko">
          {item.ko}
        </span>
        <span className="ing-bn">{tx(item.bn)}</span>
      </span>
      <SpeakButton text={item.ko} className="plain" />
    </div>
  );
}
