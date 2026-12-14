import type { AcademicTask, AcademicWeek, CultureTip, ReadingTopic, SmartFarmSensor } from './types';

/** Class shuru (GNU Smart Farm, Spring 2027) */
export const CLASS_START = '2027-03-02';

/* ============ ✉️ Professor ke intro email ============ */

export type EmailField = 'myName' | 'professorName' | 'myUniversity' | 'myInterest' | 'myEmail';
export type EmailForm = Record<EmailField, string>;

export const emailFields: { key: EmailField; label: string; placeholder: string; type?: string }[] = [
  { key: 'myName', label: 'তোমার নাম', placeholder: 'যেমন: Md. Rahim Uddin' },
  { key: 'professorName', label: 'Professor-এর নাম', placeholder: 'যেমন: Kim (English) / 김철수 (Korean)' },
  { key: 'myUniversity', label: 'তোমার university / degree', placeholder: 'যেমন: BSc in Agriculture, XYZ University' },
  { key: 'myInterest', label: 'তোমার research interest', placeholder: 'যেমন: hydroponics and sensor-based climate control' },
  { key: 'myEmail', label: 'তোমার email', placeholder: 'যেমন: rahim@gmail.com', type: 'email' },
];

export const emailTemplates: Record<'en' | 'ko', { subject: string; body: string }> = {
  en: {
    subject: "Incoming Master's Student (March 2027), Smart Farm – [myName]",
    body: `Dear Professor [professorName],

I hope this email finds you well. My name is [myName], and I will be joining the Department of Smart Farm at Gyeongsang National University as a master's student in March 2027 through a scholarship program.

I completed my undergraduate studies at [myUniversity], and I am particularly interested in [myInterest]. I am very excited about the opportunity to learn and contribute to your lab.

Before the semester starts, I would like to prepare as much as possible. Could you please recommend any papers, books, or skills (such as programming or sensor/IoT tools) that I should study in advance?

I have attached my CV for your reference. Thank you very much for your time, and I look forward to meeting you in Korea.

Best regards,
[myName]
[myEmail]`,
  },
  ko: {
    subject: '2027년 3월 스마트팜학과 석사과정 입학 예정 학생 [myName]입니다',
    body: `[professorName] 교수님께,

안녕하십니까, 교수님.
2027년 3월 경상국립대학교 스마트팜학과 석사과정에 장학생으로 입학 예정인 [myName]입니다.

저는 [myUniversity]에서 학부를 졸업했으며, [myInterest]에 관심이 많습니다.
교수님 연구실에서 배우고 기여할 수 있게 되어 매우 기쁩니다.

입학 전에 미리 준비하고 싶습니다. 미리 읽어야 할 논문이나 책, 또는 배워야 할 기술이 있다면
추천해 주시면 감사하겠습니다.

참고를 위해 이력서를 첨부합니다. 한국에서 뵙기를 기대하겠습니다.

감사합니다.
[myName] 드림
[myEmail]`,
  },
};

export const emailChecklist: AcademicTask[] = [
  { id: 'em-1', title: 'Professor-এর নাম, email, lab website খুঁজে বের করো' },
  { id: 'em-2', title: 'Professor-এর সাম্প্রতিক 2–3টা paper-এর title/abstract পড়ো' },
  { id: 'em-3', title: 'Email পাঠাও (January-এর মধ্যে)' },
  { id: 'em-4', title: 'Reply-তে দেওয়া paper/task list Reading section-এ add করো' },
  { id: 'em-5', title: '1–2 সপ্তাহে reply না এলে ভদ্রভাবে follow-up পাঠাও' },
];

export const emailTips: string[] = [
  'Subject পরিষ্কার রাখো, email ছোট রাখো (5–8 লাইন)',
  'Professor-এর research-এর সাথে তোমার interest connect করো',
  'CV attach করো (PDF)',
  'Korean-এ "교수님" (gyosunim) বলে সম্বোধন করা হয়',
];

/* ============ 🐍 Python for sensor data ============ */

