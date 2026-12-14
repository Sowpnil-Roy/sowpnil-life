import { useState } from 'react';
import PageHeader from '../../components/PageHeader';
import PhraseCard from '../../components/PhraseCard';
import ShowToKoreanModal from '../../components/ShowToKoreanModal';
import SpeakButton from '../../components/SpeakButton';
import { emergencyNumbers, emergencyPhrases } from '../../data/emergency';
import { isEn, t, tx } from '../../lib/i18n';
import { useStored } from '../../lib/useStored';

interface MyInfo {
  address: string; // Korean e dorm/basar thikana
  contactName: string;
  contactPhone: string;
}

/** Number er naam: data te English, Bangla mode e Bangla dekhai (render er shomoy call) */
const titleOf = (number: string, title: string) => {
  const names: Record<string, string> = {
    '112': t('পুলিশ', 'Police'),
    '119': t('অ্যাম্বুলেন্স / ফায়ার সার্ভিস', 'Ambulance / Fire'),
    '1345': t('ইমিগ্রেশন হেল্পলাইন', 'Immigration helpline'),
    '1330': t('কোরিয়া ট্রাভেল হটলাইন', 'Korea Travel Hotline'),
    '1339': t('রোগ নিয়ন্ত্রণ (KDCA)', 'Disease control (KDCA)'),
  };
  return isEn() ? title : (names[number] ?? title);
};

export default function EmergencyPage() {
  const [info, setInfo] = useStored<MyInfo>('kl.emergency', { address: '', contactName: '', contactPhone: '' });
  const [show, setShow] = useState<string | null>(null);

  const TONES = ['sky', 'pink', 'mint', 'butter', 'lilac'];
  const TILTS = [-1, 0.8, -0.5, 1, -0.8];
  const callBtns = (
    <div className="em-hero-calls">
      <a href="tel:112" className="em-call navy">
        112 {t('পুলিশ', 'Police')}
      </a>
      <a href="tel:119" className="em-call white">
        119 {t('অ্যাম্বুলেন্স', 'Ambulance')}
      </a>
    </div>
  );

  return (
    <>
      <PageHeader title={t('জরুরি', 'Emergency')} back right={callBtns} />
      <div className="page">
        <div className="em-numbers">
          {emergencyNumbers.map((n, i) => (
            <a
              key={n.number}
              href={`tel:${n.number}`}
              className={`call-btn em-num tone-${TONES[i % TONES.length]} ${n.number === '112' || n.number === '119' ? 'urgent' : ''}`}
              style={{ transform: `rotate(${TILTS[i % TILTS.length]}deg)` }}
            >
              <b className="em-num-title">{titleOf(n.number, n.title)}</b>
              <span className="em-num-detail">{tx(n.detail)}</span>
              <span className="call-num em-num-big">{n.number}</span>
            </a>
          ))}
        </div>

        <div className="split em-split">
          <div className="side">
            <div className="card em-address tilt-l">
              <div className="section-title">{t('আমার ঠিকানা (কোরিয়ানে)', 'My address (in Korean)')}</div>
              <p className="em-address-desc">
                {t(
                  'জরুরি সময়ে ড্রাইভার বা পুলিশকে দেখাও। ডর্ম থেকে কোরিয়ান ঠিকানা কপি করে এখানে রাখো।',
                  'Show it to a driver or the police in an emergency. Copy your Korean address from the dorm and keep it here.',
                )}
              </p>
              <label className="field">
                <span className="field-label">{t('ঠিকানা', 'Address')}</span>
                <textarea
                  rows={3}
                  lang="ko"
                  value={info.address}
                  onChange={e => setInfo({ ...info, address: e.target.value })}
                  placeholder={t('যেমন: 경상남도 진주시 …', 'e.g. 경상남도 진주시 …')}
                />
              </label>
              <div className="em-address-btns">
                <button className="btn btn-navy grow" disabled={!info.address.trim()} onClick={() => setShow(`${info.address}`)}>
                  {t('বড় করে দেখাও', 'Show it big')}
                </button>
                {info.address && <SpeakButton text={`제 주소는 ${info.address}입니다`} />}
              </div>
              <div className="row two">
                <input
                  value={info.contactName}
                  onChange={e => setInfo({ ...info, contactName: e.target.value })}
                  placeholder={t('জরুরি যোগাযোগের নাম', 'Emergency contact name')}
                  aria-label={t('জরুরি যোগাযোগের নাম', 'Emergency contact name')}
                />
                <input
                  value={info.contactPhone}
                  onChange={e => setInfo({ ...info, contactPhone: e.target.value })}
                  placeholder={t('ফোন', 'Phone')}
                  aria-label={t('ফোন', 'Phone')}
                  inputMode="tel"
                />
              </div>
              {info.contactPhone && (
                <a className="btn btn-ghost" href={`tel:${info.contactPhone.replace(/[^\d+]/g, '')}`}>
                  {t(`${info.contactName || t('যোগাযোগ', 'contact')}-কে কল করো`, `Call ${info.contactName || 'contact'}`)}
                </a>
              )}
            </div>
          </div>

          <div className="main em-phrases">
            <h2 className="section-title em-head">{t('জরুরি বাক্য', 'Emergency phrases')}</h2>
            {emergencyPhrases.map(p => (
              <PhraseCard key={p.id} phrase={p} showPractice={false} showFav={false} className="row-phrase" />
            ))}
          </div>
        </div>
      </div>
      <ShowToKoreanModal ko={show} sub={t('এই ঠিকানায় যেতে চাই / আমি এখানে থাকি', 'I want to go to this address / I live here')} onClose={() => setShow(null)} />
    </>
  );
}
