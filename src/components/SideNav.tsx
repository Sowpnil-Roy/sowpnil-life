import { Link, useLocation } from 'react-router-dom';
import { activeNav, label, mainTabs, moreSections } from '../lib/nav';
import { t } from '../lib/i18n';
import LangToggle from './LangToggle';
import Icon from './Icon';

// Main tab e je gulo already ache, sheguloke niche abar dekhabo na
const mainPaths = new Set(mainTabs.map(t => t.to));
const groups = moreSections.map(s => ({ ...s, tiles: s.tiles.filter(t => !mainPaths.has(t.to)) })).filter(s => s.tiles.length);
const allLinks = [...mainTabs.map(t => t.to), ...groups.flatMap(g => g.tiles.map(t => t.to))];

/** Desktop (>= 1024px): bam pashe sidebar. Mobile e CSS diye lukano. */
export default function SideNav() {
  const { pathname, search } = useLocation();
  const active = activeNav(allLinks, pathname, search);

  return (
    <nav className="side-nav" aria-label={t('পাশের মেনু', 'Sidebar')}>
      <Link to="/" className="side-brand">
        <span className="brand-mark" aria-hidden="true">
          한
        </span>
        <span className="side-brand-text">
          <b>Sowpnil Roy Life</b>
          <span className="muted small">{t('কোরিয়ার জীবন + কোরিয়ান', 'Korea life + Korean')}</span>
        </span>
      </Link>

      <div className="side-group">
        {mainTabs.map(tab => (
          <Link key={tab.to} to={tab.to} className={`side-link${active === tab.to ? ' active' : ''}`} aria-current={active === tab.to ? 'page' : undefined}>
            <span className="side-icon">{tab.icon === '가' ? <span className="nav-glyph">가</span> : <Icon name={tab.icon} size={20} />}</span>
            <span>{label(tab)}</span>
          </Link>
        ))}
      </div>

      {groups.map(g => (
        <div key={g.id} className="side-group">
          <div className="side-head">{label(g)}</div>
          {g.tiles.map(tile => (
            <Link key={tile.to} to={tile.to} className={`side-link${active === tile.to ? ' active' : ''}`} aria-current={active === tile.to ? 'page' : undefined}>
              <span className="side-icon" aria-hidden="true">
                {tile.icon}
              </span>
              <span>{label(tile)}</span>
            </Link>
          ))}
        </div>
      ))}
      <div className="side-foot">
        <LangToggle />
        <span className="muted small">화이팅! 💪</span>
      </div>
    </nav>
  );
}
