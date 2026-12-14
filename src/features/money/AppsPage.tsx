import { Link } from 'react-router-dom';
import PageHeader from '../../components/PageHeader';
import ProgressBar from '../../components/ProgressBar';
import { appGroups, apps, appsTip } from '../../data/money';
import { t, tx } from '../../lib/i18n';
import { countDone, MONEY_KEYS, type TickMap } from '../../lib/money';
import { useStored } from '../../lib/useStored';

export default function AppsPage() {
  const [ticks, setTicks] = useStored<TickMap>(MONEY_KEYS.apps, {});
  const toggle = (id: string) => setTicks(prev => ({ ...prev, [id]: !prev[id] }));

  return (
    <>
      <PageHeader title={t('📱 দরকারি অ্যাপ', '📱 Must-have apps')} back />
      <div className="page stack">
        <Link to="/money" className="btn btn-sm btn-ghost mn-back">
          {t('← টাকা ও সেটআপ', '← Money & Setup')}
        </Link>
        <div className="card">
          <ProgressBar value={countDone(apps.map(a => a.id), ticks)} total={apps.length} label={t('ইনস্টল করা', 'Installed')} />
        </div>
        <div className="notice small">📶 {tx(appsTip)}</div>

        {appGroups.map(g => (
          <section key={g.id} className="stack-sm">
            <div className="section-title">{tx(g.title)}</div>
            {apps
              .filter(a => a.when === g.id)
              .map(a => (
                <div key={a.id} className={`card mn-app ${ticks[a.id] ? 'done' : ''}`}>
                  <div className="mn-app-head">
                    <span className="mn-app-icon">{a.icon}</span>
                    <span className="grow">
                      <b>{a.name}</b>
                      <br />
                      <span className="small">{tx(a.why)}</span>
                    </span>
                  </div>
                  {a.tip && <div className="tip small">💡 {tx(a.tip)}</div>}
                  <label className="check-item inline mn-installed">
                    <input type="checkbox" checked={!!ticks[a.id]} onChange={() => toggle(a.id)} />
                    <span className="small">{ticks[a.id] ? t('✅ ইনস্টল করা', '✅ Installed') : t('ইনস্টল করা', 'Installed')}</span>
                  </label>
                </div>
              ))}
          </section>
        ))}
      </div>
    </>
  );
}
