import type { AppInfo, BudgetGroup, Currency, SetupStep } from './types';

/*
 * ⚠️ Ekhane kono dam/fee/stipend er amount nei: shob amount 0 theke shuru, tumi nije dibe.
 * Fee, niyom ar rate change hote pare: GNU International Office, HiKorea ba embassy theke confirm koro.
 */

export const moneyDisclaimer =
  'ফি, নিয়ম আর rate বদলে যেতে পারে। চূড়ান্ত তথ্য GNU International Office, HiKorea বা embassy থেকে নিশ্চিত করো।';

export const currencies: { id: Currency; symbol: string; label: string }[] = [
  { id: 'KRW', symbol: '₩', label: '₩ KRW' },
  { id: 'BDT', symbol: '৳', label: '৳ BDT' },
  { id: 'USD', symbol: '$', label: '$ USD' },
];

/* ============ 🎓 Scholarship ============ */

export type CoverAnswer = 'yes' | 'no' | 'unknown';

export const coverItems: { id: string; label: string; qBn: string; qEn: string }[] = [
  {
    id: 'tuition',
    label: 'Tuition',
    qBn: 'Tuition fee পুরোটা cover করে কি না?',
    qEn: 'Does the scholarship cover the full tuition fee?',
  },
  {
    id: 'dorm',
    label: 'Dorm',
    qBn: 'Dorm fee cover করে কি না?',
    qEn: 'Does the scholarship cover the dormitory fee?',
  },
  {
    id: 'flight',
    label: 'Flight ticket',
    qBn: 'Flight ticket cover করে কি না? কীভাবে/কবে reimburse হয়?',
    qEn: 'Is the flight ticket covered, and if so, how and when is it reimbursed?',
  },
  {
    id: 'insurance',
    label: 'Health insurance',
    qBn: 'Health insurance (NHIS) premium cover করে কি না?',
    qEn: 'Does the scholarship cover the National Health Insurance (NHIS) premium?',
  },
  {
    id: 'korean',
    label: 'Korean language course',
    qBn: 'Korean language course cover করে কি না?',
    qEn: 'Is a Korean language course included or covered?',
  },
  {
    id: 'settlement',
    label: 'Settlement/arrival allowance',
    qBn: 'Settlement/arrival allowance আছে কি না? থাকলে কবে পাবো?',
    qEn: 'Is there a settlement or arrival allowance, and when would it be paid?',
  },
];

export const alwaysQuestions: { bn: string; en: string }[] = [
  {
    bn: 'প্রথম stipend কবে পাবো? পৌঁছানোর আগে না পরে?',
    en: 'When will the first stipend be paid: before or after my arrival?',
  },
  {
    bn: 'Dorm deposit/fee কবে আর কীভাবে দিতে হবে?',
    en: 'When and how should I pay the dormitory deposit or fee?',
  },
  {
    bn: 'Health insurance premium-এ student discount আছে কি না?',
    en: 'Is there a student discount on the health insurance premium?',
  },
  {
    bn: 'Airport থেকে pickup/orientation আছে কি না?',
    en: 'Is there an airport pickup or an orientation for new international students?',
  },
];

/** [name] ar [scholarshipName] puron hoy; [questions] e numbered list boshe */
export const officeEmail = {
  subject: 'Questions about scholarship and arrival – [name], Smart Farm (March 2027)',
  body: `Dear International Office,

My name is [name], an incoming master's student in the Department of Smart Farm (March 2027) under the [scholarshipName]. I would like to clarify a few points before my arrival:

[questions]

Thank you very much for your help.

Best regards,
[name]`,
};

/* ============ 💵 Budget ============ */

const line = (id: string, label: string, currency: Currency, note?: string) => ({
  id,
  label,
  amount: 0,
  currency,
  ...(note ? { note } : {}),
});

