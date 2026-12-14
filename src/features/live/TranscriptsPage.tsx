import { Link } from 'react-router-dom';
import PageHeader from '../../components/PageHeader';
import SpeakButton from '../../components/SpeakButton';
import { useToast } from '../../components/Toast';
import type { Transcript } from '../../data/types';
import { formatDateTime } from '../../lib/date';
import { t } from '../../lib/i18n';
import { useAddCard } from '../../lib/useAddCard';
import { useStored } from '../../lib/useStored';

export default function TranscriptsPage() {
  const [transcripts, setTranscripts] = useStored<Transcript[]>('kl.transcripts', []);
  const [toast, showToast] = useToast();
  const addCard = useAddCard();

  const del = (id: string) => {
    if (confirm(t('এই ট্রান্সক্রিপ্ট ডিলিট করবে?', 'Delete this transcript?'))) setTranscripts(prev => prev.filter(x => x.id !== id));
  };

  const list = [...transcripts].reverse();

  return (
    <>
      <PageHeader title={t('ট্রান্সক্রিপ্ট', 'Transcripts')} back />
      <div className="page">
        {list.length === 0 && (
          <div className="card tr-empty empty">
            <div className="tr-stack" aria-hidden="true">
              <span className="tr-s1" />
              <span className="tr-s2">록</span>
            </div>
            <h2>{t('এখনো কিছু সেভ করা নেই', 'Nothing saved yet')}</h2>
            <p>
              {t(
                'লাইভ অনুবাদকে কথোপকথন শেষে “সেভ করো” চাপো — তারিখসহ এখানে চলে আসবে।',
                'In the Live Translator, press “Save” after a conversation — it will show up here with the date.',
              )}
            </p>
            <Link to="/live" className="btn btn-primary">
              {t('লাইভ অনুবাদক খোলো →', 'Open Live Translator →')}
            </Link>
          </div>
        )}
        {list.map((tr, i) => (
          <details key={tr.id} className={`card tr-card ${['bg-white', 'bg-butter', 'bg-mint', 'bg-sky', 'bg-lilac', 'bg-pink'][i % 6]}`} open={i === 0}>
            <summary>
              <span>
                <b>{formatDateTime(tr.date)}</b>{' '}
                <span className="muted small">
                  · {t(`${tr.lines.length} লাইন`, `${tr.lines.length} line${tr.lines.length === 1 ? '' : 's'}`)}
                </span>
              </span>
            </summary>
            <div className="stack-sm">
              {tr.lines.map((l, j) => (
                <div key={j} className="tr-line">
                  <div className="grow">
                    <div className="ko-inline">{l.ko}</div>
                    <div className="muted">{l.translated}</div>
                  </div>
                  <SpeakButton text={l.ko} />
                  <button
                    className="icon-btn tr-add"
                    title={t('ফ্ল্যাশকার্ডে যোগ করো', 'Add to flashcards')}
                    aria-label={t('ফ্ল্যাশকার্ডে যোগ করো', 'Add to flashcards')}
                    onClick={() =>
                      showToast(
                        addCard(l.ko, l.translated) ? t('📚 কার্ডে যোগ হয়েছে', '📚 Added to cards') : t('আগেই কার্ডে আছে', 'Already a card'),
                      )
                    }
                  >
                    {t('+ কার্ড', '+ Card')}
                  </button>
                </div>
              ))}
              <button className="btn btn-sm btn-ghost" onClick={() => del(tr.id)}>
                {t('ডিলিট', 'Delete')}
              </button>
            </div>
          </details>
        ))}
        {list.length > 0 && (
          <Link to="/cards?deck=transcript" className="btn btn-primary tr-deck">
            {t('কথোপকথন ডেক প্র্যাকটিস করো →', 'Practice the Conversation deck →')}
          </Link>
        )}
      </div>
      {toast}
    </>
  );
}
