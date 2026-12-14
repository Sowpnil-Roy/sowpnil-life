import type { HangulLetter } from './types';

export const consonants: HangulLetter[] = [
  { ch: 'ㄱ', name: '기역', rom: 'g / k', bn: 'গ / ক', example: '가방', exampleRom: 'gabang', exampleBn: 'Bag' },
  { ch: 'ㄴ', name: '니은', rom: 'n', bn: 'ন', example: '나무', exampleRom: 'namu', exampleBn: 'গাছ' },
  { ch: 'ㄷ', name: '디귿', rom: 'd / t', bn: 'দ / ত', example: '다리', exampleRom: 'dari', exampleBn: 'পা / সেতু' },
  { ch: 'ㄹ', name: '리을', rom: 'r / l', bn: 'র / ল', example: '라면', exampleRom: 'ramyeon', exampleBn: 'Ramen noodles' },
  { ch: 'ㅁ', name: '미음', rom: 'm', bn: 'ম', example: '물', exampleRom: 'mul', exampleBn: 'পানি' },
  { ch: 'ㅂ', name: '비읍', rom: 'b / p', bn: 'ব / প', example: '밥', exampleRom: 'bap', exampleBn: 'ভাত / খাবার' },
  { ch: 'ㅅ', name: '시옷', rom: 's', bn: 'স', example: '사람', exampleRom: 'saram', exampleBn: 'মানুষ' },
  { ch: 'ㅇ', name: '이응', rom: '(চুপ) / ng', bn: 'শুরুতে চুপ, শেষে ং', example: '영어', exampleRom: 'yeongeo', exampleBn: 'ইংরেজি ভাষা' },
  { ch: 'ㅈ', name: '지읒', rom: 'j', bn: 'জ / চ', example: '집', exampleRom: 'jip', exampleBn: 'বাড়ি' },
  { ch: 'ㅊ', name: '치읓', rom: 'ch', bn: 'ছ', example: '차', exampleRom: 'cha', exampleBn: 'গাড়ি / চা' },
  { ch: 'ㅋ', name: '키읔', rom: 'k', bn: 'খ', example: '커피', exampleRom: 'keopi', exampleBn: 'Coffee' },
  { ch: 'ㅌ', name: '티읕', rom: 't', bn: 'থ', example: '토마토', exampleRom: 'tomato', exampleBn: 'Tomato' },
  { ch: 'ㅍ', name: '피읖', rom: 'p', bn: 'ফ (প+হ)', example: '포도', exampleRom: 'podo', exampleBn: 'আঙুর' },
  { ch: 'ㅎ', name: '히읗', rom: 'h', bn: 'হ', example: '하나', exampleRom: 'hana', exampleBn: 'এক (1)' },
  { ch: 'ㄲ', name: '쌍기역', rom: 'kk', bn: 'শক্ত ক্ক', example: '꽃', exampleRom: 'kkot', exampleBn: 'ফুল' },
  { ch: 'ㄸ', name: '쌍디귿', rom: 'tt', bn: 'শক্ত ত্ত', example: '딸기', exampleRom: 'ttalgi', exampleBn: 'Strawberry' },
  { ch: 'ㅃ', name: '쌍비읍', rom: 'pp', bn: 'শক্ত প্প', example: '빵', exampleRom: 'ppang', exampleBn: 'পাউরুটি' },
  { ch: 'ㅆ', name: '쌍시옷', rom: 'ss', bn: 'শক্ত স্স', example: '쌀', exampleRom: 'ssal', exampleBn: 'চাল' },
  { ch: 'ㅉ', name: '쌍지읒', rom: 'jj', bn: 'শক্ত চ্চ', example: '짜다', exampleRom: 'jjada', exampleBn: 'লবণ বেশি' },
];

