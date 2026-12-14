import { Link, useParams } from 'react-router-dom';
import PageHeader from '../../components/PageHeader';
import PhraseCard from '../../components/PhraseCard';
import { categories } from '../../data/phrases';
import { t, tx } from '../../lib/i18n';
import { catGlyph } from '../../lib/pageMeta';

export default function CategoryPage() {
  const { categoryId } = useParams();
  const cat = categories.find(c => c.id === categoryId);

  if (!cat) {
    return (
      <>
        <PageHeader title={t('পাওয়া যায়নি', 'Not found')} back />
        <div className="page empty">
          {t('এই বিভাগ নেই।', "This category doesn't exist.")} <Link to="/phrases">{t('বাক্য বইয়ে ফিরে যাও', 'Back to Phrasebook')}</Link>
        </div>
      </>
    );
  }

  return (
    <>
      <PageHeader title={tx(cat.title)} glyph={catGlyph(cat.id)} desc={tx(cat.desc)} badge={t(`${cat.phrases.length}টা বাক্য`, `${cat.phrases.length} phrases`)} back />
      <div className="page">
        <div className="row cat-actions">
          <Link to={`/listen/${cat.id}`} className="btn btn-primary grow">
            {t('শোনার মোড →', 'Listening mode →')}
          </Link>
          <Link to={`/practice?id=${cat.phrases[0].id}`} className="btn btn-ghost grow">
            {t('বলার অনুশীলন', 'Speaking practice')}
          </Link>
        </div>
        <div className="phrase-grid">
          {cat.phrases.map(p => (
            <PhraseCard key={p.id} phrase={p} />
          ))}
        </div>
      </div>
    </>
  );
}
