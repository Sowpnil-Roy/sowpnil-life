// i18n-ok-file: bhasha bodlanor button dui bhashatei lekha thake
import { getLang } from '../lib/i18n';
import { useSettings } from '../lib/settings';

/**
 * 🌐 বাংলা ⇄ English: ek tap e puro app er bhasha bodlay.
 * - default: phone header er "বাং · EN" button (tap korle ulte jay)
 * - seg: desktop header er duto button (বাং | EN)
 * - wide: Settings page er duto boro button
 */
export default function LangToggle({ wide = false, seg = false }: { wide?: boolean; seg?: boolean }) {
  const [, update] = useSettings();
  const en = getLang() === 'en';
  const next = en ? 'bn' : 'en';

  if (wide) {
    return (
      <div className="tabs lang-tabs" role="radiogroup" aria-label="Language / ভাষা">
        <button role="radio" aria-checked={!en} className={!en ? 'active' : ''} onClick={() => update({ lang: 'bn' })} lang="bn">
          বাংলা
        </button>
        <button role="radio" aria-checked={en} className={en ? 'active' : ''} onClick={() => update({ lang: 'en' })} lang="en">
          English
        </button>
      </div>
    );
  }

  if (seg) {
    return (
      <div className="lang-seg" data-i18n-ok role="group" aria-label="Language / ভাষা">
        <button className={!en ? 'on' : ''} aria-pressed={!en} onClick={() => update({ lang: 'bn' })} lang="bn">
          বাং
        </button>
        <button className={en ? 'on' : ''} aria-pressed={en} onClick={() => update({ lang: 'en' })} lang="en">
          EN
        </button>
      </div>
    );
  }

  return (
    <button
      className="lang-toggle"
      onClick={() => update({ lang: next })}
      aria-label={en ? 'বাংলায় দেখাও (Switch to Bangla)' : 'Switch to English (ইংরেজিতে দেখাও)'}
      title={en ? 'বাংলা' : 'English'}
    >
      <span className={!en ? 'on' : ''} lang="bn">
        বাং
      </span>
      <span className="sep" aria-hidden="true">
        ·
      </span>
      <span className={en ? 'on' : ''} lang="en">
        EN
      </span>
    </button>
  );
}