export const pythonWeeks: AcademicWeek[] = [
  {
    id: 'py-w1',
    title: 'Week 1: Python basics',
    tasks: [
      {
        id: 'py-w1-1',
        title: 'Python + VS Code Python extension install',
        link: { label: 'python.org', url: 'https://www.python.org/downloads/' },
      },
      {
        id: 'py-w1-2',
        title: 'Variable, list, dict, if, for loop',
        link: { label: 'Python tutorial', url: 'https://docs.python.org/3/tutorial/' },
      },
      { id: 'py-w1-3', title: 'Function লেখা + ছোট practice (10টা exercise)' },
    ],
  },
  {
    id: 'py-w2',
    title: 'Week 2: pandas',
    tasks: [
      {
        id: 'py-w2-1',
        title: 'Kaggle Learn "Python" course শেষ করো',
        link: { label: 'Kaggle Python', url: 'https://www.kaggle.com/learn/python' },
      },
      { id: 'py-w2-2', title: 'CSV file read: pd.read_csv(), head(), describe()' },
      {
        id: 'py-w2-3',
        title: 'Kaggle Learn "Pandas" course',
        link: { label: 'Kaggle Pandas', url: 'https://www.kaggle.com/learn/pandas' },
      },
    ],
  },
  {
    id: 'py-w3',
    title: 'Week 3: matplotlib + time series',
    tasks: [
      { id: 'py-w3-1', title: 'Line chart: temperature vs time' },
      { id: 'py-w3-2', title: "Datetime column, resample('1h').mean() দিয়ে hourly average" },
      { id: 'py-w3-3', title: 'Missing data handle: dropna(), fillna()' },
    ],
  },
  {
    id: 'py-w4',
    title: 'Week 4: Mini project — greenhouse sensor data',
    tasks: [
      { id: 'py-w4-1', title: 'Fake/real greenhouse CSV বানাও', detail: 'Column: time, temperature, humidity, co2, light' },
      { id: 'py-w4-2', title: 'Daily average + max/min বের করো' },
      { id: 'py-w4-3', title: '4টা chart বানাও, একটা ছোট report লেখো' },
      { id: 'py-w4-4', title: 'GitHub-এ upload করো', detail: 'Professor-কে link দেখাতে পারবে' },
    ],
  },
];

export const pythonSnippet = `import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("greenhouse.csv", parse_dates=["time"])
df = df.set_index("time")
hourly = df.resample("1h").mean()

hourly[["temperature", "humidity"]].plot(figsize=(10, 4))
plt.title("Greenhouse climate (hourly)")
plt.show()`;

/* ============ 🔌 IoT basics ============ */

export const boardCompare: { label: string; arduino: string; pi: string }[] = [
  { label: 'এটা কী', arduino: 'Microcontroller', pi: 'ছোট computer (Linux)' },
  { label: 'Language', arduino: 'C++ (Arduino IDE)', pi: 'Python চলে' },
  { label: 'ভালো কাজ', arduino: 'Sensor read করার জন্য সহজ', pi: 'Data save/upload করতে পারে' },
  { label: 'দাম', arduino: 'সস্তা', pi: 'Arduino-র চেয়ে বেশি' },
];

export const boardCommonUse = 'Smart farm-এ সাধারণত: Arduino sensor পড়ে → Raspberry Pi data save করে / server-এ পাঠায়।';

export const sensors: SmartFarmSensor[] = [
  {
    id: 'temp-hum',
    icon: '🌡️',
    name: 'DHT22 / SHT31',
    measures: 'Temperature & humidity',
    words: [
      { ko: '온도', rom: 'ondo', bn: 'Temperature' },
      { ko: '습도', rom: 'seupdo', bn: 'Humidity' },
    ],
  },
  {
    id: 'co2',
    icon: '🫧',
    name: 'MH-Z19 / SCD30',
    measures: 'CO₂',
    words: [{ ko: '이산화탄소', rom: 'isanhwatanso', bn: 'Carbon dioxide' }],
  },
  {
    id: 'light',
    icon: '☀️',
    name: 'BH1750',
    measures: 'Light intensity',
    words: [{ ko: '광량', rom: 'gwangnyang', bn: 'আলোর পরিমাণ' }],
  },
  {
    id: 'soil',
    icon: '💧',
    name: 'Soil moisture sensor',
    measures: 'মাটিতে পানি কত',
    words: [{ ko: '토양 수분', rom: 'toyang subun', bn: 'Soil moisture' }],
  },
  {
    id: 'ec',
    icon: '🧪',
    name: 'EC sensor',
    measures: 'Nutrient concentration',
    words: [{ ko: '양액 농도', rom: 'yangaek nongdo', bn: 'Nutrient solution-এর ঘনত্ব' }],
  },
  {
    id: 'ph',
    icon: '⚗️',
    name: 'pH sensor',
    measures: 'Acidity',
    words: [{ ko: '산도', rom: 'sando', bn: 'Acidity (pH)' }],
  },
];