export const vowels: HangulLetter[] = [
  { ch: 'ㅏ', name: '아', rom: 'a', bn: 'আ', example: '아이', exampleRom: 'ai', exampleBn: 'বাচ্চা' },
  { ch: 'ㅑ', name: '야', rom: 'ya', bn: 'ইয়া', example: '야구', exampleRom: 'yagu', exampleBn: 'Baseball' },
  { ch: 'ㅓ', name: '어', rom: 'eo', bn: 'অ (মুখ খোলা)', example: '어머니', exampleRom: 'eomeoni', exampleBn: 'মা' },
  { ch: 'ㅕ', name: '여', rom: 'yeo', bn: 'ইয়ো (খোলা)', example: '여자', exampleRom: 'yeoja', exampleBn: 'মেয়ে / মহিলা' },
  { ch: 'ㅗ', name: '오', rom: 'o', bn: 'ও', example: '오이', exampleRom: 'oi', exampleBn: 'শসা' },
  { ch: 'ㅛ', name: '요', rom: 'yo', bn: 'ইয়ো', example: '요리', exampleRom: 'yori', exampleBn: 'রান্না' },
  { ch: 'ㅜ', name: '우', rom: 'u', bn: 'উ', example: '우유', exampleRom: 'uyu', exampleBn: 'দুধ' },
  { ch: 'ㅠ', name: '유', rom: 'yu', bn: 'ইউ', example: '유리', exampleRom: 'yuri', exampleBn: 'কাচ' },
  { ch: 'ㅡ', name: '으', rom: 'eu', bn: 'উ (ঠোঁট সোজা)', example: '크다', exampleRom: 'keuda', exampleBn: 'বড়' },
  { ch: 'ㅣ', name: '이', rom: 'i', bn: 'ই', example: '이', exampleRom: 'i', exampleBn: 'দাঁত / দুই (2)' },
  { ch: 'ㅐ', name: '애', rom: 'ae', bn: 'এ্যা / এ', example: '개', exampleRom: 'gae', exampleBn: 'কুকুর' },
  { ch: 'ㅒ', name: '얘', rom: 'yae', bn: 'ইয়ে', example: '얘기', exampleRom: 'yaegi', exampleBn: 'গল্প / কথা' },
  { ch: 'ㅔ', name: '에', rom: 'e', bn: 'এ', example: '게', exampleRom: 'ge', exampleBn: 'কাঁকড়া' },
  { ch: 'ㅖ', name: '예', rom: 'ye', bn: 'ইয়ে', example: '예', exampleRom: 'ye', exampleBn: 'জি / হ্যাঁ (formal)' },
  { ch: 'ㅘ', name: '와', rom: 'wa', bn: 'ওয়া', example: '사과', exampleRom: 'sagwa', exampleBn: 'আপেল / দুঃখিত' },
  { ch: 'ㅙ', name: '왜', rom: 'wae', bn: 'ওয়ে', example: '왜', exampleRom: 'wae', exampleBn: 'কেন?' },
  { ch: 'ㅚ', name: '외', rom: 'oe', bn: 'ওয়ে', example: '회사', exampleRom: 'hoesa', exampleBn: 'Company / office' },
  { ch: 'ㅝ', name: '워', rom: 'wo', bn: 'ওয়', example: '원', exampleRom: 'won', exampleBn: 'Won (কোরিয়ান টাকা)' },
  { ch: 'ㅞ', name: '웨', rom: 'we', bn: 'ওয়ে', example: '웨이터', exampleRom: 'weiteo', exampleBn: 'Waiter' },
  { ch: 'ㅟ', name: '위', rom: 'wi', bn: 'উই', example: '귀', exampleRom: 'gwi', exampleBn: 'কান' },
  { ch: 'ㅢ', name: '의', rom: 'ui', bn: 'উই / ই', example: '의사', exampleRom: 'uisa', exampleBn: 'Doctor' },
];

/** Syllable builder e final (받침) hishebe beshi use hoy egulo */
export const builderFinals = [' ', 'ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ', 'ㄲ', 'ㅆ'];
