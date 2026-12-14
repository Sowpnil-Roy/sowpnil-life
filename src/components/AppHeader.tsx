import { Link, useLocation } from 'react-router-dom';
import { t } from '../lib/i18n';
import { activeNav, label, mainTabs } from '../lib/nav';
import LangToggle from './LangToggle';

const mainLinks = mainTabs.map(tab => tab.to);

/**
 * Shob page er upore header (design: "Split Sticker").
 * Desktop: logo · pill nav (5 ta + সব পেজ) · জরুরি 112·119 · বাং | EN
 * Phone: logo · বাং · EN · 112 (niche BottomNav)
 */
export default function AppHeader() {
  const { pathname, search } = useLocation();
  const active = activeNav(mainLinks, pathname, search) ?? '/more';

  return (
    <header className="top-bar">
      <Link to="/" className="tb-brand" aria-label={t('হোম', 'Home')}>
        <span className="brand-mark" aria-hidden="true">
          한
        </span>
        <span className="tb-name">
          <b>
            Sowpnil
            <br /> Roy Life
          </b>
          <span className="tb-sub">{t('কোরিয়ার জীবন + কোরিয়ান', 'Korea life + Korean')}</span>
        </span>
      </Link>

      <nav className="tb-nav" aria-label={t('মূল মেনু', 'Main menu')}>
        {mainTabs.map(tab => (
          <Link key={tab.to} to={tab.to} className={active === tab.to ? 'active' : ''} aria-current={active === tab.to ? 'page' : undefined}>
            {label(tab)}
          </Link>
        ))}
        <Link to="/more" className={active === '/more' ? 'active' : ''} aria-current={active === '/more' ? 'page' : undefined}>
          {t('সব পেজ ▾', 'All pages ▾')}
        </Link>
      </nav>

      <div className="tb-right">
        <LangToggle />
        {/* Phone: design er moto shorashori 112 te call (dialer khule) */}
        <a href="tel:112" className="tb-112 tb-112-tel" aria-label={t('জরুরি কল 112', 'Emergency call 112')}>
          112
        </a>
        <Link to="/emergency" className="tb-112 tb-112-page">
          {t('জরুরি 112 · 119', 'Emergency 112 · 119')}
        </Link>
        <LangToggle seg />
      </div>
    </header>
  );
}
