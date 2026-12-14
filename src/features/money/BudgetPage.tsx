import { useState } from 'react';
import { Link } from 'react-router-dom';
import MoneyInput from '../../components/MoneyInput';
import PageHeader from '../../components/PageHeader';
import type { BudgetGroup, BudgetLine, Currency } from '../../data/types';
import { format, useRates, type Rates } from '../../lib/currency';
import { t, tx } from '../../lib/i18n';
import {
  EMPTY_BUDGET,
  EMPTY_SCHOLARSHIP,
  MONEY_KEYS,
  resolveGroups,
  sumIn,
  toCurrency,
  type BudgetState,
  type Scholarship,
} from '../../lib/money';
import { useStored } from '../../lib/useStored';

const show = (v: number | null, c: Currency) => (v === null ? '—' : format(v, c));

function Totals({ lines, rates, label }: { lines: BudgetLine[]; rates: Rates | null; label: string }) {
  const krw = sumIn(lines, 'KRW', rates);
  const bdt = sumIn(lines, 'BDT', rates);
  return (
    <div className="mn-total">
      <span>{label}</span>
      <span className="mn-total-val">
        <b>{show(krw, 'KRW')}</b>
        <span className="muted small">{show(bdt, 'BDT')}</span>
      </span>
    </div>
  );
}

