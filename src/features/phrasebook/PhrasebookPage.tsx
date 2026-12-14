import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../../components/PageHeader';
import PhraseCard from '../../components/PhraseCard';
import SearchBar, { VOICE_LANGS } from '../../components/SearchBar';
import { allPhrases, categories } from '../../data/phrases';
import { t, tx } from '../../lib/i18n';
import { catGlyph } from '../../lib/pageMeta';
import { searchPhrases } from '../../lib/search';
import { useStored } from '../../lib/useStored';
import type { ListenLang } from '../../lib/voice';

export default function PhrasebookPage() {
  const [query, setQuery] = useState('');
  const [voiceLang, setVoiceLang] = useState<ListenLang>('bn-BD');
  const [favorites] = useStored<string[]>('kl.favorites', []);
  const [showFav, setShowFav] = useState(false);
  const hits = searchPhrases(query);
  const favPhrases = allPhrases.filter(x => favorites.includes(x.phrase.id));

  const voiceSeg = (
    <>
      <span className="ph-label">{t('ভয়েসের ভাষা', 'Voice language')}</span>
      <div className="hero-seg" role="group" aria-label={t('ভয়েসের ভাষা', 'Voice language')}>
        {VOICE_LANGS.map(l => (
          <button key={l.id} className={voiceLang === l.id ? 'active' : ''} aria-pressed={voiceLang === l.id} onClick={() => setVoiceLang(l.id)} lang={l.id === 'ko-KR' ? 'ko' : undefined}>
            {l.id === 'bn-BD' ? 'BN' : l.label}
          </button>
        ))}
      </div>
    </>
  );

  return (
    <>
      <PageHeader
        title={t('বাক্য বই', 'Phrasebook')}
        desc={t(
          `${categories.length}টা বিষয়ে দরকারি কোরিয়ান বাক্য। শোনো, বলো, প্রিয় তালিকায় রাখো।`,
          `Useful Korean phrases on ${categories.length} topics. Listen, speak, save favourites.`,
        )}
        right={voiceSeg}
      />
      <div className="page">
        <div className="pb-search">
          <SearchBar value={query} onChange={setQuery} lang={voiceLang} />
          {!query && (
            <button className="btn btn-primary fav-toggle" onClick={() => setShowFav(s => !s)} aria-expanded={showFav}>
              {t(`★ প্রিয় (${favPhrases.length})`, `★ Favorites (${favPhrases.length})`)} {showFav ? '▴' : '▾'}
            </button>
          )}
        </div>

        {query ? (
          <>
            <div className="muted small">{t(`${hits.length}টা পাওয়া গেছে`, hits.length === 1 ? '1 result' : `${hits.length} results`)}</div>
            <div className="phrase-grid">
              {hits.map(h => (
                <PhraseCard key={h.phrase.id} phrase={h.phrase} tag={tx(h.category.title)} />
              ))}
            </div>
            {hits.length === 0 && <div className="empty">{t('কিছু পাওয়া যায়নি 😕 অন্য শব্দ দিয়ে চেষ্টা করো।', 'Nothing found 😕 Try another word.')}</div>}
          </>
        ) : (
          <>
            {showFav &&
              (favPhrases.length ? (
                <div className="phrase-grid">
                  {favPhrases.map(x => (
                    <PhraseCard key={x.phrase.id} phrase={x.phrase} tag={tx(x.category.title)} />
                  ))}
                </div>
              ) : (
                <div className="notice small">{t('বাক্যের "সেভ" বাটনে চাপলে এখানে আসবে।', 'Press "Save" on a phrase to keep it here.')}</div>
              ))}

            <div className="st-grid cycle">
              {categories.map(c => (
                <Link key={c.id} to={`/phrases/${c.id}`} className="st-row-card">
                  <span className="glyph" aria-hidden="true">
                    {catGlyph(c.id)}
                  </span>
                  <span className="src-body">
                    <span className="src-title cat-title">{tx(c.title)}</span>
                    <span className="src-sub">{tx(c.desc)}</span>
                  </span>
                  <span className="src-count">{t(`${c.phrases.length}টা`, `${c.phrases.length}`)}</span>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </>
  );
}
