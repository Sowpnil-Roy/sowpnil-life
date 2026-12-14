import { Fragment, useState } from 'react';
import { Link } from 'react-router-dom';
import EditableList from '../../components/EditableList';
import PageHeader from '../../components/PageHeader';
import ProgressBar from '../../components/ProgressBar';
import SpeakButton from '../../components/SpeakButton';
import { categories } from '../../data/phrases';
import type { CultureTip } from '../../data/types';
import { ACADEMIC_KEYS, useAc, type TickMap } from '../../lib/academic';
import { t, tx } from '../../lib/i18n';
import { useStored } from '../../lib/useStored';
import { AcTop } from './shared';

const groups: { type: CultureTip['type']; bn: string; en: string }[] = [
  { type: 'do', bn: '✅ করো: এগুলো করো', en: '✅ Do: things to do' },
  { type: 'dont', bn: '❌ করবে না: এগুলো করবে না', en: '❌ Don’t: things to avoid' },
];

// Phrasebook e "lab" category thakle shekhane, na thakle phrasebook e
const labPhrasesRoute = categories.some(c => c.id === 'lab') ? '/phrases/lab' : '/phrases';

export default function LabCulturePage() {
  const [ticks, setTicks] = useStored<TickMap>(ACADEMIC_KEYS.lab, {});
  const toggle = (id: string) => setTicks(prev => ({ ...prev, [id]: !prev[id] }));
  const [editing, setEditing] = useState(false);
  const tipsE = useAc('cultureTips');
  const cultureTips = tipsE.value;
  const doneCount = cultureTips.filter(t => ticks[t.id]).length;

  const renderTip = (c: CultureTip) => (
    <div className={`card ac-culture ${c.type} ${ticks[c.id] ? 'seen' : ''}`}>
      <div className="ac-culture-head">
        <span className="ac-culture-icon">{c.icon}</span>
        <b className="grow">{tx(c.title)}</b>
      </div>
      {c.ko && (
        <div className="ac-word">
          <span className="grow">
            <span className="ko-inline big" lang="ko">
              {c.ko}
            </span>
            {c.rom && (
              <>
                <br />
                <span className="rom">{c.rom}</span>
              </>
            )}
          </span>
          <SpeakButton text={c.ko} lang="ko-KR" />
        </div>
      )}
      {c.detail && <div className="small">{tx(c.detail)}</div>}
      <label className="check-item inline ac-seen">
        <input type="checkbox" checked={!!ticks[c.id]} onChange={() => toggle(c.id)} />
        <span className="small">{t('✓ মনে রাখব', '✓ Got it')}</span>
      </label>
    </div>
  );

  return (
    <>
      <PageHeader title={t('🙇 ল্যাব কালচার', '🙇 Lab Culture')} back />
      <div className="page stack">
        <AcTop editing={editing} setEditing={setEditing} edited={tipsE.edited} onReset={tipsE.reset} />
        <div className="card">
          <div className="section-title">{t('কোরিয়ান ল্যাবে কীভাবে চলবে', 'How to behave in a Korean lab')}</div>
          <ProgressBar value={doneCount} total={cultureTips.length} label={t('মনে রাখব ✓', 'Got it ✓')} />
          <div className="muted small ac-note">{t('প্রত্যেকটা পড়ে "✓ মনে রাখব" টিক দাও।', 'Read each one and tick "✓ Got it".')}</div>
        </div>

        {editing ? (
          <EditableList<CultureTip>
            items={cultureTips}
            onChange={tipsE.set}
            editing
            idPrefix="lab"
            addLabel={t('নতুন টিপ যোগ করো', 'Add new tip')}
            fields={[
              {
                key: 'type',
                label: t('ধরন', 'Type'),
                kind: 'select',
                options: [
                  { value: 'do', label: t('✅ করো', '✅ Do') },
                  { value: 'dont', label: t('❌ করবে না', '❌ Don’t') },
                ],
              },
              { key: 'icon', label: t('আইকন (ইমোজি)', 'Icon (emoji)') },
              { key: 'title', label: t('টিপ', 'Tip') },
              { key: 'detail', label: t('বিস্তারিত', 'Details'), kind: 'textarea' },
              { key: 'ko', label: t('কোরিয়ান কথা (ঐচ্ছিক)', 'Korean phrase (optional)'), lang: 'ko' },
              { key: 'rom', label: t('উচ্চারণ / romanization (ঐচ্ছিক)', 'Romanization (optional)') },
            ]}
            blank={() => ({ type: 'do', icon: '💡', title: '', detail: '' })}
            render={() => null}
          />
        ) : (
          groups.map(g => {
            const list = cultureTips.filter(t => t.type === g.type);
            if (!list.length) return null;
            return (
              <div key={g.type} className="stack-sm">
                <div className="section-title">{t(g.bn, g.en)}</div>
                {list.map(t => (
                  <Fragment key={t.id}>{renderTip(t)}</Fragment>
                ))}
              </div>
            );
          })
        )}

        <Link to={labPhrasesRoute} className="btn btn-primary big">
          {t('💬 ল্যাবের বাক্যগুলো প্র্যাকটিস করো', '💬 Practise the lab phrases')}
        </Link>
      </div>
    </>
  );
}