export default function BudgetPage() {
  const { rates } = useRates();
  const [budget, setBudget] = useStored<BudgetState>(MONEY_KEYS.budget, EMPTY_BUDGET);
  const [scholarship] = useStored<Scholarship>(MONEY_KEYS.scholarship, EMPTY_SCHOLARSHIP);
  const [newLabel, setNewLabel] = useState<Record<string, string>>({});

  const groups = resolveGroups(budget);
  const group = (id: BudgetGroup['id']) => groups.find(g => g.id === id)!;
  const patch = (fn: (b: BudgetState) => BudgetState) => setBudget(prev => fn({ ...EMPTY_BUDGET, ...prev }));

  const setLine = (g: BudgetGroup, l: BudgetLine, amount: number, currency: Currency) =>
    patch(b =>
      l.custom
        ? { ...b, custom: { ...b.custom, [g.id]: (b.custom[g.id] ?? []).map(x => (x.id === l.id ? { ...x, amount, currency } : x)) } }
        : { ...b, values: { ...b.values, [l.id]: { amount, currency } } },
    );

  const addLine = (g: BudgetGroup) => {
    const label = newLabel[g.id]?.trim();
    if (!label) return;
    const line: BudgetLine = {
      id: `custom-${Date.now()}`,
      label,
      amount: 0,
      currency: g.id === 'predeparture' ? 'BDT' : 'KRW',
      custom: true,
    };
    patch(b => ({ ...b, custom: { ...b.custom, [g.id]: [...(b.custom[g.id] ?? []), line] } }));
    setNewLabel(v => ({ ...v, [g.id]: '' }));
  };

  const deleteLine = (g: BudgetGroup, l: BudgetLine) => {
    const name = tx(l.label);
    if (!window.confirm(t(`"${name}" মুছে ফেলবে?`, `Delete "${name}"?`))) return;
    patch(b => ({ ...b, custom: { ...b.custom, [g.id]: (b.custom[g.id] ?? []).filter(x => x.id !== l.id) } }));
  };

  // Jawar age total = A + B
  const beforeLines = [...group('predeparture').lines, ...group('firstMonths').lines];
  const needBdt = sumIn(beforeLines, 'BDT', rates);
  const have = budget.haveBdt ?? 0;

  // Mash e baki = stipend − monthly
  const monthly = group('monthly');
  const stipend = scholarship.stipend ?? 0;
  const stipendCur = scholarship.currency ?? 'KRW';
  const leftIn = (c: Currency) => {
    const inc = toCurrency(stipend, stipendCur, c, rates);
    const cost = sumIn(monthly.lines, c, rates);
    return inc === null || cost === null ? null : inc - cost;
  };
  const leftKrw = leftIn('KRW');
  const leftBdt = leftIn('BDT');
  const monthlyHasData = stipend > 0 || monthly.lines.some(l => l.amount > 0);

  const bars = monthly.lines
    .filter(l => l.amount > 0)
    .map(l => ({ id: l.id, label: l.label, krw: toCurrency(l.amount, l.currency, 'KRW', rates) }))
    .filter((b): b is { id: string; label: string; krw: number } => b.krw !== null)
    .sort((a, b) => b.krw - a.krw);
  const maxBar = Math.max(1, ...bars.map(b => b.krw));

  const renderLine = (g: BudgetGroup, l: BudgetLine) => (
    <div key={l.id} className="mn-line">
      <div className="mn-line-head">
        <span className="grow">
          {tx(l.label)}
          {l.note && <span className="muted small mn-line-note"> · {tx(l.note)}</span>}
        </span>
        {l.custom && (
          <button
            type="button"
            className="icon-btn mn-del"
            onClick={() => deleteLine(g, l)}
            aria-label={t(`${tx(l.label)} মুছে ফেলো`, `Delete ${tx(l.label)}`)}
          >
            🗑️
          </button>
        )}
      </div>
      <MoneyInput amount={l.amount} currency={l.currency} onChange={(a, c) => setLine(g, l, a, c)} />
    </div>
  );

  const renderAdd = (g: BudgetGroup) => (
    <form
      className="mn-add"
      onSubmit={e => {
        e.preventDefault();
        addLine(g);
      }}
    >
      <input
        value={newLabel[g.id] ?? ''}
        onChange={e => setNewLabel(v => ({ ...v, [g.id]: e.target.value }))}
        placeholder={t('নতুন খরচের নাম', 'New expense name')}
        aria-label={t('নতুন খরচের নাম', 'New expense name')}
      />
      <button type="submit" className="btn btn-ghost" disabled={!newLabel[g.id]?.trim()}>
        {t('➕ যোগ করো', '➕ Add')}
      </button>
    </form>
  );

  return (
    <>
      <PageHeader title={t('💵 বাজেট', '💵 Budget')} back />
      <div className="page stack">
        <Link to="/money" className="btn btn-sm btn-ghost mn-back">
          {t('← টাকা ও সেটআপ', '← Money & Setup')}
        </Link>
        <div className="notice small">
          {t(
            '💡 সব পরিমাণ 0 থেকে শুরু: দাম/ফি নিজে জেনে বসাও। ইউনিভার্সিটি/দূতাবাস থেকে নিশ্চিত করো।',
            '💡 All amounts start at 0: find out the prices/fees and enter them yourself. Confirm with the university/embassy.',
          )}
        </div>
        {!rates && (
          <div className="notice error small">
            {t(
              '⚠️ এক্সচেঞ্জ রেট নেই (অফলাইন?)। আলাদা মুদ্রার মোট দেখাতে ',
              '⚠️ No exchange rate (offline?). To add up different currencies, enter a manual rate in ',
            )}
            <Link to="/money/converter">{t('কনভার্টারে', 'Converter')}</Link>
            {t(' নিজে রেট দাও।', '.')}
          </div>
        )}

        {(['predeparture', 'firstMonths'] as const).map(id => {
          const g = group(id);
          return (
            <div key={id} className="card stack-sm">
              <div className="section-title">{tx(g.title)}</div>
              <div className="muted small">{tx(g.hint)}</div>
              {g.lines.map(l => renderLine(g, l))}
              {renderAdd(g)}
              <Totals lines={g.lines} rates={rates} label={t('মোট', 'Total')} />
            </div>
          );
        })}

        <div className="card stack-sm">
          <div className="section-title">{t('🧳 যাওয়ার আগে মোট দরকার (A + B)', '🧳 Total needed before leaving (A + B)')}</div>
          <Totals lines={beforeLines} rates={rates} label={t('দরকার', 'Needed')} />
          <MoneyInput
            label={t('আমার কাছে আছে (BDT)', 'I have (BDT)')}
            amount={have}
            currency="BDT"
            fixedCurrency
            onChange={a => patch(b => ({ ...b, haveBdt: a }))}
          />
          {needBdt !== null && needBdt > 0 && have > 0 && (
            <div className={`mn-verdict ${have >= needBdt ? 'pos' : 'neg'}`}>
              {have >= needBdt
                ? t('যথেষ্ট ✅', 'Enough ✅')
                : t(`আরো লাগবে ${format(needBdt - have, 'BDT')}`, `Still need ${format(needBdt - have, 'BDT')}`)}
            </div>
          )}
        </div>

        <div className="card stack-sm">
          <div className="section-title">{tx(monthly.title)}</div>
          <div className="muted small">{tx(monthly.hint)}</div>
          <div className="mn-group-label">{t('💚 আয়', '💚 INCOME')}</div>
          <div className="mn-income">
            <span className="grow">
              {t('স্টাইপেন্ড', 'Stipend')}
              <br />
              <Link to="/money/scholarship" className="small">
                {t('✏️ স্কলারশিপ পেজে বদলাও', '✏️ Change on the Scholarship page')}
              </Link>
            </span>
            <b>{stipend > 0 ? format(stipend, stipendCur) : '—'}</b>
          </div>
          <div className="mn-group-label">{t('💸 খরচ', '💸 COSTS')}</div>
          {monthly.lines.map(l => renderLine(monthly, l))}
          {renderAdd(monthly)}
          <Totals lines={monthly.lines} rates={rates} label={t('মোট খরচ', 'Total costs')} />
        </div>

        <div className="card stack-sm">
          <div className="section-title">{t('📊 মাসে বাকি', '📊 Left each month')}</div>
          {!monthlyHasData ? (
            <div className="muted">
              {t('স্টাইপেন্ড আর প্রতি মাসের খরচ দিলে এখানে হিসাব দেখাবে।', 'Enter your stipend and monthly costs to see the balance here.')}
            </div>
          ) : leftKrw === null ? (
            <div className="muted small">
              {t('⚠️ রেট লাগবে (কনভার্টারে নিজে রেট দাও)।', '⚠️ A rate is needed (enter a manual rate in Converter).')}
            </div>
          ) : (
            <div className={`mn-balance ${leftKrw >= 0 ? 'pos' : 'neg'}`}>
              <span className="mn-balance-main">{format(leftKrw, 'KRW')}</span>
              <span className="mn-balance-sub">
                {leftBdt === null ? t('৳ — (রেট লাগবে)', '৳ — (rate needed)') : `≈ ${format(leftBdt, 'BDT')}`}
              </span>
              <span className="small">
                {leftKrw >= 0
                  ? t('প্রতি মাসে জমে থাকবে', 'Saved each month')
                  : t('⚠️ খরচ স্টাইপেন্ডের চেয়ে বেশি', '⚠️ Costs are higher than the stipend')}
              </span>
            </div>
          )}
          {bars.length > 0 && (
            <div className="mn-bars" aria-label={t('প্রতি মাসের খরচ', 'Monthly costs')}>
              {bars.map(b => (
                <div key={b.id} className="mn-bar-row">
                  <div className="mn-bar-text">
                    <span>{tx(b.label)}</span>
                    <span className="muted">{format(b.krw, 'KRW')}</span>
                  </div>
                  <div className="mn-bar">
                    <div style={{ width: `${(b.krw / maxBar) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
