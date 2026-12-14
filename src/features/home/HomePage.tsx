import { Link } from 'react-router-dom';
import PhraseCard from '../../components/PhraseCard';
import ProgressBar from '../../components/ProgressBar';
import WorldClock from '../../components/WorldClock';
import { allPhrases } from '../../data/phrases';
import type { SrsState, VocabCard } from '../../data/types';
import { useAcademicProgress } from '../../lib/academic';
import { format, useRates } from '../../lib/currency';
import { localDate } from '../../lib/date';
import { t, tx } from '../../lib/i18n';
import { useMonthlyBalance, useSetupProgress } from '../../lib/money';
import { planStats, usePlanNotes } from '../../lib/plan';
import { useSettings } from '../../lib/settings';
import { allCards, isDue } from '../../lib/srs';
import { useMedia } from '../../lib/useMedia';
import { useStored } from '../../lib/useStored';

// Design er quick tile: Korean akkhor + rong (label render er shomoy t() diye)
type Tile = { to: string; glyph: string; label: string; tone: string; only?: 'desk' | 'phone' };
const tiles = (): Tile[] => [
  { to: '/hangul', glyph: '가', label: t('হাঙ্গুল', 'Hangul'), tone: 'white', only: 'desk' },
  { to: '/phrases', glyph: '문', label: t('বাক্য', 'Phrases'), tone: 'butter', only: 'desk' },
  { to: '/practice', glyph: '말', label: t('বলার অনুশীলন', 'Speaking practice'), tone: 'pink' },
  { to: '/numbers', glyph: '123', label: t('সংখ্যার খেলা', 'Number game'), tone: 'white' },
  { to: '/food', glyph: '식', label: t('খাবার যাচাই', 'Food checker'), tone: 'mint' },
  { to: '/money', glyph: '₩', label: t('টাকা ও সেটআপ', 'Money & Setup'), tone: 'white' },
  { to: '/time', glyph: '시', label: t('BD ⇄ কোরিয়া সময়', 'BD ⇄ Korea time'), tone: 'sky' },
  { to: '/live/transcripts', glyph: '록', label: t('ট্রান্সক্রিপ্ট', 'Transcripts'), tone: 'white' },
  { to: '/cards?deck=smartfarm', glyph: '농', label: t('স্মার্ট ফার্ম শব্দ', 'Smart Farm vocab'), tone: 'butter', only: 'phone' },
  { to: '/templates', glyph: '글', label: t('টেমপ্লেট', 'Templates'), tone: 'lilac' },
  { to: '/more', glyph: '+', label: t('আরও', 'More'), tone: 'white' },
];