export const iotTasks: AcademicTask[] = [
  {
    id: 'iot-1',
    title: 'Arduino docs-এর "Getting started" পড়ো',
    link: { label: 'docs.arduino.cc', url: 'https://docs.arduino.cc/' },
  },
  { id: 'iot-2', title: 'Online simulator-এ LED blink করো', link: { label: 'Wokwi', url: 'https://wokwi.com/' } },
  { id: 'iot-3', title: 'Wokwi-তে DHT22 sensor দিয়ে temperature read করো' },
  { id: 'iot-4', title: 'Serial monitor-এ data দেখো, CSV হিসেবে save করার idea বোঝো' },
  {
    id: 'iot-5',
    title: 'Raspberry Pi documentation-এ চোখ বুলাও',
    link: { label: 'Raspberry Pi docs', url: 'https://www.raspberrypi.com/documentation/' },
  },
  { id: 'iot-6', title: '(Optional) Arduino starter kit কিনে বাস্তবে try করো' },
];

/* ============ 📖 Background reading ============ */

export const readingTopics: ReadingTopic[] = [
  {
    id: 'cea',
    title: 'Controlled Environment Agriculture (CEA)',
    why: 'Smart farm-এর মূল concept: temperature, light, CO₂ control করে চাষ',
    keywords: ['controlled environment agriculture', 'review'],
    ko: '시설농업',
    rom: 'siseol nongeop',
  },
  {
    id: 'hydro',
    title: 'Hydroponics',
    why: 'মাটি ছাড়া পানি + nutrient solution-এ চাষ; lab-এ বেশি use হয়',
    keywords: ['hydroponics', 'nutrient solution', 'review'],
    ko: '수경재배',
    rom: 'sugyeong jaebae',
  },
  {
    id: 'plant-factory',
    title: 'Plant Factory',
    why: 'Indoor, LED light-এ full control চাষ; Korea/Japan-এ popular',
    keywords: ['plant factory', 'artificial lighting', 'review'],
    ko: '식물공장',
    rom: 'singmul gongjang',
  },
  {
    id: 'greenhouse',
    title: 'Greenhouse climate control',
    why: 'Sensor data দিয়ে ventilation, heating, shading control',
    keywords: ['greenhouse climate control', 'model'],
    ko: '온실 환경 제어',
    rom: 'onsil hwangyeong jeeo',
  },
  {
    id: 'led',
    title: 'LED lighting for plants',
    why: 'Light spectrum (red/blue) গাছের growth-এ কী effect ফেলে',
    keywords: ['LED light spectrum', 'plant growth'],
    ko: 'LED 광원',
    rom: 'LED gwangwon',
  },
  {
    id: 'nutrient',
    title: 'Nutrient solution management (EC/pH)',
    why: 'Hydroponics-এ EC আর pH ঠিক রাখা সবচেয়ে important',
    keywords: ['EC', 'pH', 'nutrient solution', 'hydroponics'],
    ko: '양액 관리',
    rom: 'yangaek gwalli',
  },
  {
    id: 'ai',
    title: 'AI / Machine learning in smart farming',
    why: 'Sensor data দিয়ে growth/yield prediction',
    keywords: ['machine learning', 'smart farming', 'crop prediction'],
    ko: '인공지능',
    rom: 'ingongjineung',
  },
];

export const bookSuggestion = {
  title: 'Plant Factory: An Indoor Vertical Farming System for Efficient Quality Food Production',
  author: 'Toyoki Kozai et al.',
  publisher: 'Academic Press',
};

export const readingTip = 'প্রথমে abstract + conclusion পড়ো, তারপর figure-গুলো দেখো, শেষে পুরো paper।';

/* ============ 🙇 Korean lab culture ============ */

