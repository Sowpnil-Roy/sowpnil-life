import { t } from '../lib/i18n';
import { scoreLevel, syllableMarks } from '../lib/score';

interface Props {
  score: number;
  target: string;
  heard: string;
}

const msg = (level: 'great' | 'good' | 'retry') =>
  level === 'great' ? t('🎉 দারুণ!', '🎉 Great!') : level === 'good' ? t('👍 ভালো, আরেকটু', '👍 Good, a bit more') : t('🔁 আবার চেষ্টা করো', '🔁 Try again');

export default function ScoreResult({ score, target, heard }: Props) {
  const level = scoreLevel(score);
  const marks = syllableMarks(target, heard);
  return (
    <div className={`score-box score-${level}`}>
      <div className="score-top">
        <span className="score-num">{score}%</span>
        <span className="score-msg">{msg(level)}</span>
      </div>
      <div className="ko marks" aria-label={t('কোন অক্ষর ভুল', 'Which syllables were wrong')}>
        {marks.map((m, i) => (
          <span key={i} className={m.ok ? '' : 'syl-bad'}>
            {m.ch}
          </span>
        ))}
      </div>
      <div className="muted small">
        {t('শুনলাম:', 'Heard:')} <span className="ko-inline">{heard || '—'}</span>
      </div>
    </div>
  );
}
