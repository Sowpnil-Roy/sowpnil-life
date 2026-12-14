import { Link } from 'react-router-dom';
import { t } from '../lib/i18n';
import { useSettings } from '../lib/settings';
import { formatClock, formatDay, formatDiff, krAheadMinutes, partsIn, useNow, zoneName, type ZoneId } from '../lib/timezone';

/** Time page er boro ghori card (design: "বাংলাদেশ / 4:44:46 PM / Monday, December 14"). */
export function ZoneClock({ z, now, big = false }: { z: ZoneId; now: Date; big?: boolean }) {
  const [s] = useSettings();
  const p = partsIn(z, now);
  return (
    <div className={`zone-clock zone-${z}${big ? ' big' : ''}`} data-zone={z}>
      <span className="zc-name">{zoneName(z)}</span>
      <span className="zc-time" aria-live="off">
        {formatClock(p.h, p.m, s.clock24, big ? p.s : undefined)}
      </span>
      <span className="zc-date">{formatDay(z, now, !big)}</span>
    </div>
  );
}

/** Home bento er ghori: বাংলাদেশ · Mon, Dec 14 / 4:44 PM — "কোরিয়া ৩ ঘণ্টা এগিয়ে →" — দক্ষিণ কোরিয়া. Tap → /time */
export default function WorldClock() {
  const [s] = useSettings();
  const now = useNow(1000);
  const ahead = krAheadMinutes(now);
  const zone = (z: ZoneId) => {
    const p = partsIn(z, now);
    return (
      <span className={`hb-zone zone-${z} ${z}`} data-zone={z}>
        <span className="hb-zone-label">
          <span className="zc-name">{zoneName(z)}</span>
          <span className="hb-date">
            {' · '}
            <span className="zc-date">{formatDay(z, now, true)}</span>
          </span>
        </span>
        <span className="hb-time zc-time">{formatClock(p.h, p.m, s.clock24)}</span>
      </span>
    );
  };
  return (
    <Link to="/time" className="hb-card hb-full hb-clock world-clock" aria-label={t('বাংলাদেশ ও কোরিয়ার সময়', 'Bangladesh and Korea time')}>
      {zone('bd')}
      <span className="hb-diff wc-foot">
        <span>
          {t(`কোরিয়া ${formatDiff(ahead)} এগিয়ে`, `Korea is ${formatDiff(ahead)} ahead`)}
          <span className="hb-diff-date"> · {formatDay('kr', now, true)}</span>
          <span className="hb-diff-arrow"> →</span>
        </span>
      </span>
      {zone('kr')}
    </Link>
  );
}
