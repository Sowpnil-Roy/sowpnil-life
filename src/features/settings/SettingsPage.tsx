import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import LangToggle from '../../components/LangToggle';
import PageHeader from '../../components/PageHeader';
import { t } from '../../lib/i18n';
import { exportBackup, importBackup, resetAll } from '../../lib/backup';
import { useSettings, type Settings } from '../../lib/settings';
import { hasVoice, isSpeechSupported, speak } from '../../lib/speech';
import { isVoiceSupported } from '../../lib/voice';

const FONT: { id: Settings['fontSize']; label: string }[] = [
  { id: 'sm', label: 'A-' },
  { id: 'md', label: 'A' },
  { id: 'lg', label: 'A+' },
];

const themes = (): { id: Settings['theme']; label: string }[] => [
  { id: 'auto', label: t('অটো', 'Auto') },
  { id: 'light', label: t('লাইট', 'Light') },
  { id: 'dark', label: t('ডার্ক', 'Dark') },
];

export default function SettingsPage() {
  const [s, update] = useSettings();
  const fileRef = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState('');

  const checks = [
    { ok: isSpeechSupported(), label: t('স্পিচ (টেক্সট থেকে কথা)', 'Speech (text-to-speech)') },
    { ok: hasVoice('ko-KR'), label: t('কোরিয়ান ভয়েস ইনস্টল করা', 'Korean voice installed') },
    { ok: isVoiceSupported(), label: t('ভয়েস রিকগনিশন', 'Voice recognition') },
    { ok: window.isSecureContext, label: t('HTTPS (মাইকের জন্য লাগে)', 'HTTPS (needed for the mic)') },
  ];

  const onImport = async (file?: File) => {
    if (!file) return;
    if (!confirm(t('ব্যাকআপ ইমপোর্ট করলে এখনকার অগ্রগতি বদলে যাবে। চালিয়ে যাবে?', 'Importing a backup will replace your current progress. Continue?'))) return;
    try {
      await importBackup(file);
    } catch {
      setMsg(t('ব্যাকআপ ফাইলটা ঠিক না।', 'That backup file is not valid.'));
    }
  };

  return (
    <>
      <PageHeader title={t('সেটিংস + ব্যাকআপ', 'Settings + Backup')} back />
      <div className="page">
        <div className="set-grid">
          <div className="card set-card lang-card bg-butter tilt-l">
            {/* i18n-ok: dui bhashatei */}
            <div className="section-title">ভাষা · Language</div>
            <LangToggle wide />
            <p className="set-note">{t('পুরো অ্যাপ বাংলায় দেখাবে। কোরিয়ান শব্দ আর উচ্চারণ একই থাকবে।', 'The whole app will be shown in English. Korean words and pronunciation stay the same.')}</p>
          </div>

          <div className="card set-card">
            <div className="section-title">{t('তুমি', 'You')}</div>
            <label className="field">
              <span className="field-label">{t('নাম (টেমপ্লেটে আপনা-আপনি বসবে)', 'Name (filled into templates automatically)')}</span>
              <input value={s.name} onChange={e => update({ name: e.target.value })} placeholder={t('라힘 / রহিম', '라힘 / Rahim')} />
            </label>
            <label className="field">
              <span className="field-label">{t('কোরিয়ায় পৌঁছানোর তারিখ (ARC ডেডলাইনের জন্য)', 'Korea arrival date (for the ARC deadline)')}</span>
              <input type="date" value={s.arrivalDate} onChange={e => e.target.value && update({ arrivalDate: e.target.value })} />
            </label>
          </div>

          <div className="card set-card clock-card bg-sky tilt-r">
            <div className="section-title">{t('ঘড়ি: বাংলাদেশ ⇄ কোরিয়া', 'Clock: Bangladesh ⇄ Korea')}</div>
            <div className="tabs" role="radiogroup" aria-label={t('ঘড়ির ধরন', 'Clock format')}>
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
            <Link to="/time" className="ul-link">
              {t('সময়ের পেজ খোলো (কনভার্টার) →', 'Open the time page (converter) →')}
            </Link>
          </div>

          <div className="card set-card">
            <div className="section-title">{t('কথার গতি', 'Speech speed')}</div>
            <input
              type="range"
              min={0.5}
              max={1.2}
              step={0.05}
              value={s.speechRate}
              onChange={e => update({ speechRate: Number(e.target.value) })}
              aria-label={t('কথার গতি', 'Speech speed')}
            />
            <div className="set-rate-row">
              <span className="set-rate">{s.speechRate.toFixed(2)}×</span>
              <button className="btn btn-primary set-test" onClick={() => speak('안녕하세요. 만나서 반갑습니다.')}>
                {t('শুনে দেখো', 'Test')}: 안녕하세요
              </button>
            </div>
          </div>

          <div className="card set-card">
            <div className="section-title">{t('লেখার সাইজ', 'Text size')}</div>
            <div className="tabs">
              {FONT.map(f => (
                <button key={f.id} className={s.fontSize === f.id ? 'active' : ''} onClick={() => update({ fontSize: f.id })}>
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="card set-card bg-pink tilt-r">
            <div className="section-title">{t('থিম', 'Theme')}</div>
            <div className="tabs">
              {themes().map(th => (
                <button key={th.id} className={s.theme === th.id ? 'active' : ''} onClick={() => update({ theme: th.id })}>
                  {th.label}
                </button>
              ))}
            </div>
          </div>

          <div className="card set-card">
            <div className="section-title">{t('লাইভ অনুবাদক: অনুবাদ হবে', 'Live Translator: translate into')}</div>
            <div className="tabs">
              <button className={s.liveLang === 'en' ? 'active' : ''} onClick={() => update({ liveLang: 'en' })}>
                English
              </button>
              <button className={s.liveLang === 'bn' ? 'active' : ''} onClick={() => update({ liveLang: 'bn' })}>
                {t('বাংলা', 'Bangla')}
              </button>
            </div>
            <label className="check-item">
              <input type="checkbox" checked={s.liveVoice} onChange={e => update({ liveVoice: e.target.checked })} />
              <span>{t('অনুবাদ জোরে পড়ে শোনাও (হেডফোন লাগবে)', 'Read translations aloud (headphones needed)')}</span>
            </label>
          </div>

          <div className="card set-card bg-mint tilt-l">
            <div className="section-title">{t('ব্যাকআপ', 'Backup')}</div>
            <p className="set-note">
              {t(
                'অগ্রগতি শুধু এই ব্রাউজারে থাকে। ফোন বদলালে বা ব্রাউজার ডেটা মুছলে সব চলে যাবে, তাই মাঝে মাঝে এক্সপোর্ট করো।',
                'Progress is stored only in this browser. Changing phones or clearing browser data will erase it, so export now and then.',
              )}
            </p>
            <div className="set-btns">
              <button className="btn btn-success" onClick={exportBackup}>
                {t('এক্সপোর্ট', 'Export')}
              </button>
              <button className="btn btn-ghost set-import" onClick={() => fileRef.current?.click()}>
                {t('ইমপোর্ট', 'Import')}
              </button>
            </div>
            <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={e => onImport(e.target.files?.[0])} />
            {msg && <div className="notice error small">{msg}</div>}
          </div>

          <div className="card set-card">
            <div className="section-title">{t('এই ব্রাউজারে কী চলে', 'What works in this browser')}</div>
            {checks.map(c => (
              <div key={c.label} className={`set-check ${c.ok ? 'ok' : 'no'}`}>
                <span>{c.label}</span>
                <b>{c.ok ? t('চলছে ✓', 'Works ✓') : t('চলছে না ✗', 'Not available ✗')}</b>
              </div>
            ))}
            <p className="set-note">
              {t(
                'কোরিয়ান ভয়েস নেই? Android → Settings → Text-to-speech → Google → কোরিয়ান ভয়েস ডাউনলোড করো।',
                'No Korean voice? Android → Settings → Text-to-speech → Google → download the Korean voice.',
              )}
            </p>
          </div>
        </div>

        <button
          className="btn btn-danger set-reset"
          onClick={() =>
            confirm(t('সব অগ্রগতি (প্রিয়, কার্ড, পরিকল্পনা, সেভ করা কথা) মুছে যাবে। সত্যি?', 'All progress (favorites, cards, plan, transcripts) will be erased. Are you sure?')) &&
            resetAll()
          }
        >
          {t('সব অগ্রগতি রিসেট করো', 'Reset all progress')}
        </button>
      </div>
    </>
  );
}