export default function HomePage() {
  const [settings] = useSettings();
  const desktop = useMedia('(min-width: 1024px)');
  const { value: planNotes } = usePlanNotes();
  const [srs] = useStored<SrsState>('kl.srs', {});
  const [custom] = useStored<VocabCard[]>('kl.customCards', []);
  const academic = useAcademicProgress();
  const { rates } = useRates();
  const setup = useSetupProgress();
  const balance = useMonthlyBalance(rates);

  const today = localDate();

  // Study plan: prothom je kaj ta baki (user er nijer note o dhore)
  const plan = planStats(planNotes);
  const nextTask = plan.currentItem && plan.currentNote ? { note: plan.currentNote.title, text: plan.currentItem.text } : null;

  const dueCount = allCards(custom).filter(c => isDue(srs[c.id], today)).length;

  // Ajker phrase: proti din alada
  const dayNum = Math.floor(new Date(`${today}T00:00:00`).getTime() / 86_400_000);
  const todays = allPhrases[dayNum % allPhrases.length];

  const phrase = (
    <PhraseCard
      phrase={todays.phrase}
      className="today-phrase"
      label={`${t('আজকের বাক্য', "Today's phrase")} · ${tx(todays.category.title)}`}
    />
  );

  return (
    <div className="page home">
      <div className="home-split">
        {/* ---- Bam: navy hero ---- */}
        <section className="home-hero">
          <div className="hh-stickers" aria-hidden="true">
            <span className="s1">가</span>
            <span className="s2">나</span>
            <span className="s3">다</span>
          </div>
          <div className="hh-top">
            {nextTask?.note && <span className="hh-badge">{tx(nextTask.note)}</span>}
            <h1 className="greet-ko" lang="ko">
              안녕
              <br />
              하세요!
            </h1>
            <p className="hh-sub">
              {settings.name ? `${settings.name}, ` : ''}
              {t('আজ কী শিখবে? ছোট ছোট করে প্রতিদিন।', 'What will you learn today? A little every day.')}
            </p>
            <div className="hh-ctas">
              <Link to="/cards" className="hh-cta yellow">
                {dueCount > 0 ? t(`${dueCount}টা কার্ড রিভিউ →`, `Review ${dueCount} cards →`) : t('কার্ড দেখো →', 'Open cards →')}
              </Link>
              <Link to="/hangul" className="hh-cta navy">
                {t('হাঙ্গুল শেখো', 'Learn Hangul')}
              </Link>
            </div>
          </div>
          {desktop && phrase}
        </section>

        {/* ---- Dan: bento ---- */}
        <div className="home-bento">
          {settings.showClock && <WorldClock />}

          <Link to="/cards" className="hb-card hb-cards">
            <span className="hb-label">{t('কার্ড রিভিউ বাকি', 'Cards due for review')}</span>
            <span className="hb-big stat-num">{dueCount}</span>
          </Link>
          <Link to="/plan" className="hb-card hb-plan">
            <span className="hb-label">{t('পড়ার পরিকল্পনা', 'Study plan')}</span>
            <span className="hb-big">{plan.pct}%</span>
          </Link>

          <Link to="/plan" className="hb-card hb-next task-card">
            <span className="hb-next-head">
              <span>{t('পরের কাজ', 'Next task')}</span>
              {nextTask?.note && <span className="hb-pill">{tx(nextTask.note)}</span>}
            </span>
            {nextTask ? (
              <span className="hb-next-text task-text">{tx(nextTask.text)}</span>
            ) : (
              <span className="hb-next-text">{t('🎉 সব কাজ শেষ! ফ্ল্যাশকার্ড রিভিউ চালু রাখো।', '🎉 All tasks done! Keep reviewing your flashcards.')}</span>
            )}
            <ProgressBar value={plan.done} total={plan.total} />
          </Link>

          {!desktop && <div className="hb-phrase-m">{phrase}</div>}

          <Link to="/academic" className="hb-card hb-prep hb-academic ac-home-card">
            <span className="hb-prep-head">
              <span className="hb-prep-title">{t('একাডেমিক প্রস্তুতি', 'Academic Prep')}</span>
              <span className="hb-prep-num">{academic.overall.pct}%</span>
            </span>
            <span className="hb-prep-sub">{t('প্রফেসরকে ইমেইল, Python, IoT, পড়া, ল্যাবের নিয়ম', 'Professor email, Python, IoT, reading, lab culture')}</span>
          </Link>

          <Link to="/money" className="hb-card hb-prep hb-setup mn-home-card">
            <span className="hb-prep-head">
              <span className="hb-prep-title">{t('সেটআপ', 'Setup')}</span>
              <span className="hb-prep-num">
                {setup.done}/{setup.total}
              </span>
            </span>
            <span className="hb-prep-sub">{t('টাকা ও সেটআপ: বাজেট, কনভার্টার, ব্যাংক, SIM, ARC', 'Money & Setup: budget, converter, bank, SIM, ARC')}</span>
            {balance.hasData && balance.krw !== null && (
              <span className={`hb-balance mn-home-balance ${balance.krw >= 0 ? 'pos' : 'neg'}`}>
                {t('মাসে বাকি:', 'Left per month:')} {format(balance.krw, 'KRW')}
              </span>
            )}
          </Link>

          <div className="hb-foot">
            <span className="hb-foot-plan">
              {t('পড়ার পরিকল্পনা', 'Study plan')} · {plan.pct}%
            </span>
            <Link to="/plan" className="ul-link">
              {t('সব কাজ দেখো →', 'See all tasks →')}
            </Link>
          </div>
        </div>
      </div>

      <h2 className="home-sec-title">{t('সব পেজ', 'All pages')}</h2>
      <div className="q-tiles">
        {tiles().map(tile => (
          <Link key={tile.to} to={tile.to} className={`q-tile tone-${tile.tone}${tile.only ? ` only-${tile.only}` : ''}`}>
            <span className="q-glyph" aria-hidden="true">
              {tile.glyph}
            </span>
            <span className="q-label">{tile.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