export const budgetGroups: BudgetGroup[] = [
  {
    id: 'predeparture',
    title: '🇧🇩 বাংলাদেশে, যাওয়ার আগে',
    hint: 'সব amount 0: agency/embassy/airline থেকে দাম জেনে নিজে বসাও।',
    lines: [
      line('pre-passport', 'Passport/renewal', 'BDT'),
      line('pre-visa', 'Visa fee', 'BDT', 'Embassy থেকে নিশ্চিত করো'),
      line('pre-medical', 'Medical/TB test', 'BDT'),
      line('pre-attest', 'Document attestation/apostille', 'BDT'),
      line('pre-flight', 'Flight ticket', 'BDT', 'Scholarship cover করে কি না দেখো'),
      line('pre-luggage', 'Luggage/shopping (jacket, মসলা ইত্যাদি)', 'BDT'),
      line('pre-cash', 'KRW cash to carry', 'KRW', 'Cash Plan page দেখো'),
    ],
  },
  {
    id: 'firstMonths',
    title: '🏁 কোরিয়ায় প্রথম 1–2 মাস (এককালীন)',
    hint: 'একবারই লাগবে। Dorm/ARC fee University বা HiKorea থেকে নিশ্চিত করো।',
    lines: [
      line('first-dorm', 'Dorm deposit/fee', 'KRW', 'International Office থেকে নিশ্চিত করো'),
      line('first-arc', 'ARC fee', 'KRW', 'HiKorea থেকে নিশ্চিত করো'),
      line('first-sim', 'SIM/phone setup', 'KRW'),
      line('first-bedding', 'Bedding (blanket, pillow)', 'KRW'),
      line('first-kitchen', 'Kitchen items', 'KRW'),
      line('first-winter', 'Winter clothes', 'KRW'),
      line('first-books', 'Textbook/stationery', 'KRW'),
      line('first-emergency', 'Emergency fund', 'KRW'),
    ],
  },
  {
    id: 'monthly',
    title: '🔁 প্রতি মাসে',
    hint: 'প্রতি মাসের খরচ। Stipend Scholarship page থেকে আসে।',
    lines: [
      line('mon-dorm', 'Dorm/rent', 'KRW'),
      line('mon-food', 'Food', 'KRW'),
      line('mon-phone', 'Phone bill', 'KRW'),
      line('mon-transport', 'Transport (bus/T-money)', 'KRW'),
      line('mon-nhis', 'Health insurance (NHIS) premium', 'KRW', 'NHIS/International Office থেকে নিশ্চিত করো'),
      line('mon-personal', 'Personal/toiletries', 'KRW'),
      line('mon-home', 'Send money home (optional)', 'KRW'),
      line('mon-others', 'Others', 'KRW'),
    ],
  },
];

/* ============ 💱 Converter ============ */

/** Korean won er note (amount noy, note er mul ta) */
export const wonNotes = [1000, 5000, 10000, 50000];

/* ============ 💴 Cash plan ============ */

export const cashHowMuch =
  'প্রথম কিছু দিনের জন্য প্রায় 300–500 USD-এর সমান cash নিয়ে যাওয়া সাধারণ ব্যাপার। Stipend/bank setup হতে দেরি হতে পারে, তাই এটা কাজে লাগে।';

export const cashCards:{ id: string; icon: string; title: string; body: string[] }[] = [
  {
    id: 'where',
    icon: '🏦',
    title: 'কোথায় exchange করবে',
    body: [
      'বাংলাদেশে authorized money changer/bank থেকে USD নাও।',
      'কোরিয়ায় airport বা bank-এ USD → KRW করা যায়। Rate তুলনা করো।',
    ],
  },
  {
    id: 'rules',
    icon: '📜',
    title: 'Bangladesh Bank-এর নিয়ম',
    body: [
      'কতটুকু বৈদেশিক মুদ্রা সাথে নেওয়া যায় আর passport endorsement লাগবে কি না, bank/money changer থেকে নিশ্চিত করো।',
    ],
  },
  {
    id: 'safety',
    icon: '🔐',
    title: 'Safety',
    body: [
      'Cash 2–3 জায়গায় ভাগ করে রাখো।',
      'Card-এর photo/number আলাদা করে লিখে রাখো।',
      'International debit card (dual currency) থাকলে backup হিসেবে রাখো।',
    ],
  },
];

export const cashChecklist: { id: string; title: string }[] = [
  { id: 'cash-usd', title: 'USD কিনেছি' },
  { id: 'cash-endorse', title: 'Passport-এ endorsement (দরকার হলে)' },
  { id: 'cash-split', title: 'Cash ভাগ করে রেখেছি' },
  { id: 'cash-contact', title: 'Emergency contact লিখে রেখেছি' },
];

