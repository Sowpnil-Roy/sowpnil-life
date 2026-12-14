import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import PageHeader from '../../components/PageHeader';
import { categories } from '../../data/phrases';
import { t, tx } from '../../lib/i18n';
import { playCategory } from '../../lib/listening';
import { stopSpeaking } from '../../lib/speech';

export default function ListeningMode() {
  const { categoryId } = useParams();
  const cat = categories.find(c => c.id === categoryId);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(-1);
  const [loop, setLoop] = useState(false);
  const [meaning, setMeaning] = useState(false);
  const stopRef = useRef(false);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(
    () => () => {
      stopRef.current = true;
      stopSpeaking();
    },
    [],
  );

  useEffect(() => {
    itemRefs.current[current]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [current]);

  if (!cat) {
    return (
      <>
        <PageHeader title={t('পাওয়া যায়নি', 'Not found')} back />
        <div className="page empty">
          <Link to="/phrases">{t('বাক্য বইয়ে ফিরে যাও', 'Back to Phrasebook')}</Link>
        </div>
      </>
    );
  }

  const play = async () => {
    stopRef.current = false;
    setPlaying(true);
    do {
      await playCategory(cat.phrases, () => stopRef.current, setCurrent, meaning);
    } while (loop && !stopRef.current);
    setPlaying(false);
    setCurrent(-1);
  };

  const stop = () => {
    stopRef.current = true;
    stopSpeaking();
  };

  return (
    <>
      <PageHeader title={`🎧 ${tx(cat.title)}`} back />
      <div className="page stack">
        <div className="card listen-panel">
          <p className="muted small">
            {t(
              'হ্যান্ডস-ফ্রি: প্রতিটা বাক্য ২ বার বাজবে, মাঝে তুমি নিজে জোরে আবার বলো। বাসে বসে ইয়ারফোন দিয়ে শোনো 🎧',
              'Hands-free: each phrase plays twice; repeat it out loud in between. Listen with earphones on the bus 🎧',
            )}
          </p>
          <div className="row">
            <label className="check-item inline">
              <input type="checkbox" checked={loop} onChange={e => setLoop(e.target.checked)} disabled={playing} />
              <span>{t('🔁 বারবার', '🔁 Repeat')}</span>
            </label>
            <label className="check-item inline">
              <input type="checkbox" checked={meaning} onChange={e => setMeaning(e.target.checked)} disabled={playing} />
              <span>{t('মানেও বলবে', 'Also say the meaning')}</span>
            </label>
          </div>
          {playing ? (
            <button className="btn btn-danger big" onClick={stop}>
              {t('⏹ থামাও', '⏹ Stop')}
            </button>
          ) : (
            <button className="btn btn-primary big" onClick={play}>
              {t('▶ শুরু করো', '▶ Start')}
            </button>
          )}
        </div>

        {cat.phrases.map((p, i) => (
          <div
            key={p.id}
            ref={el => {
              itemRefs.current[i] = el;
            }}
            className={`card listen-item ${i === current ? 'now' : ''}`}
          >
            <div className="ko">{p.ko}</div>
            <div className="rom">{p.rom}</div>
            <div className="bn">{tx(p.bn)}</div>
          </div>
        ))}
      </div>
    </>
  );
}
