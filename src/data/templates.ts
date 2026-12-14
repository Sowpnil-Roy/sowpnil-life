import type { MessageTemplate } from './types';

export const templates: MessageTemplate[] = [
  {
    id: 'prof-email', title: 'Professor-কে email (general)', to: 'professor',
    note: 'Formal email। [বিষয়]-এর জায়গায় কী বলতে চাও লেখো (Korean-এ, Papago দিয়ে check করে)।',
    // i18n-ok: Korean body; [..] = placeholder key (TemplatesPage e English label dekhay)
    body: `교수님께,

안녕하십니까, 교수님. 스마트팜학과 석사과정 [নাম]입니다.

[বিষয়]

바쁘신 와중에 읽어 주셔서 감사합니다.
[নাম] 드림`,
  },
  {
    id: 'prof-meeting', title: 'Professor-এর সাথে meeting চাওয়া', to: 'professor',
    note: '“[বিষয়] নিয়ে কিছু জিজ্ঞেস করতে চাই। [তারিখ] [সময়]-এ একটু দেখা করতে পারি?”',
    // i18n-ok: Korean body; [..] = placeholder key (TemplatesPage e English label dekhay)
    body: `교수님, 안녕하십니까. [নাম]입니다.

[বিষয়]에 대해 여쭤보고 싶은 것이 있습니다.
혹시 [তারিখ] [সময়]에 잠시 찾아뵈어도 될까요?

감사합니다.
[নাম] 드림`,
  },
  {
    id: 'prof-sick', title: 'অসুস্থ, আজ lab-এ আসতে পারবো না', to: 'professor',
    note: '“দুঃখিত, অসুস্থ তাই আজ lab-এ যেতে পারবো না। Hospital থেকে এসে আবার জানাবো।”',
    // i18n-ok: Korean body; [..] = placeholder key (TemplatesPage e English label dekhay)
    body: `교수님, 안녕하십니까. [নাম]입니다.

죄송하지만 몸이 아파서 오늘 연구실에 나가기 어려울 것 같습니다.
병원에 다녀온 후 다시 연락드리겠습니다.

죄송합니다.
[নাম] 올림`,
  },
  {
    id: 'lab-late', title: 'Lab group-এ: দেরি হবে', to: 'senior',
    note: '“দুঃখিত, আজ [সময়] নাগাদ lab-এ পৌঁছাবো।”',
    // i18n-ok: Korean body; [..] = placeholder key (TemplatesPage e English label dekhay)
    body: `안녕하세요, [নাম]입니다.
죄송하지만 오늘 [সময়]쯤 연구실에 도착할 것 같습니다.
늦어서 죄송합니다! 🙏`,
  },
  {
    id: 'senior-help', title: 'Senior-কে KakaoTalk: সাহায্য চাওয়া', to: 'senior',
    note: '“Senior, আমি [নাম]। সময় থাকলে [বিষয়]-এ একটু সাহায্য করবেন?”',
    // i18n-ok: Korean body; [..] = placeholder key (TemplatesPage e English label dekhay)
    body: `선배님, 안녕하세요! [নাম]입니다 😊
혹시 시간 괜찮으시면 [বিষয়] 좀 도와주실 수 있을까요?
감사합니다!`,
  },
  {
    id: 'senior-thanks', title: 'Senior-কে ধন্যবাদ', to: 'senior',
    note: '“আজ [বিষয়]-এ সাহায্য করার জন্য অনেক ধন্যবাদ! অনেক কিছু শিখলাম। পরের বার coffee আমার পক্ষ থেকে!”',
    // i18n-ok: Korean body; [..] = placeholder key (TemplatesPage e English label dekhay)
    body: `선배님, 오늘 [বিষয়] 도와주셔서 정말 감사합니다! 🙏
덕분에 많이 배웠어요. 다음에 커피 한잔 살게요! ☕`,
  },
  {
    id: 'landlord-repair', title: 'Landlord / dorm: কিছু নষ্ট', to: 'landlord',
    note: '“[ঘর] নম্বর room-এ থাকি। [জিনিস] নষ্ট হয়ে গেছে। কবে ঠিক করা যাবে?” — [জিনিস] Korean-এ লেখো: 난방 (heater), 온수 (গরম পানি), 에어컨, 세탁기, 문 (দরজা)।',
    // i18n-ok: Korean body; [..] = placeholder key (TemplatesPage e English label dekhay)
    body: `안녕하세요, [ঘর]호에 사는 [নাম]입니다.
[জিনিস]이/가 고장 나서 연락드립니다.
언제 수리가 가능할까요?
감사합니다.`,
  },
  {
    id: 'office-doc', title: 'Department office: document চাওয়া', to: 'office',
    note: '“আমি Smart Farm department-এর Master\'s student [নাম] (student ID [학번])। [কাগজ] issue করতে চাই।” — [কাগজ]: 재학증명서 (enrollment cert), 성적증명서 (transcript)।',
    // i18n-ok: Korean body; [..] = placeholder key (TemplatesPage e English label dekhay)
    body: `안녕하세요. 스마트팜학과 석사과정 [নাম]입니다. (학번: [학번])
[কাগজ] 발급을 부탁드리고 싶습니다.
어떻게 신청하면 되는지 알려 주시면 감사하겠습니다.

[নাম] 드림`,
  },
];

export const templateTo: Record<MessageTemplate['to'], string> = {
  professor: '👨‍🏫 Professor',
  senior: '🧑‍🔬 Senior / Lab',
  landlord: '🏠 Landlord / Dorm',
  office: '🏢 Office',
};
