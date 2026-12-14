import { everydayCategories } from './phrasesEveryday';
import type { PhraseCategory } from './types';

const baseCategories: PhraseCategory[] = [
  {
    id: 'basics',
    icon: '👋',
    title: 'Basics',
    desc: 'সালাম, ধন্যবাদ, বুঝি না',
    kw: 'Salam, dhonnobad, bujhi na', // Banglish/English search
    phrases: [
      { id: 'basic-01', ko: '안녕하세요', rom: 'annyeonghaseyo', bn: 'আসসালামু আলাইকুম / Hello', kw: ['হ্যালো', 'সালাম', 'নমস্কার', 'hello', 'hi', 'Assalamu alaikum / Hello'] },
      { id: 'basic-02', ko: '감사합니다', rom: 'gamsahamnida', bn: 'ধন্যবাদ', kw: ['ধন্যবাদ', 'thanks', 'thank you', 'Dhonnobad'] },
      { id: 'basic-03', ko: '죄송합니다', rom: 'joesonghamnida', bn: 'দুঃখিত (formal)', kw: ['দুঃখিত', 'সরি', 'sorry', 'Dukkhito (formal)'] },
      { id: 'basic-04', ko: '저기요', rom: 'jeogiyo', bn: 'Excuse me (কারো দৃষ্টি আকর্ষণ)', note: 'রেস্টুরেন্টে স্টাফকে ডাকতেও এটা বলা হয়', kw: ['শুনুন', 'এক্সকিউজ', 'excuse me', 'Excuse me (karo dristi akorshon)', 'Restaurant e staff ke dakteo eta bola hoy'] },
      { id: 'basic-05', ko: '네 / 아니요', rom: 'ne / aniyo', bn: 'হ্যাঁ / না', kw: ['হ্যাঁ', 'না', 'yes', 'no', 'Ha / Na'] },
      { id: 'basic-06', ko: '괜찮아요', rom: 'gwaenchanayo', bn: 'ঠিক আছে / সমস্যা নেই', kw: ['ঠিক আছে', 'okay', 'ok', 'Thik ache / shomossya nai'] },
      { id: 'basic-07', ko: '잘 모르겠어요', rom: 'jal moreugesseoyo', bn: 'আমি ঠিক বুঝছি না / জানি না', kw: ['বুঝি না', 'জানি না', "don't know", 'Ami thik bujhchi na / jani na'] },
      { id: 'basic-08', ko: '천천히 말해 주세요', rom: 'cheoncheonhi malhae juseyo', bn: 'আস্তে আস্তে বলুন', kw: ['আস্তে', 'slowly', 'Aste aste bolun'] },
      { id: 'basic-09', ko: '다시 한 번 말해 주세요', rom: 'dasi han beon malhae juseyo', bn: 'আবার একবার বলুন', kw: ['আবার', 'again', 'repeat', 'Abar ekbar bolun'] },
      { id: 'basic-10', ko: '한국어를 조금 해요', rom: 'hangugeoreul jogeum haeyo', bn: 'আমি একটু কোরিয়ান পারি', kw: ['কোরিয়ান', 'একটু', 'korean', 'Ami ektu Korean pari'] },
      { id: 'basic-11', ko: '저는 방글라데시 사람이에요', rom: 'jeoneun banggeulladesi saramieyo', bn: 'আমি বাংলাদেশি', kw: ['বাংলাদেশ', 'bangladesh', 'Ami Bangladeshi'] },
      { id: 'basic-12', ko: '영어 할 줄 아세요?', rom: 'yeongeo hal jul aseyo?', bn: 'আপনি কি ইংরেজি পারেন?', kw: ['ইংরেজি', 'english', 'Apni ki English paren?'] },
      { id: 'basic-13', ko: '화장실이 어디예요?', rom: 'hwajangsiri eodiyeyo?', bn: 'টয়লেট কোথায়?', kw: ['টয়লেট', 'বাথরুম', 'toilet', 'bathroom', 'Toilet kothay?'] },
      { id: 'basic-14', ko: '잠깐만요', rom: 'jamkkanmanyo', bn: 'এক মিনিট / একটু দাঁড়ান', kw: ['এক মিনিট', 'wait', 'Ek minute / ektu daran'] },
    ],
  },
  {
    id: 'restaurant',
    icon: '🍜',
    title: 'Restaurant',
    desc: 'অর্ডার, পর্ক আছে কিনা, বিল',
    kw: 'Order, pork ache kina, bill', // Banglish/English search
    phrases: [
      { id: 'rest-01', ko: '이거 주세요', rom: 'igeo juseyo', bn: 'এটা দিন', note: 'মেনুতে আঙুল দিয়ে দেখিয়ে বলো', kw: ['এটা', 'দিন', 'this', 'Eta din', 'Menu te angul diye dekhiye bolo'] },
      { id: 'rest-02', ko: '물 좀 주세요', rom: 'mul jom juseyo', bn: 'একটু পানি দিন', kw: ['পানি', 'জল', 'water', 'Ektu pani din'] },
      { id: 'rest-03', ko: '돼지고기 들어가요?', rom: 'dwaejigogi deureogayo?', bn: 'এতে কি পর্ক আছে?', kw: ['শুকর', 'পর্ক', 'pork', 'Ete ki pork ache?'] },
      { id: 'rest-04', ko: '술 들어가요?', rom: 'sul deureogayo?', bn: 'এতে কি অ্যালকোহল আছে?', kw: ['মদ', 'অ্যালকোহল', 'alcohol', 'Ete ki alcohol ache?'] },
      { id: 'rest-05', ko: '고기 빼 주세요', rom: 'gogi ppae juseyo', bn: 'মাংস ছাড়া দিন', kw: ['মাংস', 'ছাড়া', 'meat', 'without', 'Mangsho chara din'] },
      { id: 'rest-06', ko: '메뉴판 주세요', rom: 'menyupan juseyo', bn: 'মেনু দিন', kw: ['মেনু', 'menu', 'Menu din'] },
      { id: 'rest-07', ko: '한 명이에요', rom: 'han myeongieyo', bn: 'আমি একজন', note: '"몇 분이세요?" (কয়জন?) জিজ্ঞেস করলে', kw: ['এক জন', 'one person', 'Ami ek jon', 'koy jon jiggesh korle'] },
      { id: 'rest-08', ko: '포장해 주세요', rom: 'pojanghae juseyo', bn: 'পার্সেল করে দিন', kw: ['পার্সেল', 'প্যাক', 'takeaway', 'parcel', 'Parcel kore din'] },
      { id: 'rest-09', ko: '여기서 먹을게요', rom: 'yeogiseo meogeulgeyo', bn: 'এখানে বসে খাব', kw: ['এখানে খাব', 'eat here', 'Ekhane boshe khabo'] },
      { id: 'rest-10', ko: '덜 맵게 해 주세요', rom: 'deol maepge hae juseyo', bn: 'কম ঝাল দিন', kw: ['ঝাল', 'কম ঝাল', 'spicy', 'Kom jhal din'] },
      { id: 'rest-11', ko: '계산해 주세요', rom: 'gyesanhae juseyo', bn: 'বিল দিন', kw: ['বিল', 'টাকা', 'bill', 'pay', 'Bill din'] },
      { id: 'rest-12', ko: '맛있어요', rom: 'masisseoyo', bn: 'খুব মজা!', kw: ['মজা', 'সুস্বাদু', 'delicious', 'Khub moja!'] },
      { id: 'rest-13', ko: '해산물 요리 있어요?', rom: 'haesanmul yori isseoyo?', bn: 'সিফুডের কোনো খাবার আছে?', kw: ['মাছ', 'সামুদ্রিক', 'seafood', 'fish', 'Seafood er kono khabar ache?'] },
    ],
  },
  {
    id: 'shopping',
    icon: '🛒',
    title: 'Shopping',
    desc: 'দাম, কার্ড, ব্যাগ, রসিদ',
    kw: 'Dam, card, bag, receipt', // Banglish/English search
    phrases: [
      { id: 'shop-01', ko: '이거 얼마예요?', rom: 'igeo eolmayeyo?', bn: 'এটার দাম কত?', kw: ['দাম', 'কত', 'price', 'how much', 'Etar dam koto?'] },
      { id: 'shop-02', ko: '너무 비싸요', rom: 'neomu bissayo', bn: 'অনেক দামি', kw: ['দামি', 'expensive', 'Onek dami'] },
      { id: 'shop-03', ko: '좀 깎아 주세요', rom: 'jom kkakka juseyo', bn: 'একটু দাম কমান', note: 'শুধু মার্কেটে; বড় দোকানে দাম ফিক্সড', kw: ['কমান', 'discount', 'Ektu dam komaan', 'Shudhu market e; boro dokane dam fixed'] },
      { id: 'shop-04', ko: '카드 돼요?', rom: 'kadeu dwaeyo?', bn: 'কার্ডে পে করা যাবে?', kw: ['কার্ড', 'card', 'Card e pay kora jabe?'] },
      { id: 'shop-05', ko: '봉투 주세요', rom: 'bongtu juseyo', bn: 'একটা ব্যাগ দিন', note: 'কোরিয়াতে ব্যাগের জন্য 20–100원 লাগতে পারে', kw: ['ব্যাগ', 'পলিথিন', 'bag', 'Ekta bag din', 'Korea te bag er jonno lagte pare'] },
      { id: 'shop-06', ko: '영수증 주세요', rom: 'yeongsujeung juseyo', bn: 'রসিদ দিন', kw: ['রসিদ', 'receipt', 'Receipt din'] },
      { id: 'shop-07', ko: '다른 색 있어요?', rom: 'dareun saek isseoyo?', bn: 'অন্য রং আছে?', kw: ['রং', 'color', 'Onno color ache?'] },
      { id: 'shop-08', ko: '입어 봐도 돼요?', rom: 'ibeo bwado dwaeyo?', bn: 'পরে দেখতে পারি?', kw: ['পরে দেখি', 'try', 'Pore dekhte pari?'] },
      { id: 'shop-09', ko: '할랄 음식 있어요?', rom: 'hallal eumsik isseoyo?', bn: 'হালাল খাবার আছে?', kw: ['হালাল', 'halal', 'Halal khabar ache?'] },
      { id: 'shop-10', ko: '그냥 구경할게요', rom: 'geunyang gugyeonghalgeyo', bn: 'শুধু দেখছি', kw: ['শুধু দেখছি', 'just looking', 'Shudhu dekhchi'] },
      { id: 'shop-11', ko: '환불돼요?', rom: 'hwanbuldwaeyo?', bn: 'টাকা ফেরত পাব?', kw: ['ফেরত', 'refund', 'Taka ferot pabo?'] },
      { id: 'shop-12', ko: '이거 어디 있어요?', rom: 'igeo eodi isseoyo?', bn: 'এটা কোথায় আছে? (ছবি দেখিয়ে)', kw: ['কোথায়', 'where', 'Eta kothay ache? (photo dekhiye)'] },
    ],
  },
  {
    id: 'transport',
    icon: '🚌',
    title: 'Bus / Taxi',
    desc: 'কোথায় যাবে, থামুন, T-money',
    kw: 'Kothay jabe, thamun', // Banglish/English search
    phrases: [
      { id: 'trans-01', ko: '이 버스 경상국립대 가요?', rom: 'i beoseu gyeongsang gungnipdae gayo?', bn: 'এই বাস কি Gyeongsang National University যায়?', kw: ['বাস', 'ইউনিভার্সিটি', 'bus', 'university', 'Ei bus ki Gyeongsang National University jay?'] },
      { id: 'trans-02', ko: '여기로 가 주세요', rom: 'yeogiro ga juseyo', bn: 'এখানে নিয়ে যান (ঠিকানা দেখিয়ে)', kw: ['নিয়ে যান', 'ঠিকানা', 'go here', 'taxi', 'Ekhane niye jan (address dekhiye)'] },
      { id: 'trans-03', ko: '여기서 세워 주세요', rom: 'yeogiseo sewo juseyo', bn: 'এখানে থামুন', kw: ['থামুন', 'stop', 'Ekhane thamun'] },
      { id: 'trans-04', ko: '얼마나 걸려요?', rom: 'eolmana geollyeoyo?', bn: 'কতক্ষণ লাগবে?', kw: ['কতক্ষণ', 'how long', 'Koto khon lagbe?'] },
      { id: 'trans-05', ko: '여기서 내려야 돼요?', rom: 'yeogiseo naeryeoya dwaeyo?', bn: 'আমাকে কি এখানে নামতে হবে?', kw: ['নামব', 'get off', 'Ami ki ekhane namte hobe?'] },
      { id: 'trans-06', ko: '내릴게요!', rom: 'naerilgeyo!', bn: 'আমি নামছি! (বাসে)', kw: ['নামছি', 'getting off', 'Ami namchi! (bus e)'] },
      { id: 'trans-07', ko: '버스 정류장이 어디예요?', rom: 'beoseu jeongnyujangi eodiyeyo?', bn: 'বাস স্টপ কোথায়?', kw: ['বাস স্টপ', 'bus stop', 'Bus stop kothay?'] },
      { id: 'trans-08', ko: '교통카드 충전해 주세요', rom: 'gyotongkadeu chungjeonhae juseyo', bn: 'T-money কার্ড রিচার্জ করে দিন', note: 'কনভিনিয়েন্স স্টোরে (GS25, CU) করা যায়', kw: ['রিচার্জ', 'কার্ড', 'tmoney', 'recharge', 'T-money card recharge kore din', 'Convenience store te kora jay'] },
      { id: 'trans-09', ko: '터미널 가 주세요', rom: 'teomineol ga juseyo', bn: 'বাস টার্মিনালে নিয়ে যান', kw: ['টার্মিনাল', 'terminal', 'Bus terminal e niye jan'] },
      { id: 'trans-10', ko: '트렁크 좀 열어 주세요', rom: 'teureongkeu jom yeoreo juseyo', bn: 'একটু ট্রাঙ্ক খুলুন (লাগেজ)', kw: ['ট্রাঙ্ক', 'লাগেজ', 'trunk', 'luggage', 'Ektu trunk khulun (luggage)'] },
      { id: 'trans-11', ko: '카드로 할게요', rom: 'kadeuro halgeyo', bn: 'কার্ডে পে করব', kw: ['কার্ড', 'card', 'Card e pay korbo'] },
      { id: 'trans-12', ko: '기차역이 어디예요?', rom: 'gichayeogi eodiyeyo?', bn: 'ট্রেন স্টেশন কোথায়?', kw: ['ট্রেন', 'স্টেশন', 'train', 'station', 'Train station kothay?'] },
    ],
  },
  {
    id: 'bank',
    icon: '🏦',
    title: 'Bank / ARC',
    desc: 'অ্যাকাউন্ট, ARC, টাকা পাঠানো',
    kw: 'Account, taka pathano', // Banglish/English search
    phrases: [
      { id: 'bank-01', ko: '통장을 만들고 싶어요', rom: 'tongjangeul mandeulgo sipeoyo', bn: 'ব্যাংক অ্যাকাউন্ট খুলতে চাই', kw: ['অ্যাকাউন্ট', 'ব্যাংক', 'account', 'bank', 'Bank account khulte chai'] },
      { id: 'bank-02', ko: '외국인등록증 신청하러 왔어요', rom: 'oegugin deungnokjeung sincheonghareo wasseoyo', bn: 'ARC-এর আবেদন করতে এসেছি', kw: ['এআরসি', 'আইডি', 'arc', 'ARC apply korte eshechi'] },
      { id: 'bank-03', ko: '여권 여기 있어요', rom: 'yeokkwon yeogi isseoyo', bn: 'এই যে passport', kw: ['পাসপোর্ট', 'passport', 'Ei je passport'] },
      { id: 'bank-04', ko: '체크카드도 만들어 주세요', rom: 'chekeukadeudo mandeureo juseyo', bn: 'ডেবিট কার্ডও বানিয়ে দিন', kw: ['ডেবিট', 'কার্ড', 'debit card', 'Debit card o baniye din'] },
      { id: 'bank-05', ko: '해외 송금하고 싶어요', rom: 'haeoe songgeumhago sipeoyo', bn: 'দেশে টাকা পাঠাতে চাই', kw: ['টাকা পাঠাব', 'দেশে', 'send money', 'Deshe taka pathate chai'] },
      { id: 'bank-06', ko: '환전하고 싶어요', rom: 'hwanjeonhago sipeoyo', bn: 'টাকা (মুদ্রা) ভাঙাতে চাই', kw: ['ডলার', 'exchange', 'currency', 'Taka (currency) bhangate chai'] },
      { id: 'bank-07', ko: '번호표 어디서 뽑아요?', rom: 'beonhopyo eodiseo ppobayo?', bn: 'সিরিয়াল নম্বরের টোকেন কোথায়?', kw: ['টোকেন', 'সিরিয়াল', 'token', 'Serial number token kothay?'] },
      { id: 'bank-08', ko: '어떤 서류가 필요해요?', rom: 'eotteon seoryuga piryohaeyo?', bn: 'কী কী কাগজ লাগবে?', kw: ['কাগজ', 'document', 'Ki ki kagoj lagbe?'] },
      { id: 'bank-09', ko: '재학증명서 여기 있어요', rom: 'jaehakjeungmyeongseo yeogi isseoyo', bn: 'এই যে enrollment certificate', kw: ['সার্টিফিকেট', 'certificate', 'Ei je enrollment certificate'] },
      { id: 'bank-10', ko: '비밀번호를 잊어버렸어요', rom: 'bimilbeonhoreul ijeobeoryeosseoyo', bn: 'PIN / password ভুলে গেছি', kw: ['পাসওয়ার্ড', 'password', 'pin', 'PIN / password bhule gechi'] },
      { id: 'bank-11', ko: '언제 받을 수 있어요?', rom: 'eonje badeul su isseoyo?', bn: 'কবে পাব?', kw: ['কবে', 'when', 'Kobe pabo?'] },
      { id: 'bank-12', ko: '영어 서류 있어요?', rom: 'yeongeo seoryu isseoyo?', bn: 'ইংরেজি ফর্ম আছে?', kw: ['ইংরেজি ফর্ম', 'english form', 'English form ache?'] },
    ],
  },
  {
    id: 'hospital',
    icon: '🏥',
    title: 'Hospital',
    desc: 'ব্যথা, জ্বর, ওষুধ',
    kw: 'Byatha, jor, oshudh', // Banglish/English search
    phrases: [
      { id: 'hosp-01', ko: '아파요', rom: 'apayo', bn: 'আমি অসুস্থ / ব্যথা',  kw: ['অসুস্থ', 'ব্যথা', 'sick', 'pain', 'Ami oshustho / byatha'] },
      { id: 'hosp-02', ko: '여기가 아파요', rom: 'yeogiga apayo', bn: 'এখানে ব্যথা (দেখিয়ে)', kw: ['এখানে ব্যথা', 'Ekhane byatha (dekhiye)'] },
      { id: 'hosp-03', ko: '열이 나요', rom: 'yeori nayo', bn: 'জ্বর আছে', kw: ['জ্বর', 'fever', 'Jor ache'] },
      { id: 'hosp-04', ko: '머리가 아파요', rom: 'meoriga apayo', bn: 'মাথা ব্যথা', kw: ['মাথা', 'headache', 'Matha byatha'] },
      { id: 'hosp-05', ko: '배가 아파요', rom: 'baega apayo', bn: 'পেট ব্যথা', kw: ['পেট', 'stomach', 'Pet byatha'] },
      { id: 'hosp-06', ko: '기침이 나요', rom: 'gichimi nayo', bn: 'কাশি হচ্ছে', kw: ['কাশি', 'cough', 'Kashi hocche'] },
      { id: 'hosp-07', ko: '감기에 걸렸어요', rom: 'gamgie geollyeosseoyo', bn: 'ঠান্ডা লেগেছে', kw: ['ঠান্ডা', 'সর্দি', 'cold', 'flu', 'Thanda legeche'] },
      { id: 'hosp-08', ko: '알레르기가 있어요', rom: 'allereugiga isseoyo', bn: 'আমার অ্যালার্জি আছে', kw: ['অ্যালার্জি', 'allergy', 'Amar allergy ache'] },
      { id: 'hosp-09', ko: '약국이 어디예요?', rom: 'yakgugi eodiyeyo?', bn: 'ফার্মেসি কোথায়?', kw: ['ফার্মেসি', 'ওষুধ', 'pharmacy', 'medicine', 'Pharmacy kothay?'] },
      { id: 'hosp-10', ko: '건강보험 있어요', rom: 'geongangboheom isseoyo', bn: 'আমার হেলথ ইন্স্যুরেন্স আছে', kw: ['ইন্স্যুরেন্স', 'insurance', 'Amar health insurance ache'] },
      { id: 'hosp-11', ko: '하루에 몇 번 먹어요?', rom: 'harue myeot beon meogeoyo?', bn: 'দিনে কয়বার খাব?', kw: ['কয়বার', 'how many times', 'Dine koybar khabo?'] },
      { id: 'hosp-12', ko: '돼지 성분 없는 약 있어요?', rom: 'dwaeji seongbun eomneun yak isseoyo?', bn: 'পর্ক-মুক্ত ওষুধ আছে? (জেলাটিন ক্যাপসুল)', kw: ['ক্যাপসুল', 'জেলাটিন', 'capsule', 'Pork-free oshudh ache? (gelatin capsule)'] },
      { id: 'hosp-13', ko: '구급차 불러 주세요', rom: 'gugeupcha bulleo juseyo', bn: 'অ্যাম্বুলেন্স ডাকুন', kw: ['অ্যাম্বুলেন্স', 'ambulance', 'Ambulance dakun'] },
    ],
  },
  {
    id: 'lab',
    icon: '🔬',
    title: 'Lab',
    desc: 'Professor, senior, meeting',
    phrases: [
      { id: 'lab-01', ko: '교수님, 안녕하십니까', rom: 'gyosunim, annyeonghasimnikka', bn: 'Professor, আসসালামু আলাইকুম (খুব formal)', kw: ['প্রফেসর', 'professor', 'Professor, assalamu alaikum (khub formal)'] },
      { id: 'lab-02', ko: '처음 뵙겠습니다', rom: 'cheoeum boepgetseumnida', bn: 'প্রথম দেখা, পরিচয় হয়ে ভালো লাগলো', kw: ['পরিচয়', 'nice to meet', 'Prothom dekha, porichoy hoye bhalo laglo'] },
      { id: 'lab-03', ko: '잘 부탁드립니다', rom: 'jal butakdeurimnida', bn: 'আপনাদের সাহায্য কামনা করি', note: 'পরিচয়ের শেষে বড় করে বলো', kw: ['সাহায্য', 'please take care', 'Apnader shahajyo kamona kori', 'Porichoy er shesh e boro bhabe bolo'] },
      { id: 'lab-04', ko: '실험은 언제 해요?', rom: 'silheomeun eonje haeyo?', bn: 'এক্সপেরিমেন্ট কবে?', kw: ['এক্সপেরিমেন্ট', 'experiment', 'Experiment kobe?'] },
      { id: 'lab-05', ko: '이것 좀 도와주시겠어요?', rom: 'igeot jom dowajusigesseoyo?', bn: 'একটু সাহায্য করবেন?', kw: ['হেল্প', 'সাহায্য', 'help', 'Ektu help korben?'] },
      { id: 'lab-06', ko: '다시 설명해 주시겠어요?', rom: 'dasi seolmyeonghae jusigesseoyo?', bn: 'আবার বুঝিয়ে বলবেন?', kw: ['বুঝিয়ে', 'explain', 'Abar bujhiye bolben?'] },
      { id: 'lab-07', ko: '미팅은 몇 시예요?', rom: 'mitingeun myeot siyeyo?', bn: 'মিটিং কয়টায়?', kw: ['মিটিং', 'meeting', 'Meeting koyta e?'] },
      { id: 'lab-08', ko: '이해했습니다', rom: 'ihaehaetseumnida', bn: 'বুঝেছি', kw: ['বুঝেছি', 'understood', 'Bujhechi'] },
      { id: 'lab-09', ko: '아직 이해 못 했어요', rom: 'ajik ihae mot haesseoyo', bn: 'এখনো বুঝিনি', kw: ['বুঝিনি', 'Ekhono bujhini'] },
      { id: 'lab-10', ko: '데이터 보내 드릴게요', rom: 'deiteo bonae deurilgeyo', bn: 'ডেটা পাঠিয়ে দিচ্ছি', kw: ['ডাটা', 'data', 'Data pathiye dicchi'] },
      { id: 'lab-11', ko: '먼저 가 보겠습니다', rom: 'meonjeo ga bogetseumnida', bn: 'আমি আগে যাচ্ছি (lab থেকে বের হওয়ার সময়)', kw: ['যাচ্ছি', 'leaving', 'Ami age jacchi (lab theke ber howar shomoy)'] },
      { id: 'lab-12', ko: '수고하셨습니다', rom: 'sugohasyeotseumnida', bn: 'আজকের কাজের জন্য ধন্যবাদ (কাজ শেষে)', kw: ['কাজ শেষ', 'good work', 'Aj er kaj er jonno dhonnobad (kaj shesh e)'] },
    ],
  },
  {
    id: 'dorm',
    icon: '🏠',
    title: 'Dorm',
    desc: 'চাবি, WiFi, হিটার, পার্সেল',
    kw: 'Chabi, heater, parcel', // Banglish/English search
    phrases: [
      { id: 'dorm-01', ko: '기숙사 사무실이 어디예요?', rom: 'gisuksa samusiri eodiyeyo?', bn: 'Dorm office কোথায়?', kw: ['ডর্ম', 'অফিস', 'dorm office', 'Dorm office kothay?'] },
      { id: 'dorm-02', ko: '방 열쇠를 잃어버렸어요', rom: 'bang yeolsoereul ireobeoryeosseoyo', bn: 'রুমের চাবি হারিয়ে ফেলেছি', kw: ['চাবি', 'key', 'Room er chabi hariye felechi'] },
      { id: 'dorm-03', ko: '와이파이 비밀번호가 뭐예요?', rom: 'waipai bimilbeonhoga mwoyeyo?', bn: 'WiFi password কী?', kw: ['ওয়াইফাই', 'wifi', 'WiFi password ki?'] },
      { id: 'dorm-04', ko: '온수가 안 나와요', rom: 'onsuga an nawayo', bn: 'গরম পানি আসছে না', kw: ['গরম পানি', 'hot water', 'Gorom pani ashche na'] },
      { id: 'dorm-05', ko: '난방이 안 돼요', rom: 'nanbangi an dwaeyo', bn: 'হিটার কাজ করছে না', kw: ['হিটার', 'heater', 'Heater kaj korche na'] },
      { id: 'dorm-06', ko: '세탁기 어떻게 써요?', rom: 'setakgi eotteoke sseoyo?', bn: 'ওয়াশিং মেশিন কীভাবে চালায়?', kw: ['ওয়াশিং মেশিন', 'কাপড়', 'washing machine', 'Washing machine kivabe chalay?'] },
      { id: 'dorm-07', ko: '택배 왔어요?', rom: 'taekbae wasseoyo?', bn: 'আমার পার্সেল এসেছে?', kw: ['পার্সেল', 'parcel', 'delivery', 'Amar parcel esheche?'] },
      { id: 'dorm-08', ko: '조용히 해 주세요', rom: 'joyonghi hae juseyo', bn: 'একটু আস্তে / চুপ করুন, প্লিজ', kw: ['চুপ', 'quiet', 'Ektu aste / chup korun please'] },
      { id: 'dorm-09', ko: '쓰레기는 어디에 버려요?', rom: 'sseuregineun eodie beoryeoyo?', bn: 'ময়লা কোথায় ফেলব?', kw: ['ময়লা', 'garbage', 'trash', 'Moyla kothay felbo?'] },
      { id: 'dorm-10', ko: '통금 시간이 있어요?', rom: 'tonggeum sigani isseoyo?', bn: 'কারফিউ (ফেরার নির্দিষ্ট সময়) আছে?', kw: ['কারফিউ', 'curfew', 'Curfew (fixed fera r shomoy) ache?'] },
      { id: 'dorm-11', ko: '이거 고장 났어요', rom: 'igeo gojang nasseoyo', bn: 'এটা নষ্ট হয়ে গেছে', kw: ['নষ্ট', 'broken', 'Eta noshto hoye geche'] },
    ],
  },
];

/** Basics er porei Daily talk; baki notun gulo shesh e */
export const categories: PhraseCategory[] = [
  baseCategories[0],
  ...everydayCategories.filter(c => c.id === 'daily'),
  ...baseCategories.slice(1),
  ...everydayCategories.filter(c => c.id !== 'daily'),
];

export const allPhrases = categories.flatMap(c => c.phrases.map(p => ({ phrase: p, category: c })));

export function findPhrase(id: string) {
  return allPhrases.find(x => x.phrase.id === id);
}
