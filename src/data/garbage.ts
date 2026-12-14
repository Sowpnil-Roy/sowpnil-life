import type { GarbageCategory } from './types';

// ⚠️ 분리수거 (separation) niyom city/dorm onujayi alada. Dorm/주민센터 theke confirm koro.
export const garbage: GarbageCategory[] = [
  {
    id: 'general', icon: '🗑️', ko: '일반쓰레기', rom: 'ilban sseuregi', title: 'General waste',
    how: '종량제 봉투 (এলাকার জন্য টাকা দিয়ে কেনা bag)-এ ভরতে হবে',
    items: ['Tissue, napkin', 'ময়লা/খাবার লেগে থাকা plastic', 'Toothbrush, pen', 'ডিমের খোসা 🥚', 'মুরগি/মাছের হাড় 🦴', 'পেঁয়াজ/রসুনের খোসা', 'Tea bag', 'ভাঙা কাচ (newspaper-এ মুড়ে)'],
    tips: ['সাধারণ bag-এ ফেললে জরিমানা হতে পারে', 'Bag convenience store/supermarket-এ পাওয়া যায়: “종량제 봉투 주세요”'],
    kw: '종량제 봉투 (area-r taka diye kena bag) e bhorte hobe | Moyla/khabar lege thaka plastic | Dim er khosha 🥚 | Murgi/maach er haar 🦴 | Peyaj/roshun er khosha | Bhanga kach (newspaper e mure) | Normal bag e felle fine hote pare | Bag convenience store/supermarket e pawa jay: “종량제 봉투 주세요”',
  },
  {
    id: 'food', icon: '🍚', ko: '음식물쓰레기', rom: 'eumsingmul sseuregi', title: 'Food waste',
    how: 'হলুদ food waste bag/bin বা card-ওয়ালা machine',
    items: ['বেঁচে যাওয়া ভাত, তরকারি', 'নরম ফলের খোসা (কলা, আপেল)', 'সবজির টুকরা', 'Noodles, রুটি'],
    tips: ['নিয়ম: “প্রাণী খেতে পারবে এমন জিনিস” = food waste', 'হাড়, ডিমের খোসা, শক্ত বীজ (peach), পেঁয়াজের খোসা → general waste', 'পানি ঝরিয়ে ফেলো, দুর্গন্ধ কম হবে'],
    kw: 'Holud food waste bag/bin ba card-wala machine | Bachano bhat, torkari | Narom fol er khosha (kola, apel) | Shobji er tukra | Noodles, ruti | Niyom: “Prani khete parbe emon jinish” = food waste | Haar, dim er khosha, shokto beej (peach), peyaj er khosha → general waste | Pani jhore felo, dorgondho kom hobe',
  },
  {
    id: 'plastic', icon: '🧴', ko: '플라스틱', rom: 'peullaseutik', title: 'Plastic',
    how: 'Recycling bin (플라스틱)',
    items: ['Shampoo/detergent-এর বোতল', 'খাবারের plastic box (ধুয়ে)', 'Yogurt cup'],
    tips: ['ধুয়ে শুকনো করে ফেলো', 'স্বচ্ছ পানির বোতল (투명 페트병): label খুলে, চেপে, আলাদা bin-এ'],
    kw: 'Shampoo/detergent er botol | Khabarer plastic box (dhuye) | Dhuye shukno kore felo | Shoccho pani-r botol (투명 페트병): label khule, chepte, alada bin e',
  },
  {
    id: 'vinyl', icon: '🛍️', ko: '비닐', rom: 'binil', title: 'Vinyl (poly bag/wrapper)',
    how: 'Recycling bin (비닐)',
    items: ['Ramyeon-এর packet', 'Chips/snacks-এর packet', 'Poly bag', 'Bubble wrap'],
    tips: ['ময়লা/তেল লেগে থাকলে ধুয়ে নাও, না পারলে general waste'],
    kw: 'Ramyeon er packet | Chips/snacks er packet | Moyla/tel lege thakle dhuye nao, na parle general waste',
  },
  {
    id: 'can', icon: '🥫', ko: '캔 / 고철', rom: 'kaen / gocheol', title: 'Can / metal',
    how: 'Recycling bin (캔)',
    items: ['Cold drink-এর can', 'Tuna can', 'Spray can (পুরো খালি করে)'],
    tips: ['ধুয়ে চেপে দাও'],
    kw: 'Cold drink er can | Spray can (puro khali kore) | Dhuye chepte dao',
  },
  {
    id: 'glass', icon: '🍾', ko: '유리병', rom: 'yuribyeong', title: 'Glass bottle',
    how: 'Recycling bin (유리)',
    items: ['Juice/sauce-এর কাচের বোতল', 'কাচের jar'],
    tips: ['ঢাকনা খুলে আলাদা ফেলো', 'ভাঙা কাচ recycling-এ না — newspaper-এ মুড়ে general waste'],
    kw: 'Juice/sauce er kach er botol | Kach er jar | Dhakna khule alada felo | Bhanga kach recycling e na — newspaper e mure general waste',
  },
  {
    id: 'paper', icon: '📦', ko: '종이 / 종이팩', rom: 'jongi / jongipaek', title: 'Paper / carton',
    how: 'Recycling bin (종이)',
    items: ['Box (tape খুলে, flat করে)', 'বই, খাতা, newspaper', 'দুধের carton (종이팩) — আলাদা'],
    tips: ['Receipt, tissue, ভেজা কাগজ → general waste'],
    kw: 'Box (tape khule, flat kore) | Boi, khata, newspaper | Dudh er carton (종이팩) — alada | Receipt, tissue, bhija kagoj → general waste',
  },
  {
    id: 'styrofoam', icon: '🧊', ko: '스티로폼', rom: 'seutiropom', title: 'Styrofoam',
    how: 'Recycling bin (스티로폼)',
    items: ['Delivery-এর সাদা box', 'Electronics-এর packing foam'],
    tips: ['Tape/sticker খুলে, পরিষ্কার করে'],
    kw: 'Delivery er shada box | Electronics er packing foam | Tape/sticker khule, porishkar kore',
  },
  {
    id: 'special', icon: '🔋', ko: '폐건전지 / 대형폐기물', rom: 'pyegeonjeonji / daehyeong pyegimul', title: 'Battery / বড় জিনিস',
    how: 'Battery: আলাদা box (dorm/주민센터)। Furniture: sticker কিনে (주민센터/online)',
    items: ['Battery, bulb', 'Chair, table, mattress', 'Electronics'],
    tips: ['বড় জিনিস sticker ছাড়া ফেলে দিলে জরিমানা'],
    kw: 'Battery / boro jinish | Battery: alada box (dorm/주민센터). Furniture: sticker kine (주민센터/online) | Boro jinish sticker chara fele dile fine',
  },
];
