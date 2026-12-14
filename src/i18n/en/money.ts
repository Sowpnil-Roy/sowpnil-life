// 🌐 Bangla (data te jemon lekha) → English. Key hubohu data file er string er moto hote hobe.
// src/data/money.ts er shob Bangla lekha (Money & Setup, Budget, Cash Plan, Arrival Setup, Apps).
const en: Record<string, string> = {
  'ফি, নিয়ম আর rate বদলে যেতে পারে। চূড়ান্ত তথ্য GNU International Office, HiKorea বা embassy থেকে নিশ্চিত করো।':
    'Fees, rules and rates can change. Confirm the final details with the GNU International Office, HiKorea or the embassy.',
  'Tuition fee পুরোটা cover করে কি না?':
    'Does the scholarship cover the full tuition fee?',
  'Dorm fee cover করে কি না?':
    'Does the scholarship cover the dormitory fee?',
  'Flight ticket cover করে কি না? কীভাবে/কবে reimburse হয়?':
    'Is the flight ticket covered, and if so, how and when is it reimbursed?',
  'Health insurance (NHIS) premium cover করে কি না?':
    'Does the scholarship cover the National Health Insurance (NHIS) premium?',
  'Korean language course cover করে কি না?':
    'Is a Korean language course included or covered?',
  'Settlement/arrival allowance আছে কি না? থাকলে কবে পাবো?':
    'Is there a settlement or arrival allowance, and when would it be paid?',
  'প্রথম stipend কবে পাবো? পৌঁছানোর আগে না পরে?':
    'When will the first stipend be paid: before or after my arrival?',
  'Dorm deposit/fee কবে আর কীভাবে দিতে হবে?':
    'When and how should I pay the dormitory deposit or fee?',
  'Health insurance premium-এ student discount আছে কি না?':
    'Is there a student discount on the health insurance premium?',
  'Airport থেকে pickup/orientation আছে কি না?':
    'Is there an airport pickup or an orientation for new international students?',
  '🇧🇩 বাংলাদেশে, যাওয়ার আগে':
    '🇧🇩 In Bangladesh, before leaving',
  'সব amount 0: agency/embassy/airline থেকে দাম জেনে নিজে বসাও।':
    'All amounts start at 0: check prices with the agency/embassy/airline and enter them yourself.',
  'Embassy থেকে নিশ্চিত করো':
    'Confirm with the embassy',
  'Scholarship cover করে কি না দেখো':
    'Check if the scholarship covers it',
  'Luggage/shopping (jacket, মসলা ইত্যাদি)':
    'Luggage/shopping (jacket, spices, etc.)',
  'Cash Plan page দেখো':
    'See the Cash Plan page',
  '🏁 কোরিয়ায় প্রথম 1–2 মাস (এককালীন)':
    '🏁 First 1–2 months in Korea (one-time)',
  'একবারই লাগবে। Dorm/ARC fee University বা HiKorea থেকে নিশ্চিত করো।':
    'Needed only once. Confirm dorm/ARC fees with the university or HiKorea.',
  'International Office থেকে নিশ্চিত করো':
    'Confirm with the International Office',
  'HiKorea থেকে নিশ্চিত করো':
    'Confirm with HiKorea',
  '🔁 প্রতি মাসে':
    '🔁 Every month',
  'প্রতি মাসের খরচ। Stipend Scholarship page থেকে আসে।':
    'Monthly costs. The stipend comes from the Scholarship page.',
  'NHIS/International Office থেকে নিশ্চিত করো':
    'Confirm with NHIS/International Office',
  'প্রথম কিছু দিনের জন্য প্রায় 300–500 USD-এর সমান cash নিয়ে যাওয়া সাধারণ ব্যাপার। Stipend/bank setup হতে দেরি হতে পারে, তাই এটা কাজে লাগে।':
    'It is common to bring cash worth about 300–500 USD for the first few days. Setting up the stipend/bank can take time, so it helps.',
  'কোথায় exchange করবে':
    'Where to exchange',
  'বাংলাদেশে authorized money changer/bank থেকে USD নাও।':
    'In Bangladesh, buy USD from an authorized money changer or bank.',
  'কোরিয়ায় airport বা bank-এ USD → KRW করা যায়। Rate তুলনা করো।':
    'In Korea you can change USD → KRW at the airport or a bank. Compare rates.',
  'Bangladesh Bank-এর নিয়ম':
    'Bangladesh Bank rules',
  'কতটুকু বৈদেশিক মুদ্রা সাথে নেওয়া যায় আর passport endorsement লাগবে কি না, bank/money changer থেকে নিশ্চিত করো।':
    'Confirm with the bank/money changer how much foreign currency you can carry and whether you need a passport endorsement.',
  'Cash 2–3 জায়গায় ভাগ করে রাখো।':
    'Split your cash across 2–3 places.',
  'Card-এর photo/number আলাদা করে লিখে রাখো।':
    'Write down your card photos/numbers separately.',
  'International debit card (dual currency) থাকলে backup হিসেবে রাখো।':
    'If you have an international debit card (dual currency), keep it as a backup.',
  'USD কিনেছি':
    'Bought USD',
  'Passport-এ endorsement (দরকার হলে)':
    'Passport endorsement (if needed)',
  'Cash ভাগ করে রেখেছি':
    'Split the cash',
  'Emergency contact লিখে রেখেছি':
    'Wrote down emergency contacts',
  '🇧🇩 বাংলাদেশে থাকতেই':
    '🇧🇩 While still in Bangladesh',
  'Flight-এর আগে':
    'Before the flight',
  'পৌঁছানোর প্রথম কিছু দিন':
    'The first few days after arrival',
  'University আর bank':
    'University and bank',
  '⏳ 90 দিনের মধ্যে (অবশ্যই)':
    '⏳ Within 90 days (required)',
  'পৌঁছানোর 90 দিনের মধ্যে':
    'Within 90 days of arrival',
  '🪪 ARC পাওয়ার পর':
    '🪪 After getting your ARC',
  'ARC হাতে পেলে':
    'Once you have your ARC',
  'সব document-এর scan Google Drive-এ রাখো':
    'Save scans of all documents to Google Drive',
  'আসল কাগজগুলো hand luggage-এ রাখো, scan copy cloud-এ। হারিয়ে গেলে কাজে লাগবে।':
    'Keep the originals in your hand luggage and scan copies in the cloud. Useful if anything gets lost.',
  'Passport size photo (white background, 3.5×4.5cm) 10–15 কপি':
    'Passport-size photos (white background, 3.5×4.5cm), 10–15 copies',
  'ARC, student ID, bank ইত্যাদিতে লাগবে। Digital copy-ও phone-এ রাখো।':
    'Needed for ARC, student ID, bank, etc. Keep a digital copy on your phone too.',
  'Apps install করো':
    'Install apps',
  'Naver Map, KakaoTalk, Papago বাংলাদেশ থেকেই install করে চালানো শেখো।':
    'Install Naver Map, KakaoTalk and Papago while still in Bangladesh and learn to use them.',
  'Dorm address কোরিয়ান ভাষায় লিখে রাখো':
    'Write down your dorm address in Korean',
  'Taxi driver-কে দেখানোর জন্য। Emergency page-এও কোরিয়ান address save করে রাখতে পারো।':
    'To show taxi drivers. You can also save your Korean address on the Emergency page.',
  'SIM card (airport বা দোকান)':
    'SIM card (airport or shop)',
  'Airport-এ prepaid SIM বা eSIM নাও। ARC হওয়ার পর postpaid plan-এ যাওয়া সহজ।':
    'Get a prepaid SIM or eSIM at the airport. Switching to a postpaid plan is easier after you get your ARC.',
  'SIM card কিনতে চাই':
    'I want to buy a SIM card',
  'T-money transport card কেনো (convenience store)':
    'Buy a T-money transport card (convenience store)',
  'Airport/convenience store (GS25, CU) থেকে কেনো, cash দিয়ে recharge করো। Bus-এ ওঠার আর নামার সময় tap করবে।':
    'Buy one at the airport or a convenience store (GS25, CU) and top it up with cash. Tap it when getting on and off the bus.',
  'T-money card দিন':
    'A T-money card, please',
  'Dorm payment receipt-ও সাথে রাখো। Room-এর নিয়ম, WiFi, laundry জিজ্ঞেস করো।':
    'Bring your dorm payment receipt too. Ask about room rules, WiFi and laundry.',
  'KakaoTalk-এ কোরিয়ান number দিয়ে account verify':
    'Verify your KakaoTalk account with a Korean number',
  'Lab আর dorm-এর group KakaoTalk-এ হয়। কোরিয়ান SIM পাওয়ার পর number verify করো।':
    'Lab and dorm groups are on KakaoTalk. Verify your number once you get a Korean SIM.',
  'Registration-এর পর international office বা student center থেকে। কিছু university-তে bank card-এর সাথে একসাথে হয়।':
    'From the international office or student center after registration. At some universities it comes together with a bank card.',
  'Department office (학과 사무실)-এ report':
    'Report to the department office (학과 사무실)',
  'Department office-এ নাম register করো, lab-এর location, professor-এর সাথে meeting time জেনে নাও।':
    'Register your name at the department office and find out the lab location and when to meet your professor.',
  'Professor আর lab member-দের সাথে পরিচয়':
    'Meet your professor and lab members',
  'Lab phrase category আর 🎓 Academic Prep → Lab Culture দেখো।':
    'See the Lab phrase category and 🎓 Academic Prep → Lab Culture.',
  'প্রথম দেখা। আপনাদের সাহায্য কামনা করি।':
    'Nice to meet you. I look forward to working with you.',
  'University portal / kiosk থেকে। ARC আর bank-এর জন্য লাগবে।':
    'From the university portal or a kiosk. Needed for ARC and the bank.',
  'Bank account (campus-এ NH Nonghyup বেশি চলে)':
    'Bank account (NH Nonghyup is common on campus)',
  'ARC ছাড়া account খোলা যায় কি না বা limited account দেয় কি না, bank-এ জিজ্ঞেস করো। ARC পাওয়ার পর full account/card upgrade করো।':
    'Ask the bank whether you can open an account, or a limited one, without an ARC. Upgrade to a full account/card after you get your ARC.',
  'ARC (থাকলে)':
    'ARC (if you have it)',
  'Bank account খুলতে চাই':
    'I want to open a bank account',
  'Garbage rule + 종량제 봉투 কেনা':
    'Garbage rules + buy 종량제 봉투 (trash bags)',
  'Dorm-এ কোথায় কী ফেলতে হয় জেনে নাও। এলাকার general waste bag convenience store-এ পাওয়া যায়।':
    'Find out what goes where in the dorm. Local general waste bags are sold at convenience stores.',
  'কাছাকাছি দরকারি জায়গা খোঁজো':
    'Find useful places nearby',
  'Hospital, pharmacy (약국), halal/Asian grocery, mosque বা prayer room, bus stop।':
    'Hospital, pharmacy (약국), halal/Asian grocery, mosque or prayer room, bus stop.',
  '112, 119, 1345 save করো। Emergency page-এ নিজের dorm address কোরিয়ান ভাষায় লিখে রাখো।':
    'Save 112, 119 and 1345. Write your dorm address in Korean on the Emergency page.',
  'Official website থেকে phone/email save করো। Passport হারিয়ে গেলে লাগবে।':
    'Save the phone/email from the official website. You will need it if you lose your passport.',
  'HiKorea-তে appointment নিয়ে immigration office-এ যাও। পৌঁছানোর 90 দিনের মধ্যে করতে হবে। Immigration helpline 1345 (foreign language support আছে)।':
    'Book an appointment on HiKorea and go to the immigration office. Must be done within 90 days of arrival. Immigration helpline 1345 (foreign language support available).',
  'ARC-এর জন্য register করতে চাই':
    'I want to register for an ARC',
  'International student-দের জন্য বাধ্যতামূলক। Enrollment আর monthly premium/discount International Office বা NHIS থেকে নিশ্চিত করো, premium Budget-এ যোগ করো। Premium সময়মতো pay না করলে visa extension-এ সমস্যা হতে পারে।':
    'Mandatory for international students. Confirm enrollment and the monthly premium/discount with the International Office or NHIS, and add the premium to your Budget. Not paying the premium on time can cause problems with visa extension.',
  'Health insurance enrollment check করতে চাই':
    'I want to check my health insurance enrollment',
  'Bank-এ ARC update, debit card/mobile banking চালু':
    'Update your ARC at the bank, turn on debit card/mobile banking',
  'ARC নিয়ে bank-এ যাও, account-এর limit থাকলে তুলে নাও, app/online banking চালু করো।':
    'Take your ARC to the bank, remove any account limits and turn on app/online banking.',
  'Coupang account (ARC/কোরিয়ান bank card লাগে)':
    'Coupang account (needs ARC/Korean bank card)',
  'Online shopping-এর জন্য। কোরিয়ান phone number আর bank card দিয়ে verify করতে হয়।':
    'For online shopping. You need a Korean phone number and bank card to verify.',
  'Phone plan (দরকার হলে postpaid-এ change)':
    'Phone plan (switch to postpaid if needed)',
  'ARC পেলে সস্তা plan (알뜰폰) নিতে পারো। কোরিয়ান number ছাড়া অনেক app/bank verify হয় না।':
    'With an ARC you can get a cheaper plan (알뜰폰). Many apps/banks cannot be verified without a Korean number.',
  'Passport/ARC-এর copy + এই website-এর backup':
    'Copies of passport/ARC + backup of this website',
  'Document-এর photo cloud-এ রাখো। Settings → Backup export করো।':
    'Keep photos of your documents in the cloud. Export a backup from Settings → Backup.',
  '🇧🇩 এখনই (বাংলাদেশ থেকেই)':
    '🇧🇩 Now (from Bangladesh)',
  '🛬 পৌঁছানোর পর':
    '🛬 After arrival',
  '🪪 ARC / bank-এর পর':
    '🪪 After ARC / bank',
  'কোরিয়ায় Google Maps ভালো কাজ করে না; bus/হাঁটার route-এর জন্য সেরা':
    'Google Maps does not work well in Korea; best for bus/walking routes',
  'বিকল্প map, bus arrival time ভালো দেখায়':
    'Alternative map, shows bus arrival times well',
  'কোরিয়ায় সবাই এটা ব্যবহার করে; lab group-ও এখানে':
    'Everyone in Korea uses it; lab groups are here too',
  'Naver-এর translator; camera দিয়ে menu/sign translate':
    'Naver\'s translator; translate menus/signs with the camera',
  'Taxi ডাকার জন্য':
    'To call a taxi',
  'কোরিয়ান number লাগে':
    'Needs a Korean number',
  'Online shopping, দ্রুত delivery':
    'Online shopping, fast delivery',
  'ARC + কোরিয়ান bank card লাগে':
    'Needs ARC + Korean bank card',
  'অনেক কোরিয়ান app-এ কোরিয়ান phone number দিয়ে verify করতে হয়, তাই SIM পাওয়ার পর setup শেষ করো।':
    'Many Korean apps need a Korean phone number to verify, so finish setting them up after you get a SIM.',
};

export default en;
