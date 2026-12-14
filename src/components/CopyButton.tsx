import { useState } from 'react';
import { t } from '../lib/i18n';

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Purono browser / http er jonno fallback
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  }
}

interface Props {
  text: string;
  label?: string;
  copiedLabel?: string;
  ms?: number; // koto khon "copied" dekhabe
}

export default function CopyButton({ text, label, copiedLabel, ms = 1800 }: Props) {
  const [state, setState] = useState<'idle' | 'ok' | 'fail'>('idle');
  const onClick = async () => {
    setState((await copyText(text)) ? 'ok' : 'fail');
    setTimeout(() => setState('idle'), ms);
  };
  return (
    <button type="button" className="btn btn-primary" onClick={onClick}>
      {state === 'ok'
        ? (copiedLabel ?? t('✅ কপি হয়েছে', '✅ Copied'))
        : state === 'fail'
          ? t('⚠️ কপি হয়নি', '⚠️ Copy failed')
          : (label ?? t('📋 কপি', '📋 Copy'))}
    </button>
  );
}
