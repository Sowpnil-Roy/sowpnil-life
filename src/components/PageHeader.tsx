import type { ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { t } from '../lib/i18n';
import { pageMeta, stripEmoji, type GlyphTone } from '../lib/pageMeta';

interface Props {
  title: string;
  back?: boolean;
  /** Banner er dan pashe (voice bhasha, 112/119 button...) */
  right?: ReactNode;
  /** Purono prop (Home e chilo): ekhon header shob page e AppHeader e */
  brand?: boolean;
  /** Korean akkhor sticker (na dile route theke) */
  glyph?: string;
  glyphTone?: GlyphTone;
  /** Ek line er bornona (na dile route theke) */
  desc?: ReactNode;
  /** Holud chhoto pill: "আজ 68টা বাকি" */
  badge?: ReactNode;
  /** Title er niche aro kichu (progress, button) */
  children?: ReactNode;
  banner?: 'navy' | 'red';
}

/** Proti page er upore navy hero banner (design: glyph sticker + title + ek line bornona). */
export default function PageHeader({ title, back = false, right, glyph, glyphTone, desc, badge, children, banner }: Props) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const meta = pageMeta(pathname);
  const g = glyph ?? meta?.glyph;
  const tone = glyphTone ?? meta?.tone ?? 'accent';
  const d = desc ?? meta?.desc?.();
  const tone2 = banner ?? meta?.banner ?? 'navy';

  const goBack = () => {
    if (window.history.length > 1) navigate(-1);
    else navigate('/');
  };

  return (
    <section className={`page-hero page-header tone-${tone2}${back ? ' has-back' : ''}`}>
      {back && (
        <button className="ph-back hdr-btn" onClick={goBack} aria-label={t('পিছনে', 'Back')}>
          ← <span className="ph-back-label">{t('পিছনে', 'Back')}</span>
        </button>
      )}
      {g && (
        <span className={`ph-glyph glyph-${tone}${g.length > 1 ? ' long' : ''}`} aria-hidden="true">
          {g}
        </span>
      )}
      <div className="ph-body">
        {badge && <span className="ph-badge">{badge}</span>}
        <h1>{stripEmoji(title)}</h1>
        {d && <p className="ph-desc">{d}</p>}
        {children}
      </div>
      {right && <div className="ph-right">{right}</div>}
    </section>
  );
}
