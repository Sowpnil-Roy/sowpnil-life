import { Link } from 'react-router-dom';
import LangToggle from '../../components/LangToggle';
import PageHeader from '../../components/PageHeader';
import { t } from '../../lib/i18n';
import { label, moreSections as sections } from '../../lib/nav';

// Design: proti section er nijer rong
const TONE: Record<string, string> = { learn: 'butter', live: 'sky', life: 'mint', settings: 'lilac' };
const TILT = ['-1deg', '0.8deg', '-0.5deg', '1deg', '-0.8deg', '0.5deg'];

export default function MorePage() {
  return (
    <>
      <PageHeader title={t('সব পেজ', 'All pages')} right={<LangToggle seg />} />
      <div className="page more-page">
        {sections.map(s => (
          <section key={s.id} className="more-sec menu-group">
            <h2 className="more-head sec-head">{label(s)}</h2>
            <div className="more-grid">
              {s.tiles.map((tile, i) => (
                <Link key={tile.to} to={tile.to} className={`more-tile menu-row tone-${TONE[s.id] ?? 'white'}`} style={{ transform: `rotate(${TILT[i % TILT.length]})` }}>
                  <span className={`glyph more-glyph${tile.glyph.length > 1 ? ' num' : ''}`} aria-hidden="true">
                    {tile.glyph}
                  </span>
                  <span className="menu-label">{label(tile)}</span>
                </Link>
              ))}
            </div>
          </section>
        ))}
        <p className="more-foot">Sowpnil Roy Life · 화이팅!</p>
      </div>
    </>
  );
}
