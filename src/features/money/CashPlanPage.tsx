import { Link } from 'react-router-dom';
import ChecklistItem from '../../components/ChecklistItem';
import MoneyInput from '../../components/MoneyInput';
import PageHeader from '../../components/PageHeader';
import ProgressBar from '../../components/ProgressBar';
import { cashCards, cashChecklist, cashHowMuch } from '../../data/money';
import { convert, format, useRates } from '../../lib/currency';
import { t, tx } from '../../lib/i18n';
import { countDone, MONEY_KEYS, type TickMap } from '../../lib/money';
import { useStored } from '../../lib/useStored';

export default function CashPlanPage() {
  const { rates } = useRates();
  const [plan, setPlan] = useStored<{ usd: number }>(MONEY_KEYS.cashPlan, { usd: 0 });
  const [ticks, setTicks] = useStored<TickMap>(MONEY_KEYS.cash, {});
  const toggle = (id: string) => setTicks(prev => ({ ...prev, [id]: !prev[id] }));
  const usd = plan.usd ?? 0;

  return (
    <>
      <PageHeader title={t('💴 ক্যাশ নিয়ে যাওয়া', '💴 Taking cash')} back />
      <div className="page stack">
        <Link to="/money" className="btn btn-sm btn-ghost mn-back">
          {t('← টাকা ও সেটআপ', '← Money & Setup')}
        </Link>

        <div className="card stack-sm">
          <div className="section-title">{t('💵 কত নেবে', '💵 How much to take')}</div>
          <div className="small">{tx(cashHowMuch)}</div>
          <MoneyInput
            label={t('আমার প্ল্যান (USD)', 'My plan (USD)')}
            amount={usd}
            currency="USD"
            fixedCurrency
            onChange={a => setPlan({ usd: a })}
          />
          {usd > 0 &&
            (rates ? (
              <div className="mn-convert-line">
                <b>{format(convert(usd, 'USD', 'KRW', rates), 'KRW')}</b>
                <span className="muted">≈ {format(convert(usd, 'USD', 'BDT', rates), 'BDT')}</span>
              </div>
            ) : (
              <div className="muted small">{t('⚠️ রেট নেই, তাই KRW/BDT দেখানো যাচ্ছে না।', '⚠️ No rate, so KRW/BDT cannot be shown.')}</div>
            ))}
          <div className="muted small">
            {t(
              '💡 স্টাইপেন্ড কবে আসবে, স্কলারশিপ পেজে লিখে রাখো আর অফিস থেকে নিশ্চিত করো।',
              '💡 Note when the stipend arrives on the Scholarship page and confirm it with the office.',
            )}
          </div>
        </div>

        {cashCards.map(c => (
          <div key={c.id} className="card stack-sm">
            <div className="section-title">
              {c.icon} {tx(c.title)}
            </div>
            <ul className="mn-list">
              {c.body.map(b => (
                <li key={b}>{tx(b)}</li>
              ))}
            </ul>
          </div>
        ))}

        <div className="card stack-sm">
          <div className="section-title">{t('✅ ক্যাশ চেকলিস্ট', '✅ Cash checklist')}</div>
          <ProgressBar value={countDone(cashChecklist.map(c => c.id), ticks)} total={cashChecklist.length} />
          {cashChecklist.map(c => (
            <ChecklistItem key={c.id} checked={!!ticks[c.id]} onToggle={() => toggle(c.id)} title={c.title} />
          ))}
        </div>
      </div>
    </>
  );
}
