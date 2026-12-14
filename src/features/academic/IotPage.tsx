import { useState } from 'react';
import EditableList from '../../components/EditableList';
import PageHeader from '../../components/PageHeader';
import ProgressBar from '../../components/ProgressBar';
import SpeakButton from '../../components/SpeakButton';
import type { SmartFarmSensor } from '../../data/types';
import { ACADEMIC_KEYS, combineEdits, countTicked, useAc, type CompareRow, type TickMap } from '../../lib/academic';
import { t, tx } from '../../lib/i18n';
import { useStored } from '../../lib/useStored';
import { AcTop, EditableText, TaskList } from './shared';

export default function IotPage() {
  const [ticks, setTicks] = useStored<TickMap>(ACADEMIC_KEYS.iot, {});
  const toggle = (id: string) => setTicks(prev => ({ ...prev, [id]: !prev[id] }));
  const [editing, setEditing] = useState(false);
  const compareE = useAc('boardCompare');
  const commonE = useAc('boardCommonUse');
  const sensorsE = useAc('sensors');
  const tasksE = useAc('iotTasks');
  const tipE = useAc('iotTip');
  const edits = combineEdits(compareE, commonE, sensorsE, tasksE, tipE);
  const iotTasks = tasksE.value;

  return (
    <>
      <PageHeader title={t('🔌 IoT-র বেসিক', '🔌 IoT Basics')} back />
      <div className="page stack">
        <AcTop editing={editing} setEditing={setEditing} edited={edits.edited} onReset={edits.reset} />

        <div className="card stack-sm">
          <div className="section-title">🆚 Arduino vs Raspberry Pi</div>
          {editing ? (
            <EditableList<CompareRow>
              items={compareE.value}
              onChange={compareE.set}
              editing
              idPrefix="bc"
              addLabel={t('সারি যোগ করো', 'Add row')}
              fields={[
                { key: 'label', label: t('বিষয়', 'Topic') },
                { key: 'arduino', label: 'Arduino' },
                { key: 'pi', label: 'Raspberry Pi' },
              ]}
              blank={() => ({ label: '', arduino: '', pi: '' })}
              render={() => null}
            />
          ) : (
            <table className="ac-table">
              <thead>
                <tr>
                  <th />
                  <th>Arduino</th>
                  <th>Raspberry Pi</th>
                </tr>
              </thead>
              <tbody>
                {compareE.value.map(r => (
                  <tr key={r.id}>
                    <th scope="row">{tx(r.label)}</th>
                    <td>{tx(r.arduino)}</td>
                    <td>{tx(r.pi)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          <EditableText value={commonE.value} onValue={commonE.set} editing={editing} label={t('সাধারণ ব্যবহারের নোট', 'Common use note')}>
            <div className="notice small">🌱 {tx(commonE.value)}</div>
          </EditableText>
        </div>

        <div>
          <div className="section-title">{t('📡 স্মার্ট ফার্মের সাধারণ সেন্সর', '📡 Common smart farm sensors')}</div>
          <EditableList<SmartFarmSensor>
            items={sensorsE.value}
            onChange={sensorsE.set}
            editing={editing}
            idPrefix="sensor"
            addLabel={t('সেন্সর যোগ করো', 'Add sensor')}
            className="stack-sm"
            fields={[
              { key: 'icon', label: t('আইকন (ইমোজি)', 'Icon (emoji)') },
              { key: 'name', label: t('নাম', 'Name') },
              { key: 'measures', label: t('কী মাপে', 'What it measures') },
              {
                key: 'words',
                label: t('কোরিয়ান শব্দ (প্রতি লাইনে: 한국어 | rom | বাংলা)', 'Korean words (one per line: 한국어 | rom | meaning)'),
                kind: 'words',
              },
            ]}
            blank={() => ({ icon: '📡', name: '', measures: '', words: [] })}
            render={s => (
              <div className="card ac-sensor">
                <div className="ac-sensor-head">
                  <span className="ac-sensor-icon">{s.icon}</span>
                  <span className="grow">
                    <b>{tx(s.name)}</b>
                    <br />
                    <span className="muted small">{tx(s.measures)}</span>
                  </span>
                </div>
                {s.words.map(w => (
                  <div key={w.ko} className="ac-word">
                    <span className="grow">
                      <span className="ko-inline big" lang="ko">
                        {w.ko}
                      </span>{' '}
                      <span className="rom">{w.rom}</span>
                      <br />
                      <span className="small">{tx(w.bn)}</span>
                    </span>
                    <SpeakButton text={w.ko} />
                  </div>
                ))}
              </div>
            )}
          />
        </div>

        <div className="card stack-sm">
          <div className="section-title">{t('✅ হাতে-কলমে চেকলিস্ট', '✅ Hands-on checklist')}</div>
          <ProgressBar value={countTicked(iotTasks, ticks)} total={iotTasks.length} />
          <TaskList tasks={iotTasks} onTasks={tasksE.set} ticks={ticks} onToggle={toggle} editing={editing} idPrefix="iot" />
        </div>

        <EditableText value={tipE.value} onValue={tipE.set} editing={editing} label={t('টিপ', 'Tip')}>
          <div className="notice ok small">💡 {tx(tipE.value)}</div>
        </EditableText>
      </div>
    </>
  );
}
