import { NavLink } from 'react-router-dom';
import { label, mainTabs } from '../lib/nav';
import { t } from '../lib/i18n';

/** Phone / tablet (< 1024px): nicher tab bar, Korean akkhor icon (홈 가 문 카 라). Desktop e lukano. */
export default function BottomNav() {
  return (
    <nav className="bottom-nav" aria-label={t('প্রধান মেনু', 'Main')}>
      {mainTabs.map(tab => (
        <NavLink key={tab.to} to={tab.to} end={tab.end} className={({ isActive }) => (isActive ? 'active' : '')}>
          <span className="nav-icon" aria-hidden="true">
            <span className="nav-glyph">{tab.glyph}</span>
          </span>
          <span className="nav-label">{label(tab)}</span>
        </NavLink>
      ))}
    </nav>
  );
}