/* ============ ✅ Arrival setup (ager "First 30 Days" er shob item ekhane) ============ */
// "c-..." id gulo purono First 30 Days er id; same rakha hoyeche jate purono tick thake.

export const setupPhases: { id: SetupStep['phase']; title: string; hint: string }[] = [
  { id: 'before', title: '🇧🇩 বাংলাদেশে থাকতেই', hint: 'Flight-এর আগে' },
  { id: 'day1', title: '🛬 Day 1–3', hint: 'পৌঁছানোর প্রথম কিছু দিন' },
  { id: 'week1', title: '📅 Week 1–2', hint: 'University আর bank' },
  { id: 'within90', title: '⏳ 90 দিনের মধ্যে (অবশ্যই)', hint: 'পৌঁছানোর 90 দিনের মধ্যে' },
  { id: 'afterArc', title: '🪪 ARC পাওয়ার পর', hint: 'ARC হাতে পেলে' },
];

export const setupSteps: SetupStep[] = [
  /* ---- Before ---- */
  {
    id: 's-docs',
    phase: 'before',
    icon: '📄',
    title: 'সব document-এর scan Google Drive-এ রাখো',
    detail: 'আসল কাগজগুলো hand luggage-এ রাখো, scan copy cloud-এ। হারিয়ে গেলে কাজে লাগবে।',
    docs: ['Passport', 'Visa', 'Admission letter', 'Scholarship letter', 'Transcripts', 'Certificates'],
  },
  {
    id: 's-photo',
    phase: 'before',
    icon: '📷',
    title: 'Passport size photo (white background, 3.5×4.5cm) 10–15 কপি',
    detail: 'ARC, student ID, bank ইত্যাদিতে লাগবে। Digital copy-ও phone-এ রাখো।',
  },
  {
    id: 'c-apps',
    phase: 'before',
    icon: '📱',
    title: 'Apps install করো',
    detail: 'Naver Map, KakaoTalk, Papago বাংলাদেশ থেকেই install করে চালানো শেখো।',
    link: { label: '📱 Apps list', url: '/money/apps' },
  },
  {
    id: 's-address',
    phase: 'before',
    icon: '🏠',
    title: 'Dorm address কোরিয়ান ভাষায় লিখে রাখো',
    detail: 'Taxi driver-কে দেখানোর জন্য। Emergency page-এও কোরিয়ান address save করে রাখতে পারো।',
    link: { label: '🚨 Emergency page', url: '/emergency' },
  },

  /* ---- Day 1–3 ---- */
  {
    id: 'c-sim',
    phase: 'day1',
    icon: '📶',
    title: 'SIM card (airport বা দোকান)',
    detail: 'Airport-এ prepaid SIM বা eSIM নাও। ARC হওয়ার পর postpaid plan-এ যাওয়া সহজ।',
    docs: ['Passport'],
    ko: '유심 카드 사고 싶어요',
    rom: 'yusim kadeu sago sipeoyo',
    bn: 'SIM card কিনতে চাই',
  },
  {
    id: 'c-tmoney',
    phase: 'day1',
    icon: '🚌',
    title: 'T-money transport card কেনো (convenience store)',
    detail: 'Airport/convenience store (GS25, CU) থেকে কেনো, cash দিয়ে recharge করো। Bus-এ ওঠার আর নামার সময় tap করবে।',
    ko: '티머니 카드 주세요',
    rom: 'timeoni kadeu juseyo',
    bn: 'T-money card দিন',
  },
  {
    id: 'c-dorm',
    phase: 'day1',
    icon: '🏠',
    title: 'Dorm check-in',
    detail: 'Dorm payment receipt-ও সাথে রাখো। Room-এর নিয়ম, WiFi, laundry জিজ্ঞেস করো।',
    docs: ['Passport', 'Admission letter'],
  },
  {
    id: 's-kakao',
    phase: 'day1',
    icon: '💬',
    title: 'KakaoTalk-এ কোরিয়ান number দিয়ে account verify',
    detail: 'Lab আর dorm-এর group KakaoTalk-এ হয়। কোরিয়ান SIM পাওয়ার পর number verify করো।',
  },

  /* ---- Week 1–2 ---- */
  {
    id: 'c-studentid',
    phase: 'week1',
    icon: '🎓',
    title: 'University registration, student ID (학생증)',
    detail: 'Registration-এর পর international office বা student center থেকে। কিছু university-তে bank card-এর সাথে একসাথে হয়।',
    docs: ['Passport', 'Admission letter', 'Photo'],
  },
  {
    id: 'c-office',
    phase: 'week1',
    icon: '🏢',
    title: 'Department office (학과 사무실)-এ report',
    detail: 'Department office-এ নাম register করো, lab-এর location, professor-এর সাথে meeting time জেনে নাও।',
  },
  {
    id: 'c-lab',
    phase: 'week1',
    icon: '🙇',
    title: 'Professor আর lab member-দের সাথে পরিচয়',
    detail: 'Lab phrase category আর 🎓 Academic Prep → Lab Culture দেখো।',
    ko: '처음 뵙겠습니다. 잘 부탁드립니다.',
    rom: 'cheoeum boepgetseumnida. jal butakdeurimnida.',
    bn: 'প্রথম দেখা। আপনাদের সাহায্য কামনা করি।',
  },
  {
    id: 'c-cert',
    phase: 'week1',
    icon: '🖨️',
    title: 'Enrollment certificate (재학증명서) print',
    detail: 'University portal / kiosk থেকে। ARC আর bank-এর জন্য লাগবে।',
  },
  {
    id: 'c-bank',
    phase: 'week1',
    icon: '🏦',
    title: 'Bank account (campus-এ NH Nonghyup বেশি চলে)',
    detail:
      'ARC ছাড়া account খোলা যায় কি না বা limited account দেয় কি না, bank-এ জিজ্ঞেস করো। ARC পাওয়ার পর full account/card upgrade করো।',
    docs: ['Passport', 'Certificate of enrollment / student ID', 'Korean phone number', 'ARC (থাকলে)'],
    ko: '계좌를 만들고 싶어요',
    rom: 'gyejwareul mandeulgo sipeoyo',
    bn: 'Bank account খুলতে চাই',
  },
  {
    id: 'c-garbage',
    phase: 'week1',
    icon: '🗑️',
    title: 'Garbage rule + 종량제 봉투 কেনা',
    detail: 'Dorm-এ কোথায় কী ফেলতে হয় জেনে নাও। এলাকার general waste bag convenience store-এ পাওয়া যায়।',
    link: { label: '🗑️ Garbage guide', url: '/garbage' },
  },
  {
    id: 'c-near',
    phase: 'week1',
    icon: '📍',
    title: 'কাছাকাছি দরকারি জায়গা খোঁজো',
    detail: 'Hospital, pharmacy (약국), halal/Asian grocery, mosque বা prayer room, bus stop।',
  },
  {
    id: 'c-emergency',
    phase: 'week1',
    icon: '🚨',
    title: 'Emergency number + address save',
    detail: '112, 119, 1345 save করো। Emergency page-এ নিজের dorm address কোরিয়ান ভাষায় লিখে রাখো।',
    link: { label: '🚨 Emergency page', url: '/emergency' },
  },
  {
    id: 'c-embassy',
    phase: 'week1',
    icon: '🇧🇩',
    title: 'Bangladesh Embassy (Seoul) contact save',
    detail: 'Official website থেকে phone/email save করো। Passport হারিয়ে গেলে লাগবে।',
  },

  /* ---- Within 90 days ---- */
  {
    id: 'c-arc',
    phase: 'within90',
    icon: '🪪',
    title: 'ARC (외국인등록증) apply',
    detail:
      'HiKorea-তে appointment নিয়ে immigration office-এ যাও। পৌঁছানোর 90 দিনের মধ্যে করতে হবে। Immigration helpline 1345 (foreign language support আছে)।',
    docs: [
      'Passport',
      'ARC application form',
      'Photo',
      'Fee',
      'Certificate of enrollment',
      'Residence proof (dorm certificate)',
    ],
    ko: '외국인 등록을 하고 싶어요',
    rom: 'oegugin deungnogeul hago sipeoyo',
    bn: 'ARC-এর জন্য register করতে চাই',
    link: { label: 'HiKorea', url: 'https://www.hikorea.go.kr' },
  },

  /* ---- After ARC ---- */
  {
    id: 'c-insurance',
    phase: 'afterArc',
    icon: '🏥',
    title: 'Health insurance (NHIS / 국민건강보험)',
    detail:
      'International student-দের জন্য বাধ্যতামূলক। Enrollment আর monthly premium/discount International Office বা NHIS থেকে নিশ্চিত করো, premium Budget-এ যোগ করো। Premium সময়মতো pay না করলে visa extension-এ সমস্যা হতে পারে।',
    ko: '건강보험 가입 확인하고 싶어요',
    rom: 'geongangboheom gaip hwaginhago sipeoyo',
    bn: 'Health insurance enrollment check করতে চাই',
    link: { label: '💵 Budget', url: '/money/budget' },
  },
  {
    id: 's-bank-arc',
    phase: 'afterArc',
    icon: '🏦',
    title: 'Bank-এ ARC update, debit card/mobile banking চালু',
    detail: 'ARC নিয়ে bank-এ যাও, account-এর limit থাকলে তুলে নাও, app/online banking চালু করো।',
    docs: ['ARC', 'Passport', 'Bank book (통장)'],
  },
  {
    id: 's-coupang',
    phase: 'afterArc',
    icon: '📦',
    title: 'Coupang account (ARC/কোরিয়ান bank card লাগে)',
    detail: 'Online shopping-এর জন্য। কোরিয়ান phone number আর bank card দিয়ে verify করতে হয়।',
  },
  {
    id: 'c-phone',
    phase: 'afterArc',
    icon: '📱',
    title: 'Phone plan (দরকার হলে postpaid-এ change)',
    detail: 'ARC পেলে সস্তা plan (알뜰폰) নিতে পারো। কোরিয়ান number ছাড়া অনেক app/bank verify হয় না।',
  },
  {
    id: 'c-backup',
    phase: 'afterArc',
    icon: '💾',
    title: 'Passport/ARC-এর copy + এই website-এর backup',
    detail: 'Document-এর photo cloud-এ রাখো। Settings → Backup export করো।',
    link: { label: '⚙️ Settings', url: '/settings' },
  },
];

