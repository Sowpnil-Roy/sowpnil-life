import { useState, type FormEvent } from 'react';
import EditableList from '../../components/EditableList';
import PageHeader from '../../components/PageHeader';
import ProgressBar from '../../components/ProgressBar';
import SpeakButton from '../../components/SpeakButton';
import type { MyPaper, ReadingStatus, ReadingTopic } from '../../data/types';
import {
  ACADEMIC_KEYS,
  combineEdits,
  nextStatus,
  safeUrl,
  scholarUrl,
  STATUS_ORDER,
  statusLabel,
  type Book,
  type TopicStatusMap,
  useAc,
} from '../../lib/academic';
import { t, tx } from '../../lib/i18n';
import { useStored } from '../../lib/useStored';
import { AcTop, EditableText } from './shared';

export default function ReadingPage() {
  const [topicStatus, setTopicStatus] = useStored<TopicStatusMap>(ACADEMIC_KEYS.readingTopics, {});
  const [papers, setPapers] = useStored<MyPaper[]>(ACADEMIC_KEYS.papers, []);
  const [editing, setEditing] = useState(false);
  const topicsE = useAc('readingTopics');
  const tipE = useAc('readingTip');
  const booksE = useAc('books');
  const edits = combineEdits(topicsE, tipE, booksE);
  const readingTopics = topicsE.value;
  const topicTitle = (id?: string) => tx(readingTopics.find(x => x.id === id)?.title);

  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [topicId, setTopicId] = useState('');
  const [status, setStatus] = useState<ReadingStatus>('todo');
  const [error, setError] = useState('');

  const statusOf = (id: string): ReadingStatus => topicStatus[id] ?? 'todo';
  const cycleTopic = (id: string) => setTopicStatus(prev => ({ ...prev, [id]: nextStatus(prev[id] ?? 'todo') }));
  const doneTopics = readingTopics.filter(t => statusOf(t.id) === 'done').length;

  const addPaper = (e: FormEvent) => {
    e.preventDefault();
    const name = title.trim();
    if (!name) return;
    const link = safeUrl(url);
    if (url.trim() && !link) {
      setError(
        t('⚠️ লিংকটা ঠিক না। http:// বা https:// দিয়ে শুরু হয় এমন লিংক দাও।', '⚠️ That link is not valid. Use a link that starts with http:// or https://.'),
      );
      return;
    }
    const paper: MyPaper = { id: `p-${Date.now()}`, title: name, status };
    if (link) paper.url = link;
    if (topicId) paper.topicId = topicId;
    setPapers(prev => [paper, ...prev]);
    setTitle('');
    setUrl('');
    setTopicId('');
    setStatus('todo');
    setError('');
  };

  const updatePaper = (id: string, patch: Partial<MyPaper>) =>
    setPapers(prev => prev.map(p => (p.id === id ? { ...p, ...patch } : p)));

  const deletePaper = (p: MyPaper) => {
    if (window.confirm(t(`"${p.title}" মুছে ফেলবে?`, `Delete "${p.title}"?`))) setPapers(prev => prev.filter(x => x.id !== p.id));
  };

  return (
    <>
      <PageHeader title={t('📖 পড়াশোনা', '📖 Reading')} back />
      <div className="page stack">
        <AcTop editing={editing} setEditing={setEditing} edited={edits.edited} onReset={edits.reset} />

        <div className="card">
          <ProgressBar value={doneTopics} total={readingTopics.length} label={t('ব্যাকগ্রাউন্ড টপিক', 'Background topics')} />
          <div className="muted small ac-note">{t('স্ট্যাটাস বাটনে ট্যাপ করলে 📋 → 📖 → ✅ বদলায়।', 'Tap the status button to switch 📋 → 📖 → ✅.')}</div>
        </div>

        <EditableText value={tipE.value} onValue={tipE.set} editing={editing} label={t('পড়ার টিপ', 'Reading tip')}>
          <div className="notice small">📚 {tx(tipE.value)}</div>
        </EditableText>

        <EditableList<ReadingTopic>
          items={readingTopics}
          onChange={topicsE.set}
          editing={editing}
          idPrefix="topic"
          addLabel={t('টপিক যোগ করো', 'Add topic')}
          className="stack-sm"
          fields={[
            { key: 'title', label: t('টপিক', 'Topic') },
            { key: 'why', label: t('কেন দরকার', 'Why it matters'), kind: 'textarea' },
            { key: 'ko', label: t('কোরিয়ান শব্দ (ঐচ্ছিক)', 'Korean word (optional)'), lang: 'ko' },
            { key: 'rom', label: t('উচ্চারণ / romanization (ঐচ্ছিক)', 'Romanization (optional)') },
            { key: 'keywords', label: t('Google Scholar কিওয়ার্ড (কমা দিয়ে)', 'Google Scholar keywords (comma separated)'), kind: 'tags' },
          ]}
          blank={() => ({ title: '', why: '', keywords: [] })}
          render={(tp, i) => {
            const s = statusOf(tp.id);
            return (
              <div className={`card ac-topic st-${s}`}>
                <div className="ac-topic-head">
                  <b className="grow">
                    {i + 1}. {tx(tp.title)}
                  </b>
                  <button
                    className={`btn btn-sm btn-ghost ac-status ${s === 'done' ? 'on' : ''}`}
                    onClick={() => cycleTopic(tp.id)}
                    aria-label={`${t('স্ট্যাটাস', 'Status')}: ${statusLabel(s)}`}
                  >
                    {statusLabel(s)}
                  </button>
                </div>
                {tp.ko && (
                  <div className="ac-word">
                    <span className="grow">
                      <span className="ko-inline big" lang="ko">
                        {tp.ko}
                      </span>{' '}
                      {tp.rom && <span className="rom">{tp.rom}</span>}
                    </span>
                    <SpeakButton text={tp.ko} />
                  </div>
                )}
                <div className="small">{tx(tp.why)}</div>
                <a
                  className="btn btn-sm btn-ghost ac-scholar"
                  href={scholarUrl(tp.keywords.length ? tp.keywords : [tp.title])}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t('🔍 Google Scholar-এ খোঁজো ↗', '🔍 Search Google Scholar ↗')}
                </a>
              </div>
            );
          }}
        />

        <div className="card ac-book stack-sm">
          <div className="section-title">{t('📕 বইয়ের পরামর্শ', '📕 Book suggestions')}</div>
          <EditableList<Book>
            items={booksE.value}
            onChange={booksE.set}
            editing={editing}
            idPrefix="book"
            addLabel={t('বই যোগ করো', 'Add book')}
            className="stack-sm"
            fields={[
              { key: 'title', label: t('বইয়ের নাম', 'Book title') },
              { key: 'author', label: t('লেখক', 'Author') },
              { key: 'publisher', label: t('প্রকাশক', 'Publisher') },
            ]}
            blank={() => ({ title: '', author: '', publisher: '' })}
            empty={<div className="muted small">{t('কোনো বই নেই।', 'No books yet.')}</div>}
            render={b => (
              <div>
                <b>{tx(b.title)}</b>
                {(b.author || b.publisher) && (
                  <div className="muted small">
                    {tx(b.author)}
                    {b.publisher ? ` (${tx(b.publisher)})` : ''}
                  </div>
                )}
              </div>
            )}
          />
        </div>

        <div className="card stack-sm">
          <div className="section-title">{t('🗂️ আমার পেপার', '🗂️ My papers')}</div>
          <p className="muted small ac-note">{t('প্রফেসর যে পেপার পড়তে বলবে, এখানে যোগ করো।', 'Add the papers your professor suggests here.')}</p>
          <form className="stack-sm" onSubmit={addPaper}>
            <label className="field">
              <span className="field-label">{t('পেপারের শিরোনাম *', 'Paper title *')}</span>
              <input value={title} onChange={e => setTitle(e.target.value)} placeholder={t('পেপারের নাম', 'Paper name')} />
            </label>
            <label className="field">
              <span className="field-label">{t('লিংক (ঐচ্ছিক)', 'Link (optional)')}</span>
              <input
                type="text"
                inputMode="url"
                autoCapitalize="off"
                value={url}
                onChange={e => {
                  setUrl(e.target.value);
                  setError('');
                }}
                placeholder="https://doi.org/..."
              />
            </label>
            <div className="row two">
              <label className="field">
                <span className="field-label">{t('টপিক (ঐচ্ছিক)', 'Topic (optional)')}</span>
                <select value={topicId} onChange={e => setTopicId(e.target.value)}>
                  <option value="">—</option>
                  {readingTopics.map(tp => (
                    <option key={tp.id} value={tp.id}>
                      {tx(tp.title)}
                    </option>
                  ))}
                </select>
              </label>
              <label className="field">
                <span className="field-label">{t('স্ট্যাটাস', 'Status')}</span>
                <select value={status} onChange={e => setStatus(e.target.value as ReadingStatus)}>
                  {STATUS_ORDER.map(s => (
                    <option key={s} value={s}>
                      {statusLabel(s)}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            {error && <div className="notice error small">{error}</div>}
            <button type="submit" className="btn btn-primary" disabled={!title.trim()}>
              {t('➕ পেপার যোগ করো', '➕ Add paper')}
            </button>
          </form>
        </div>

        {papers.length === 0 ? (
          <div className="empty small">{t('এখনো কোনো পেপার যোগ করা হয়নি।', 'No papers added yet.')}</div>
        ) : (
          <div className="stack-sm">
            {papers.map(p => (
              <div key={p.id} className={`card ac-paper st-${p.status}`}>
                <div className="ac-topic-head">
                  <span className="grow">
                    {p.url ? (
                      <a className="ac-paper-link" href={p.url} target="_blank" rel="noopener noreferrer">
                        <b>{p.title}</b> ↗
                      </a>
                    ) : (
                      <b>{p.title}</b>
                    )}
                    {topicTitle(p.topicId) && (
                      <>
                        <br />
                        <span className="tag">{topicTitle(p.topicId)}</span>
                      </>
                    )}
                  </span>
                  <button
                    className={`btn btn-sm btn-ghost ac-status ${p.status === 'done' ? 'on' : ''}`}
                    onClick={() => updatePaper(p.id, { status: nextStatus(p.status) })}
                    aria-label={`${t('স্ট্যাটাস', 'Status')}: ${statusLabel(p.status)}`}
                  >
                    {statusLabel(p.status)}
                  </button>
                </div>
                {editing && (
                  <label className="field">
                    <span className="field-label">{t('✏️ শিরোনাম', '✏️ Title')}</span>
                    <input value={p.title} onChange={e => updatePaper(p.id, { title: e.target.value })} />
                  </label>
                )}
                <textarea
                  rows={2}
                  value={p.note ?? ''}
                  onChange={e => updatePaper(p.id, { note: e.target.value })}
                  placeholder={t('নোট: কী শিখলে, কোন ফিগার জরুরি...', 'Note: what you learned, which figures matter...')}
                  aria-label={t('নোট', 'Note')}
                />
                <button className="btn btn-sm btn-ghost ac-delete" onClick={() => deletePaper(p)}>
                  {t('🗑️ মুছে ফেলো', '🗑️ Delete')}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
