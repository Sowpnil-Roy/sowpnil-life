import type { EmergencyNumber, Phrase } from './types';

export const emergencyNumbers: EmergencyNumber[] = [
  { number: '112', icon: '🚓', title: 'Police', detail: 'চুরি, মারামারি, হারিয়ে গেলে, বিপদ' },
  { number: '119', icon: '🚑', title: 'Ambulance / Fire', detail: 'অসুখ, দুর্ঘটনা, আগুন' },
  { number: '1345', icon: '🛂', title: 'Immigration helpline', detail: 'Visa, ARC, বিদেশিদের জন্য সব তথ্য (English-এ কথা বলা যায়)' },
  { number: '1330', icon: 'ℹ️', title: 'Korea Travel Hotline', detail: '24 ঘণ্টা, interpretation / অনুবাদ সাহায্য' },
  { number: '1339', icon: '🦠', title: 'Disease control (KDCA)', detail: 'সংক্রামক রোগ, স্বাস্থ্য বিষয়ক প্রশ্ন' },
];

export const emergencyPhrases: Phrase[] = [
  { id: 'emg-01', ko: '도와주세요!', rom: 'dowajuseyo!', bn: 'বাঁচাও! / সাহায্য করুন!', kw: ['বাঁচাও', 'হেল্প', 'help'] },
  { id: 'emg-02', ko: '경찰 불러 주세요', rom: 'gyeongchal bulleo juseyo', bn: 'পুলিশ ডাকুন', kw: ['পুলিশ', 'police'] },
  { id: 'emg-03', ko: '구급차 불러 주세요', rom: 'gugeupcha bulleo juseyo', bn: 'অ্যাম্বুলেন্স ডাকুন', kw: ['অ্যাম্বুলেন্স', 'ambulance'] },
  { id: 'emg-04', ko: '불이야!', rom: 'buriya!', bn: 'আগুন! আগুন!', kw: ['আগুন', 'fire'] },
  { id: 'emg-05', ko: '다쳤어요', rom: 'dacheosseoyo', bn: 'আমি ব্যথা পেয়েছি / আহত', kw: ['আহত', 'injured'] },
  { id: 'emg-06', ko: '숨을 못 쉬겠어요', rom: 'sumeul mot swigesseoyo', bn: 'নিঃশ্বাস নিতে পারছি না', kw: ['শ্বাস', 'breathe'] },
  { id: 'emg-07', ko: '길을 잃었어요', rom: 'gireul ireosseoyo', bn: 'আমি রাস্তা হারিয়ে ফেলেছি', kw: ['হারিয়ে', 'lost'] },
  { id: 'emg-08', ko: '지갑을 잃어버렸어요', rom: 'jigabeul ireobeoryeosseoyo', bn: 'ওয়ালেট হারিয়ে গেছে', kw: ['ওয়ালেট', 'মানিব্যাগ', 'wallet'] },
  { id: 'emg-09', ko: '여기가 어디예요?', rom: 'yeogiga eodiyeyo?', bn: 'এটা কোন জায়গা?', kw: ['কোথায়', 'where'] },
  { id: 'emg-10', ko: '한국어를 잘 못해요', rom: 'hangugeoreul jal motaeyo', bn: 'আমি ভালো Korean পারি না', kw: ['কোরিয়ান পারি না'] },
  { id: 'emg-11', ko: '영어 하는 사람 있어요?', rom: 'yeongeo haneun saram isseoyo?', bn: 'English বলে এমন কেউ আছে?', kw: ['ইংরেজি', 'english'] },
];
