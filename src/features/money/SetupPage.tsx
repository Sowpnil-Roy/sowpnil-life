import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../../components/PageHeader';
import ShowToKoreanModal from '../../components/ShowToKoreanModal';
import SpeakButton from '../../components/SpeakButton';
import { moneyDisclaimer, setupPhases } from '../../data/money';
import type { SetupStep } from '../../data/types';
import { t, tx } from '../../lib/i18n';
import { arcDeadline, MONEY_KEYS, stepsOf, useSetupProgress, type TickMap } from '../../lib/money';
import { useSettings } from '../../lib/settings';
import { noEmoji } from '../../lib/pageMeta';
import { useStored } from '../../lib/useStored';

function StepLink({ link }: { link: NonNullable<SetupStep['link']> }) {
  return link.url.startsWith('/') ? (
    <Link to={link.url} className="btn btn-sm btn-ghost mn-step-link">
      {tx(link.label)} →
    </Link>
  ) : (
    <a href={link.url} className="btn btn-sm btn-ghost mn-step-link" target="_blank" rel="noopener noreferrer">
      {tx(link.label)} ↗
    </a>
  );
}

export default function SetupPage() {
  const [settings] = useSettings();
  const [ticks, setTicks] = useStored<TickMap>(MONEY_KEYS.setup, {});
  const [arrival, setArrival] = useStored<string>(MONEY_KEYS.arrivalDate, '');
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const [showKo, setShowKo] = useState<{ ko: string; sub?: string } | null>(null);
  const progress = useSetupProgress();

  const toggle = (id: string) => setTicks(prev => ({ ...prev, [id]: !prev[id] }));
  const arc = arcDeadline(arrival);
  const days = (n: number) => (n === 1 ? 'day' : 'days');

  const PHASE_BG = ['var(--pink)', 'var(--sky)', 'var(--butter)', 'var(--coral)', 'var(--mint)'];
  const goPhase = (id: string) => document.getElementById(`phase-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <>
      <Link to="/money" className="ul-link mn-back">
        {t('← টাকা ও সেটআপ', '← Money & Setup')}
      </Link>
      <PageHeader
        title={t('পৌঁছানোর পর সেটআপ', 'Arrival Setup')}
        glyphTone="mint"
        badge={`${progress.done}/${progress.total} · ${progress.total ? Math.round((progress.done / progress.total) * 100) : 0}%`}
        desc={t(
          `বাংলাদেশ থেকে শুরু করে ARC পাওয়ার পর পর্যন্ত — ${progress.total}টা কাজ, ${setupPhases.length} ধাপে।`,
          `From Bangladesh until after you get your ARC — ${progress.total} tasks in ${setupPhases.length} stages.`,
        )}
      />
      <div className="page">
        <div className="split mn-split">
          <div className="side">
            <div className="card mn-arrival bg-accent tilt-r">
              <label className="field">
                <span className="field-label mn-arrival-label">{t('কোরিয়ায় পৌঁছানোর তারিখ', 'Arrival date in Korea')}</span>
                <input type="date" className="mn-arrival-input" value={arrival} onChange={e => setArrival(e.target.value)} />
              </label>
              {!arrival && settings.arrivalDate && (
                <button type="button" className="btn btn-sm btn-ghost mn-use-settings" onClick={() => setArrival(settings.arrivalDate)}>
                  {t(`সেটিংসের তারিখ (${settings.arrivalDate}) ব্যবহার করো`, `Use the date from Settings (${settings.arrivalDate})`)}
                </button>
              )}
              {arc &&
                (ticks['c-arc'] ? (
                  <div className="notice ok small">
                    {t(`ARC হয়ে গেছে! শেষ তারিখ ছিল ${arc.deadline}।`, `ARC done! The deadline was ${arc.deadline}.`)}
                  </div>
                ) : (
                  <div className="mn-arc-badge">
                    {t(`ARC-এর শেষ তারিখ: ${arc.deadline}`, `ARC deadline: ${arc.deadline}`)} ·{' '}
                    {arc.daysLeft >= 0
                      ? t(`${arc.daysLeft} দিন বাকি`, `${arc.daysLeft} ${days(arc.daysLeft)} left`)
                      : t(`${Math.abs(arc.daysLeft)} দিন আগে পার হয়ে গেছে!`, `${Math.abs(arc.daysLeft)} ${days(Math.abs(arc.daysLeft))} overdue!`)}
                  </div>
                ))}
              <div className="mn-arrival-note">
                {arc
                  ? t('এই তারিখ থেকে ARC-এর 90 দিনের ডেডলাইন গোনা হয়।', 'Your 90-day ARC deadline is counted from this date.')
                  : t('তারিখ দিলে ARC-এর 90 দিনের শেষ তারিখ দেখাবে।', 'Enter the date to see your 90-day ARC deadline.')}
              </div>
            </div>

            <div className="card mn-phase-nav">
              <div className="section-title">{t('ধাপ', 'Stages')}</div>
              <div className="mn-phase-mini">
                {progress.byPhase.map(p => (
                  <button key={p.id} type="button" className={`mn-phase-row ${p.done === p.total ? 'ok' : ''}`} onClick={() => goPhase(p.id)}>
                    <span>{noEmoji(tx(p.title))}</span>
                    <span>
                      {p.done}/{p.total}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="main">
        {setupPhases.map(phase => {
          const steps = stepsOf(phase.id);
          const pp = progress.byPhase.find(p => p.id === phase.id)!;
          return (
            <section key={phase.id} id={`phase-${phase.id}`} className="mn-phase" style={{ background: PHASE_BG[setupPhases.indexOf(phase) % PHASE_BG.length] }}>
              <div className="mn-phase-head">
                <span className="grow">
                  <span className="section-title">{noEmoji(tx(phase.title))}</span>
                  <br />
                  <span className="muted small">{tx(phase.hint)}</span>
                </span>
                <span className={`mn-phase-count ${pp.done === pp.total ? 'ok' : ''}`}>
                  {pp.done === pp.total ? '✓' : ''} {pp.done}/{pp.total}
                </span>
              </div>
              {steps.map(s => {
                const isOpen = !!open[s.id];
                const done = !!ticks[s.id];
                return (
                  <div key={s.id} className={`mn-step ${done ? 'done' : ''}`}>
                    <div className="mn-step-head">
                      <label className={`check-item grow ${done ? 'done' : ''}`}>
                        <input type="checkbox" checked={done} onChange={() => toggle(s.id)} />
                        <span>{tx(s.title)}</span>
                      </label>
                      <button
                        type="button"
                        className="icon-btn mn-expand"
                        onClick={() => setOpen(o => ({ ...o, [s.id]: !o[s.id] }))}
                        aria-expanded={isOpen}
                        aria-label={isOpen ? t('বন্ধ করো', 'Hide details') : t('বিস্তারিত দেখো', 'Show details')}
                      >
                        {isOpen ? '▴' : '▾'}
                      </button>
                    </div>
                    {isOpen && (
                      <div className="mn-step-body">
                        <div className="small">{tx(s.detail)}</div>
                        {s.docs && (
                          <div>
                            <div className="field-label">{t('সাথে নাও', 'Bring')}</div>
                            <div className="chips wrap">
                              {s.docs.map(d => (
                                <span key={d} className="chip small mn-doc">
                                  {tx(d)}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                        {s.ko && (
                          <div className="ac-word mn-phrase">
                            <span className="grow">
                              <span className="ko" lang="ko">
                                {s.ko}
                              </span>
                              {s.rom && <div className="rom">{s.rom}</div>}
                              {s.bn && <div className="small">{tx(s.bn)}</div>}
                            </span>
                            <span className="mn-phrase-btns">
                              <SpeakButton text={s.ko} />
                              <button
                                type="button"
                                className="icon-btn"
                                onClick={() => setShowKo({ ko: s.ko!, sub: tx(s.bn) })}
                                aria-label={t('কোরিয়ানকে দেখাও', 'Show to a Korean')}
                                title={t('কোরিয়ানকে দেখাও', 'Show to a Korean')}
                              >
                                <span className="btn-label">{t('বড় করে', 'Show big')}</span>
                              </button>
                            </span>
                          </div>
                        )}
                        {s.link && <StepLink link={s.link} />}
                      </div>
                    )}
                  </div>
                );
              })}
            </section>
          );
        })}

          </div>
        </div>

        <div className="notice mn-disclaimer">
          {noEmoji(tx(moneyDisclaimer))} {t('ডর্ম বা এলাকাভেদে নিয়ম আলাদা হতে পারে।', 'Rules can differ by dorm or area.')}
        </div>
      </div>
      <ShowToKoreanModal ko={showKo?.ko ?? null} sub={showKo?.sub} onClose={() => setShowKo(null)} />
    </>
  );
}
