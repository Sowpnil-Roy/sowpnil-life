import { useState } from 'react';
import PageHeader from '../../components/PageHeader';
import { ZoneClock } from '../../components/WorldClock';
import { t } from '../../lib/i18n';
import { useSettings } from '../../lib/settings';
import {
  CALL_FROM,
  CALL_TO,
  convertTime,
  dayShiftLabel,
  formatClock,
  formatDiff,
  isCallTime,
  krAheadMinutes,
  partsIn,
  useNow,
  zoneIn,
  zoneOf,
  zoneName,
  type ZoneId,
} from '../../lib/timezone';

const pad = (n: number) => String(n).padStart(2, '0');

/** Bangladesh ⇄ Korea: duto ghori, phone korar shomoy, ar shomoy converter. */
export default function TimePage() {
  const [s, update] = useSettings();
  const now = useNow(1000);
  const ahead = krAheadMinutes(now);
  const bd = partsIn('bd', now);

  // Converter: kon desh theke → kon desh e
  const [from, setFrom] = useState<ZoneId>('kr');
  const to: ZoneId = from === 'kr' ? 'bd' : 'kr';
  const [input, setInput] = useState(() => {
    const p = partsIn('kr', now);
    return `${pad(p.h)}:${pad(p.m)}`;
  });
  const result = convertTime(input, from, to, now);

  const swap = () => {
    // ultano: ekhonkar fol ta-i notun input
    if (result) setInput(`${pad(result.h)}:${pad(result.m)}`);
    setFrom(to);
  };
  const setNow = () => {
    const p = partsIn(from, new Date());
    setInput(`${pad(p.h)}:${pad(p.m)}`);
  };

  // Bari te phone korar bhalo shomoy (Bangladesh shokal 8 – rat 10) → Korea r shomoy e
  const callFrom = convertTime(`${pad(CALL_FROM)}:00`, 'bd', 'kr', now);
  const callTo = convertTime(`${pad(CALL_TO)}:00`, 'bd', 'kr', now);
  const canCall = isCallTime(bd.h);
  const bdNow = formatClock(bd.h, bd.m, s.clock24);
  const pastMidnight = callTo && callTo.dayShift > 0 ? t(' (মাঝরাত পেরিয়ে)', ' (past midnight)') : '';

  return (
    <>
      <PageHeader title={t('বাংলাদেশ ⇄ কোরিয়া সময়', 'Bangladesh ⇄ Korea time')} />
      <div className="page time-page">
        <div className="tz-clocks">
          <div className="tz-clock-card bg-white">
            <ZoneClock z="bd" now={now} big />
          </div>
          <span className="tz-diff-pill tz-diff">
            <b>{t(`+${formatDiff(ahead)} →`, `+${formatDiff(ahead)} →`)}</b>
          </span>
          <div className="tz-clock-card bg-sky">
            <ZoneClock z="kr" now={now} big />
          </div>
        </div>

        <div className="tz-cards">
          <div className={`tz-card bg-mint tz-call ${canCall ? 'ok' : 'late'}`}>
            <h2 className="card-title">{t('বাড়িতে ফোন', 'Calling home')}</h2>
            <span className="tz-call-now">
              {canCall
                ? t('এখন ফোন করার ভালো সময়।', 'Now is a good time to call.')
                : t('বাংলাদেশে এখন অনেক রাত/ভোর — পরে ফোন করো।', 'It is late night/early morning in Bangladesh — call later.')}
            </span>
            <span className="tz-call-hint">
              {t(`বাংলাদেশে এখন ${bdNow}।`, `It is ${bdNow} in Bangladesh.`)}{' '}
              {callFrom && callTo
                ? t(
                    `ভালো সময়: বাংলাদেশে ${formatClock(CALL_FROM, 0, s.clock24)} থেকে ${formatClock(CALL_TO, 0, s.clock24)}। কোরিয়ার ঘড়িতে ${formatClock(callFrom.h, callFrom.m, s.clock24)} থেকে ${formatClock(callTo.h, callTo.m, s.clock24)}${pastMidnight}।`,
                    `Best time: ${formatClock(CALL_FROM, 0, s.clock24)} to ${formatClock(CALL_TO, 0, s.clock24)} in Bangladesh. On a Korean clock that is ${formatClock(callFrom.h, callFrom.m, s.clock24)} to ${formatClock(callTo.h, callTo.m, s.clock24)}${pastMidnight}.`,
                  )
                : null}
            </span>
          </div>

          <div className="tz-card bg-white tz-conv">
            <h2 className="card-title">{t('সময় বদলাও', 'Convert a time')}</h2>
            <div className="tz-conv-row">
              <label className="field grow">
                <span className="field-label">{t(`${zoneOf(from)} সময়`, `Time in ${zoneName(from)}`)}</span>
                <input type="time" value={input} onChange={e => setInput(e.target.value)} className="tz-input" />
              </label>
              <button className="icon-btn tz-swap" onClick={swap} aria-label={t('দেশ উল্টাও', 'Swap countries')} title={t('দেশ উল্টাও', 'Swap countries')}>
                ⇅
              </button>
            </div>
            <div className="tz-result" aria-live="polite">
              {result ? (
                <>
                  <span className="tz-result-label">{t(`${zoneIn(to)} তখন`, `In ${zoneName(to)} it is`)}</span>{' '}
                  <b className="tz-result-time">{formatClock(result.h, result.m, s.clock24)}</b>
                  <span className="tz-result-sep"> · </span>
                  <span className={`tz-day badge${result.dayShift ? ' warn' : ''}`}>{dayShiftLabel(result.dayShift)}</span>
                </>
              ) : (
                <span className="muted small">{t('একটা সময় লেখো', 'Enter a time')}</span>
              )}
            </div>
            <button className="btn btn-ghost tz-now" onClick={setNow}>
              {t('এখনকার সময় ব্যবহার করো', 'Use the current time')}
            </button>
          </div>

          <div className="tz-card bg-lilac tz-format">
            <h2 className="card-title">{t('ঘড়ির ফরম্যাট', 'Clock format')}</h2>
            <div className="tabs" role="radiogroup" aria-label={t('ঘড়ির ফরম্যাট', 'Clock format')}>
              <button role="radio" aria-checked={!s.clock24} className={!s.clock24 ? 'active' : ''} onClick={() => update({ clock24: false })}>
                {t('১২ ঘণ্টা', '12-hour')}
              </button>
              <button role="radio" aria-checked={s.clock24} className={s.clock24 ? 'active' : ''} onClick={() => update({ clock24: true })}>
                {t('২৪ ঘণ্টা', '24-hour')}
              </button>
            </div>
            <label className="check-item">
              <input type="checkbox" checked={s.showClock} onChange={e => update({ showClock: e.target.checked })} />
              <span>{t('হোম পেজে দুই ঘড়ি দেখাও', 'Show both clocks on the Home page')}</span>
            </label>
          </div>
        </div>
      </div>
    </>
  );
}