/** Arrival theke ARC er deadline (din) */
export const ARC_DEADLINE_DAYS = 90;

/* ============ 📱 Apps ============ */

export const appGroups: { id: AppInfo['when']; title: string }[] = [
  { id: 'now', title: '🇧🇩 এখনই (বাংলাদেশ থেকেই)' },
  { id: 'arrival', title: '🛬 পৌঁছানোর পর' },
  { id: 'afterArc', title: '🪪 ARC / bank-এর পর' },
];

export const apps: AppInfo[] = [
  { id: 'naver-map', icon: '🗺️', name: 'Naver Map', when: 'now', why: 'কোরিয়ায় Google Maps ভালো কাজ করে না; bus/হাঁটার route-এর জন্য সেরা' },
  { id: 'kakao-map', icon: '🗺️', name: 'KakaoMap', when: 'now', why: 'বিকল্প map, bus arrival time ভালো দেখায়' },
  { id: 'kakaotalk', icon: '💬', name: 'KakaoTalk', when: 'now', why: 'কোরিয়ায় সবাই এটা ব্যবহার করে; lab group-ও এখানে' },
  { id: 'papago', icon: '🌐', name: 'Papago', when: 'now', why: 'Naver-এর translator; camera দিয়ে menu/sign translate' },
  { id: 'kakao-t', icon: '🚕', name: 'Kakao T', when: 'arrival', why: 'Taxi ডাকার জন্য', tip: 'কোরিয়ান number লাগে' },
  { id: 'coupang', icon: '📦', name: 'Coupang', when: 'afterArc', why: 'Online shopping, দ্রুত delivery', tip: 'ARC + কোরিয়ান bank card লাগে' },
];

export const appsTip = 'অনেক কোরিয়ান app-এ কোরিয়ান phone number দিয়ে verify করতে হয়, তাই SIM পাওয়ার পর setup শেষ করো।';
