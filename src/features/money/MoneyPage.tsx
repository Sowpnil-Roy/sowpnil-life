import { Link } from 'react-router-dom';
import PageHeader from '../../components/PageHeader';
import ProgressBar from '../../components/ProgressBar';
import { apps, cashChecklist, moneyDisclaimer } from '../../data/money';
import { format, useRates } from '../../lib/currency';
import { t, tx } from '../../lib/i18n';
import { countDone, MONEY_KEYS, useMonthlyBalance, useSetupProgress, type TickMap } from '../../lib/money';
import { noEmoji } from '../../lib/pageMeta';
import { useStored } from '../../lib/useStored';

export default function MoneyPage() {
  const { rates } = useRates();
  const setup = useSetupProgress();
  const balance = useMonthlyBalance(rates);
  const [appTicks] = useStored<TickMap>(MONEY_KEYS.apps, {});
  const [cashTicks] = useStored<TickMap>(MONEY_KEYS.cash, {});

  const left = balance.krw !== null ? format(balance.krw, 'KRW') : '';
  const balanceSub = balance.hasData && balance.krw !== null ? t(`বাকি ${left}`, `${left} left`) : t('এখনো খালি', 'Empty so far');
  const cashDone = `${countDone(cashChecklist.map(c => c.id), cashTicks)}/${cashChecklist.length}`;
  const appsDone = `${countDone(apps.map(a => a.id), appTicks)}/${apps.length}`;
  const setupDone = `${setup.done}/${setup.total}`;
  const tiles = [
    {
      to: '/money/scholarship',
      icon: '장',
      label: t('স্কলারশিপ', 'Scholarship'),
      sub: balance.stipend > 0 ? t('স্টাইপেন্ড দেওয়া আছে', 'Stipend added') : t('বিস্তারিত লেখো', 'Add details'),
    },
    { to: '/money/budget', icon: '예', label: t('বাজেট', 'Budget'), sub: balanceSub },
    {
      to: '/money/converter',
      icon: '환',
      label: t('কনভার্টার', 'Converter'),
      sub: rates ? `1 USD = ${format(rates.KRW, 'KRW')}` : 'KRW ⇄ BDT ⇄ USD',
    },
    { to: '/money/cash', icon: '현', label: t('ক্যাশ প্ল্যান', 'Cash Plan'), sub: t(`${cashDone} তৈরি`, `${cashDone} ready`) },
    { to: '/money/setup', icon: '✓', label: t('সেটআপ', 'Setup'), sub: t(`${setupDone} সম্পন্ন`, `${setupDone} done`) },
    { to: '/money/apps', icon: '앱', label: t('অ্যাপ', 'Apps'), sub: t(`${appsDone} ইনস্টল করা`, `${appsDone} installed`) },
  ];

  const positive = (balance.krw ?? 0) >= 0;
  const TONES = ['pink', 'white', 'sky', 'white', 'mint', 'lilac'];
  const TILTS = [-1, 0.8, -0.5, 1, -0.8, 0.5];

  return (
    <>
      <PageHeader title={t('টাকা ও সেটআপ', 'Money & Setup')} back desc={t('কোরিয়ায় টাকা আর থিতু হওয়া — সব এক জায়গায়।', 'Money and settling in Korea — all in one place.')} />
      <div className="page">
        <div className="mn-top">
          <Link to="/money/setup" className="card link-card mn-setup-card bg-mint tilt-l">
            <div className="row-between">
              <div className="section-title">{t('পৌঁছানোর পর সেটআপ', 'Arrival setup')}</div>
              <span className="mn-arrow" aria-hidden="true">
                →
              </span>
            </div>
            <ProgressBar value={setup.done} total={setup.total} label={t('ব্যাংক, SIM, ARC, ইন্স্যুরেন্স...', 'Bank, SIM, ARC, insurance...')} />
          </Link>

          <Link to="/money/budget" className="card link-card mn-balance-card">
            <div className="section-title">{t('প্রতি মাসে হাতে থাকে', 'Left each month')}</div>
            <div className="mn-balance-hint">{t('স্টাইপেন্ড − খরচ', 'Stipend − costs')}</div>
            {!balance.hasData ? (
              <>
                <div className="mn-balance-empty">₩ —</div>
                <span className="ul-link mn-balance-link">{t('বাজেটে তোমার হিসাব যোগ করো →', 'Add your numbers in Budget →')}</span>
              </>
            ) : balance.krw === null ? (
              <div className="muted small">
                {t(
                  'মুদ্রা বদলাতে রেট লাগবে। কনভার্টারে রেট আপডেট করো বা নিজে রেট দাও।',
                  'A rate is needed to convert currencies. Update the rate in Converter or enter one yourself.',
                )}
              </div>
            ) : (
              <div className={`mn-balance ${positive ? 'pos' : 'neg'}`}>
                <span className="mn-balance-main">{format(balance.krw, 'KRW')}</span>
                <span className="mn-balance-sub">
                  {balance.bdt === null ? t('৳ — (রেট লাগবে)', '৳ — (rate needed)') : `≈ ${format(balance.bdt, 'BDT')}`}
                </span>
                {!positive && <span className="small">{t('খরচ স্টাইপেন্ডের চেয়ে বেশি', 'Costs are higher than the stipend')}</span>}
              </div>
            )}
          </Link>
        </div>

        <div className="ac-tiles mn-tiles">
          {tiles.map((tile, i) => (
            <Link key={tile.to} to={tile.to} className={`ac-tile tone-${TONES[i]}`} style={{ transform: `rotate(${TILTS[i]}deg)` }}>
              <span className="glyph mn-glyph" aria-hidden="true">
                {tile.icon}
              </span>
              <span className="ac-tile-body">
                <span className="ac-tile-label">{tile.label}</span>
                <span className="ac-tile-sub">{tile.sub}</span>
              </span>
            </Link>
          ))}
        </div>

        <div className="notice mn-disclaimer">{noEmoji(tx(moneyDisclaimer))}</div>
      </div>
    </>
  );
}