export const cultureTips: CultureTip[] = [
  {
    id: 'do-time',
    type: 'do',
    icon: '⏰',
    title: 'সময়মতো বা একটু আগে lab-এ আসবে',
    detail: 'Lab-এ time maintain করা খুব important।',
  },
  {
    id: 'do-greet',
    type: 'do',
    icon: '🙇',
    title: 'ঢোকার সময় greet করো',
    detail: 'Lab-এ ঢুকে সবাইকে একটু মাথা নিচু করে greet করো।',
    ko: '안녕하세요',
    rom: 'annyeonghaseyo',
  },
  {
    id: 'do-leave',
    type: 'do',
    icon: '👋',
    title: 'যাওয়ার সময় বলে যাও',
    detail: 'মানে: "আমি আগে যাচ্ছি"। Senior-রা থাকলে এটা বলেই বেরোবে।',
    ko: '먼저 가보겠습니다',
    rom: 'meonjeo gabogetseumnida',
  },
  {
    id: 'do-thanks',
    type: 'do',
    icon: '🙏',
    title: 'কাজ শেষে ধন্যবাদ দাও',
    detail: 'মানে: "অনেক কষ্ট করেছেন"। দিনের শেষে বা কাজ শেষে সবাইকে বলো।',
    ko: '수고하셨습니다',
    rom: 'sugohasyeotseumnida',
  },
  {
    id: 'do-titles',
    type: 'do',
    icon: '👨‍🏫',
    title: 'Professor-কে 교수님, senior-কে 선배님 বলো',
    detail: 'gyosunim = Professor, seonbaenim = senior। নামের বদলে title use করো।',
    ko: '교수님, 선배님',
    rom: 'gyosunim, seonbaenim',
  },
  {
    id: 'do-two-hands',
    type: 'do',
    icon: '🤲',
    title: 'কিছু দিলে/নিলে দুই হাতে দাও/নাও',
    detail: 'বড়দের কাছ থেকে কিছু নিলে বা দিলে দুই হাত use করা সম্মানের চিহ্ন।',
  },
  {
    id: 'do-meeting',
    type: 'do',
    icon: '📊',
    title: 'Lab meeting-এর জন্য slide/update ready রাখো',
    detail: 'নতুন হলে, বুঝতে না পারলে প্রশ্ন করো; চুপ করে থাকার চেয়ে প্রশ্ন করা ভালো।',
  },
  {
    id: 'do-kakao',
    type: 'do',
    icon: '💬',
    title: 'KakaoTalk group-এ message-এর reply তাড়াতাড়ি দাও',
    detail: 'একটা "네, 알겠습니다" (ne, algetseumnida = "জি, বুঝেছি") হলেও দাও।',
    ko: '네, 알겠습니다',
    rom: 'ne, algetseumnida',
  },
  {
    id: 'do-clean',
    type: 'do',
    icon: '🧹',
    title: 'Lab cleaning/duty-তে অংশ নাও',
    detail: 'Lab-এর ছোট কাজে হাত লাগালে সবাই তোমাকে team-এর অংশ হিসেবে দেখবে।',
  },
  {
    id: 'do-hoesik',
    type: 'do',
    icon: '🍽️',
    title: 'Hoesik (lab dinner)-এ যাও',
    detail: 'Alcohol না খেলে ভদ্রভাবে বলো: "আমি alcohol খাই না"। Juice/পানি নিতে পারো।',
    ko: '술을 못 마셔요',
    rom: 'sureul mot masyeoyo',
  },
  {
    id: 'dont-name',
    type: 'dont',
    icon: '🚫',
    title: 'Senior/professor-কে নাম ধরে ডাকবে না',
    detail: 'সবসময় 교수님 / 선배님 বলো।',
  },
  {
    id: 'dont-late',
    type: 'dont',
    icon: '🚫',
    title: 'Lab meeting-এ দেরি করে আসবে না বা phone use করবে না',
    detail: 'Meeting-এর সময় phone silent করে পকেটে রাখো।',
  },
  {
    id: 'dont-leave',
    type: 'dont',
    icon: '🚫',
    title: 'না বলে lab থেকে চলে যাবে না',
    detail: 'যাওয়ার আগে "먼저 가보겠습니다" বলো।',
  },
  {
    id: 'dont-equipment',
    type: 'dont',
    icon: '🚫',
    title: 'Lab-এর equipment permission ছাড়া use করবে না',
    detail: 'আগে senior-কে জিজ্ঞেস করো, কীভাবে use করতে হয় শিখে নাও।',
  },
  {
    id: 'dont-hide',
    type: 'dont',
    icon: '🚫',
    title: 'Problem লুকাবে না',
    detail: 'ভুল হলে সাথে সাথে senior-কে জানাও; দেরি করলে problem বড় হয়।',
  },
];
