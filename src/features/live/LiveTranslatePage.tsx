import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../../components/PageHeader';
import SubtitleView, { type LiveLine } from '../../components/SubtitleView';
import { useToast } from '../../components/Toast';
import type { Transcript } from '../../data/types';
import { startLive } from '../../lib/liveListen';
import { useSettings } from '../../lib/settings';
import { speak, stopSpeaking } from '../../lib/speech';
import { translate } from '../../lib/translate';
import { useAddCard } from '../../lib/useAddCard';
import { t } from '../../lib/i18n';
import { useStored } from '../../lib/useStored';
import { isVoiceSupported, voiceErrorMessage } from '../../lib/voice';

const uid = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

export default function LiveTranslatePage() {
  const [settings, updateSettings] = useSettings();
  const [, setTranscripts] = useStored<Transcript[]>('kl.transcripts', []);
  const [lines, setLines] = useState<LiveLine[]>([]);
  const [interim, setInterim] = useState('');
  const [running, setRunning] = useState(false);
  const [error, setError] = useState('');
  const [showRules, setShowRules] = useState(false);
  const [toast, showToast] = useToast();
  const addCard = useAddCard();
  const stopRef = useRef<(() => void) | null>(null);
  const settingsRef = useRef(settings);
  settingsRef.current = settings;

  useEffect(() => () => stopRef.current?.(), []);

  const runTranslate = async (line: LiveLine) => {
    const lang = settingsRef.current.liveLang;
    setLines(ls => ls.map(l => (l.id === line.id ? { ...l, status: 'pending', lang } : l)));
    try {
      const tr = await translate(line.ko, lang);
      setLines(ls => ls.map(l => (l.id === line.id ? { ...l, translated: tr, status: 'done', lang } : l)));
      if (settingsRef.current.liveVoice) speak(tr, lang === 'bn' ? 'bn-BD' : 'en-US', 1);
    } catch {
      setLines(ls => ls.map(l => (l.id === line.id ? { ...l, status: 'error' } : l)));
    }
  };

  const onFinal = (ko: string) => {
    const line: LiveLine = {
      id: uid(),
      ko,
      translated: '',
      lang: settingsRef.current.liveLang,
      status: 'pending',
      time: new Date().toISOString(),
    };
    setLines(ls => [...ls, line]);
    runTranslate(line);
  };

  const start = () => {
    setError('');
    stopSpeaking();
    stopRef.current = startLive(setInterim, onFinal, msg => {
      setError(msg);
      // Mic er onumoti nai / mic pawa jayni → bondho (message bhasha onujayi bodlay, tai voiceErrorMessage er shathe milai)
      if (msg === voiceErrorMessage('not-allowed') || msg === voiceErrorMessage('audio-capture')) {
        stopRef.current = null;
        setRunning(false);
      }
    });
    setRunning(true);
  };

  const stop = () => {
    stopRef.current?.();
    stopRef.current = null;
    setRunning(false);
    setInterim('');
  };

  const saveTranscript = () => {
    const done = lines.filter(l => l.status === 'done');
    if (!done.length) return showToast(t('সেভ করার মতো কিছু নেই', 'Nothing to save'));
    const tr: Transcript = {
      id: uid(),
      date: new Date().toISOString(),
      lines: done.map(l => ({ ko: l.ko, translated: l.translated, lang: l.lang, time: l.time })),
    };
    setTranscripts(prev => [...prev, tr].slice(-20)); // shesh 20 ta
    showToast(t('💾 ট্রান্সক্রিপ্ট সেভ হয়েছে', '💾 Transcript saved'));
  };

  const onLineTap = (l: LiveLine) => {
    if (l.status !== 'done') return;
    showToast(
      addCard(l.ko, l.translated)
        ? t('📚 ফ্ল্যাশকার্ডে যোগ হয়েছে', '📚 Added to flashcards')
        : t('এই লাইন আগেই কার্ডে আছে', 'This line is already a card'),
    );
  };

  if (!isVoiceSupported()) {
    return (
      <>
        <PageHeader title={t('লাইভ অনুবাদক', 'Live Translator')} />
        <div className="page stack">
          <div className="notice error">
            {t('এই ব্রাউজারে লাইভ কথা চেনার সুবিধা নেই। Android ফোনে ', 'This browser has no live speech recognition. Open the website in ')}
            <b>Chrome</b>
            {t(' দিয়ে ওয়েবসাইটটা খোলো।', ' on an Android phone.')}
          </div>
          <Link to="/live/transcripts" className="btn btn-ghost">
            {t('💾 সেভ করা ট্রান্সক্রিপ্ট', '💾 Saved transcripts')}
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <PageHeader
        title={t('লাইভ অনুবাদক', 'Live Translator')}
        right={
          <div className="hero-seg seg" role="group" aria-label={t('অনুবাদের ভাষা', 'Translate into')}>
            <button className={settings.liveLang === 'en' ? 'active' : ''} aria-pressed={settings.liveLang === 'en'} onClick={() => updateSettings({ liveLang: 'en' })}>
              EN
            </button>
            <button className={settings.liveLang === 'bn' ? 'active' : ''} aria-pressed={settings.liveLang === 'bn'} onClick={() => updateSettings({ liveLang: 'bn' })}>
              BN
            </button>
          </div>
        }
      />
      <div className="page live-page">
        <div className="live-rules">
          <button className="rules-toggle" onClick={() => setShowRules(s => !s)} aria-expanded={showRules}>
            {showRules ? '▼' : '▶'} {t('আগে জিজ্ঞেস করো: “আমি অনুবাদ অ্যাপ ব্যবহার করি, সমস্যা আছে?”', 'Ask first: “I use a translator app, is that okay?”')}
          </button>
          {showRules && (
            <div className="stack-sm live-rules-body">
              <div>{t('🇰🇷 “번역 앱을 써도 될까요?” (অনুবাদ অ্যাপ ব্যবহার করতে পারি?)', '🇰🇷 “번역 앱을 써도 될까요?” (May I use a translation app?)')}</div>
              <div>
                {t(
                  '🔒 অডিও রেকর্ড হয় না, শুধু লেখা। ট্রান্সক্রিপ্ট শুধু তোমার ব্রাউজারে থাকে।',
                  '🔒 No audio is recorded, only text. Transcripts stay in your browser only.',
                )}
              </div>
              <div>{t('🙅 নিজের কথোপকথন ছাড়া অন্যের কথা লিখে নেবে না।', "🙅 Don't transcribe other people's conversations, only your own.")}</div>
              <div>
                {t(
                  '⏱️ ১–৩ সেকেন্ড দেরি হয়। একজন স্পষ্ট বললে ভালো কাজ করে; হইচইয়ের জায়গায়/আঞ্চলিক ভাষায় ভুল বেশি।',
                  '⏱️ 1–3 second delay. Works best with one clear speaker; more mistakes in noisy places or with dialects.',
                )}
              </div>
              <div>
                {t(
                  '🎧 ভয়েস চালু করলে ইয়ারফোন ব্যবহার করো, না হলে মাইক নিজের অনুবাদ আবার শুনে ফেলবে।',
                  '🎧 Use earphones when voice is ON, or the mic will pick up its own translation.',
                )}
              </div>
            </div>
          )}
        </div>

        <div className="live-split">
          <div className="live-conv">
            <div className="live-conv-head">
              <span className="section-title">{t('কথোপকথন', 'Conversation')}</span>
              {lines.length > 0 && !running && (
                <button className="btn btn-sm btn-ghost" onClick={() => setLines([])}>
                  {t('মুছে ফেলো', 'Clear')}
                </button>
              )}
            </div>
            <SubtitleView lines={lines} interim={interim} onLineTap={onLineTap} onRetry={runTranslate} />
            {error && <div className="notice error small">{error}</div>}
          </div>

          <div className="live-side">
            {running ? (
              <button className="live-rec rec stop" onClick={stop}>
                ■ STOP
              </button>
            ) : (
              <button className="live-rec rec" onClick={start}>
                ● START
              </button>
            )}
            <div className="live-two">
              <button className={`btn btn-ghost live-voice ${settings.liveVoice ? 'on' : ''}`} onClick={() => updateSettings({ liveVoice: !settings.liveVoice })} aria-pressed={settings.liveVoice}>
                {t('হেডফোনে শোনো', 'Hear on headphones')} · {settings.liveVoice ? 'ON' : 'OFF'}
              </button>
              <button className="btn bg-mint live-save" onClick={saveTranscript} title={t('ট্রান্সক্রিপ্ট সেভ', 'Save transcript')} aria-label={t('ট্রান্সক্রিপ্ট সেভ', 'Save transcript')}>
                {t('সেভ করো', 'Save')}
              </button>
            </div>
            <Link to="/live/transcripts" className="live-link bg-sky">
              <span>{t('সেভ করা ট্রান্সক্রিপ্ট', 'Saved transcripts')}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
      {toast}
    </>
  );
}
