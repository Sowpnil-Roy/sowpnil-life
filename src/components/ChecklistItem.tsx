import { safeUrl } from '../lib/academic';
import { tx } from '../lib/i18n';

interface Props {
  checked: boolean;
  onToggle: () => void;
  title: string;
  detail?: string;
  link?: { label: string; url: string };
}

/** Ekta tick row: checkbox + lekha, optional detail ar external link. */
export default function ChecklistItem({ checked, onToggle, title, detail, link }: Props) {
  // User nije link likhte pare, tai shudhu http(s) link dekhai
  const href = safeUrl(link?.url);
  return (
    <div className={`check-row ${checked ? 'done' : ''}`}>
      <label className={`check-item ${checked ? 'done' : ''}`}>
        <input type="checkbox" checked={checked} onChange={onToggle} />
        <span>{tx(title)}</span>
      </label>
      {detail && <div className="muted small check-row-sub">{tx(detail)}</div>}
      {link && href && (
        <a className="check-row-link" href={href} target="_blank" rel="noopener noreferrer">
          🔗 {tx(link.label) || href} ↗
        </a>
      )}
    </div>
  );
}
