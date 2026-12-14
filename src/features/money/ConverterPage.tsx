import { useState } from 'react';
import { Link } from 'react-router-dom';
import MoneyInput from '../../components/MoneyInput';
import PageHeader from '../../components/PageHeader';
import SpeakButton from '../../components/SpeakButton';
import { currencies, wonNotes } from '../../data/money';
import type { Currency } from '../../data/types';
import { convert, format, MANUAL_RATES_KEY, useRates, type ManualRates } from '../../lib/currency';
import { localDate } from '../../lib/date';
import { t } from '../../lib/i18n';
import { romanize } from '../../lib/hangul';
import { groupDigits, MONEY_KEYS, parseAmount } from '../../lib/money';
import { wonReading } from '../../lib/numbers';
import { useStored } from '../../lib/useStored';

interface ConverterState {
  amount: number;
  from: Currency;
  to: Currency;
}

// label render er shomoy t() diye (bhasha bodlale notun lekha)
const sourceLabel = () => ({
  live: t('🟢 লাইভ', '🟢 live'),
  cache: t('🟡 আগের রেট (অফলাইন)', '🟡 cached (offline)'),
  manual: t('✍️ নিজে দেওয়া', '✍️ manual'),
});

export default function ConverterPage() {
  const { rates, loading, refresh } = useRates();
  const [st, setSt] = useStored<ConverterState>(MONEY_KEYS.converter, { amount: 0, from: 'KRW', to: 'BDT' });
  const [manual, setManual] = useStored<ManualRates>(MANUAL_RATES_KEY, {});
  const [mKrw, setMKrw] = useState(() => (manual.KRW ? groupDigits(String(manual.KRW)) : ''));
  const [mBdt, setMBdt] = useState(() => (manual.BDT ? groupDigits(String(manual.BDT)) : ''));

  const result = rates ? convert(st.amount, st.from, st.to, rates) : null;

  const saveManual = () => {
    const KRW = parseAmount(mKrw);
    const BDT = parseAmount(mBdt);
    const next: ManualRates = { updated: new Date().toISOString() };
    if (KRW) next.KRW = KRW;
    if (BDT) next.BDT = BDT;
    setManual(KRW || BDT ? next : {});
  };
  const clearManual = () => {
    setManual({});
    setMKrw('');
    setMBdt('');
  };

  return (
    <>
      <PageHeader title={t('💱 কনভার্টার', '💱 Converter')} back />
      <div className="page stack">
        <Link to="/money" className="btn btn-sm btn-ghost mn-back">
          {t('← টাকা ও সেটআপ', '← Money & Setup')}
        </Link>

        <div className="card stack-sm">
          <MoneyInput
            label={t('পরিমাণ (যে মুদ্রা থেকে)', 'Amount (from)')}
            amount={st.amount}
            currency={st.from}
            onChange={(amount, from) => setSt(prev => ({ ...prev, amount, from }))}
          />
          <div className="mn-swap-row">
            <button
              type="button"
              className="icon-btn"
              onClick={() => setSt(prev => ({ ...prev, from: prev.to, to: prev.from }))}
              aria-label={t('উল্টো করো', 'Swap')}
              title={t('উল্টো করো', 'Swap')}
            >
              ⇅
            </button>
            <label className="field grow">
              <span className="field-label">{t('যে মুদ্রায়', 'To')}</span>
              <select value={st.to} onChange={e => setSt(prev => ({ ...prev, to: e.target.value as Currency }))}>
                {currencies.map(c => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="mn-result" aria-live="polite">
            {result === null ? '—' : format(result, st.to)}
          </div>
          {st.amount > 0 && result !== null && (
            <div className="muted small center">
              {format(st.amount, st.from)} = {format(result, st.to)}
            </div>
          )}
        </div>

        <div className="card stack-sm">
          {rates ? (
            <div className="small">
              1 USD = <b>{format(rates.KRW, 'KRW')}</b> = <b>{format(rates.BDT, 'BDT')}</b>
              <br />
              <span className="muted">
                {rates.updated ? t(`আপডেট ${localDate(new Date(rates.updated))} · `, `updated ${localDate(new Date(rates.updated))} · `) : ''}
                {sourceLabel()[rates.source]}
              </span>
            </div>
          ) : (
            <div className="notice error small">
              {t(
                '⚠️ রেট পাওয়া যায়নি (ইন্টারনেট নেই?)। নিচে "⚙️ রেট নিজে দাও" থেকে রেট দাও।',
                '⚠️ Could not get the rate (no internet?). Enter one under "⚙️ Set the rate yourself" below.',
              )}
            </div>
          )}
          <div className="row">
            <button type="button" className="btn btn-ghost mn-refresh" onClick={() => void refresh(true)} disabled={loading}>
              {loading ? t('⏳ আনা হচ্ছে...', '⏳ Loading...') : t('🔄 রেট আপডেট', '🔄 Update rate')}
            </button>
            <span className="muted small grow">
              {t('ব্যাংক/মানি চেঞ্জারের রেট একটু আলাদা হয়; এটা শুধু ধারণা।', 'Bank/money changer rates differ a little; this is just an estimate.')}
            </span>
          </div>
          <a className="muted small mn-attr" href="https://www.exchangerate-api.com" target="_blank" rel="noopener noreferrer">
            Rates By Exchange Rate API ↗
          </a>
        </div>

        <div>
          <div className="section-title">{t('⚡ দ্রুত: ওন → টাকা', '⚡ Quick: won → taka')}</div>
          <div className="chips wrap">
            {wonNotes.map(n => (
              <button
                key={n}
                type="button"
                className={`chip mn-chip ${st.amount === n && st.from === 'KRW' && st.to === 'BDT' ? 'active' : ''}`}
                onClick={() => setSt({ amount: n, from: 'KRW', to: 'BDT' })}
              >
                {format(n, 'KRW')}
              </button>
            ))}
          </div>
        </div>

        <div className="card stack-sm">
          <div className="section-title">{t('💴 কোরিয়ান টাকা চেনা', '💴 Know Korean money')}</div>
          <p className="muted small mn-note">
            {t(
              'কোরিয়ায় এই নোটগুলো বেশি দেখবে। দোকানে দাম শুনে বুঝতে কোরিয়ানে বলা শেখো।',
              "You'll see these notes most in Korea. Learn how they're said in Korean to understand prices in shops.",
            )}
          </p>
          {wonNotes.map(n => {
            const ko = wonReading(n);
            return (
              <div key={n} className="ac-word mn-note-row">
                <span className="grow">
                  <b>{format(n, 'KRW')}</b>
                  {rates && <span className="muted small"> ≈ {format(convert(n, 'KRW', 'BDT', rates), 'BDT')}</span>}
                  <br />
                  <span className="ko-inline big" lang="ko">
                    {ko}
                  </span>{' '}
                  <span className="rom">{romanize(ko)}</span>
                </span>
                <SpeakButton text={ko} />
              </div>
            );
          })}
        </div>

        <details className="card">
          <summary>
            <b>{t('⚙️ রেট নিজে দাও', '⚙️ Set the rate yourself')}</b>
            {rates?.source === 'manual' && <span className="badge ok">{t('নিজের রেট চালু', 'manual on')}</span>}
          </summary>
          <div className="stack-sm">
            <p className="muted small mn-note">
              {t(
                'ব্যাংকের রেট জানা থাকলে এখানে দাও; লাইভ রেটের বদলে এটা ব্যবহার হবে।',
                "If you know your bank's rate, enter it here; it will be used instead of the live rate.",
              )}
            </p>
            <label className="field">
              <span className="field-label">{t('1 USD = কত KRW', '1 USD = how many KRW')}</span>
              <input type="text" inputMode="decimal" value={mKrw} onChange={e => setMKrw(groupDigits(e.target.value))} placeholder="KRW" />
            </label>
            <label className="field">
              <span className="field-label">{t('1 USD = কত BDT', '1 USD = how many BDT')}</span>
              <input type="text" inputMode="decimal" value={mBdt} onChange={e => setMBdt(groupDigits(e.target.value))} placeholder="BDT" />
            </label>
            <div className="row two">
              <button type="button" className="btn btn-primary" onClick={saveManual} disabled={!parseAmount(mKrw) && !parseAmount(mBdt)}>
                {t('💾 সেভ করো', '💾 Save')}
              </button>
              <button type="button" className="btn btn-ghost" onClick={clearManual} disabled={!manual.KRW && !manual.BDT}>
                {t('↩️ লাইভ রেটে ফেরো', '↩️ Back to live rate')}
              </button>
            </div>
          </div>
        </details>
      </div>
    </>
  );
}
