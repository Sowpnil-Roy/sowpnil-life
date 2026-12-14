# 📱 Sowpnil Roy Life: Architecture (Website version)

Korea te daily life easy korar jonno ekta fully user-friendly Korean language **website**.
VS Code e banabe, **Vercel** e deploy korbe, phone/laptop er browser e link khule chalabe.
Kono Play Store/App Store app lagbe na.

> 📘 Ekdom zero theke shuru korte age `GETTING_STARTED.md` follow koro, tarpor ei file er **Build order** (Section 8) dhore agao.

---

## 1. Tech stack

| Layer | Choice | Keno |
|---|---|---|
| Framework | **React + TypeScript** | Shobcheye popular, tutorial onek, TypeScript bhul dhorte help kore |
| Build tool | **Vite** | Khub fast, setup shohoj |
| Routing | **react-router-dom** (HashRouter) | Page change, Vercel e kono extra config lage na |
| Storage | **localStorage** | Progress, favorite, flashcard browser ei save hoy |
| 🔊 Audio (bola) | **Web Speech API: SpeechSynthesis** | Free Korean uchcharon |
| 🎤 Voice (shona) | **Web Speech API: SpeechRecognition** | Mic e bolle app bujhbe, free |
| 🌐 Translation | **Google Cloud Translation API** | Korean → English/Bangla (Live Translator er jonno) |
| 🔐 Backend | **Vercel Serverless Functions** (`api/` folder) | API key lukiye rakhe, alada server lage na |
| 🚀 Hosting | **Vercel** (free) + **GitHub** | `git push` dilei website auto update, **HTTPS free** (mic er jonno lagbe) |

👉 **Database nei.** Phrase/content code er bhitore TS file e thakbe. Backend shudhu translation er jonno.

---

## 2. High-level diagram

```
          📱 Phone / 💻 Laptop browser  (https://korea-life.vercel.app)
┌──────────────────────────────────────────────────────────────┐
│                         UI LAYER                             │
│   Home │ Hangul │ Phrases │ Cards │ 🌐 Live │ ☰ More         │ ← Bottom nav
└────────────────────────────┬─────────────────────────────────┘
                             │
┌────────────────────────────▼─────────────────────────────────┐
│                     FEATURE MODULES                          │
│  home/  hangul/  phrasebook/  flashcards/  plan/             │
│  voice/  live/  emergency/  dialect/  life/  settings/       │
└───────┬──────────────────────┬──────────────────────┬────────┘
        │                      │                      │
┌───────▼────────┐   ┌─────────▼──────────┐   ┌───────▼────────┐
│ DATA (static)  │   │  LIB (logic)       │   │ BROWSER        │
│ phrases.ts     │   │ speech.ts   🔊     │   │ localStorage   │
│ hangul.ts      │   │ voice.ts    🎤     │   │ Mic / Speaker  │
│ vocab.ts       │   │ liveListen.ts 🎤🔁 │   └────────────────┘
│ plan.ts        │   │ translate.ts 🌐 ───┼──────┐
│ money.ts       │   │ score.ts           │      │ fetch('/api/translate')
│ ingredients.ts │   │ srs.ts             │      │
│ templates.ts   │   │ numbers.ts         │      ▼
│ ...            │   │ storage.ts/backup  │  ┌──────────────────────┐
└────────────────┘   └────────────────────┘  │ VERCEL (server)      │
                                             │ api/translate.ts 🔐  │
                                             │ GOOGLE_API_KEY       │
                                             └──────────┬───────────┘
                                                        ▼
                                             Google Cloud Translation
```

---

## 3. Features (modules)

### 📚 Shekha (Learning)
| # | Module | Ki korbe |
|---|---|---|
| 1 | 🏠 **Home** | Dashboard: Emergency, quick tile, ajker task, card review, prostuti progress, ajker phrase (countdown/streak nei) |
| 2 | 가 **Hangul** | **📚 শেখো** (default): 11 lesson er step-by-step course (`features/hangul/Course.tsx`, data `data/hangulCourse.ts`): English sound diye okkhor → okkhor bhenge shobdo (집 = ㅈ+ㅣ+ㅂ, 🏠 chhobi, 🇬🇧 home → 🇰🇷 집 → 🇧🇩 বাড়ি) → bakko; protita lesson er shese 5 prosner quiz, progress `kl.hangul.course`. Ar Consonant/vowel chart, **syllable builder** (ㄱ+ㅏ = 가) |
| 3 | 💬 **Phrasebook** | 13 category: Basics, 🗓️ Daily talk, Restaurant, Shopping, Bus/Taxi, Bank/ARC, Hospital, Lab, Dorm, ☕ Cafe & store, 📞 Phone & time, 🏫 Campus, 😊 Feelings (notun 5 ta `data/phrasesEveryday.ts` e) |
| 4 | 🃏 **Flashcards** | Spaced repetition (Leitner box), bhule jawa shobdo beshi ashbe |
| 5 | 📅 **Study Plan** | **Note er moto**: 11 shoptahr default note, kintu shob editable: notun note, naam/chhoto lekha/rong (9 ta) bodlano, kaj add/edit/upore-niche/delete, note e lekha, note delete, filter (সব/বাকি/শেষ), "↺ Default" e ferot. Data `kl.planNotes` (`lib/plan.ts`) |
| 6 | 🎤 **Voice practice** | Pronunciation score, voice search, listening mode (Section 3.1). Practice page e: ⭐ ajker 5 ta (date dhore fixed, `kl.practice.day`), 📚 category, 🔁 durbol (best < 70%), ✏️ nijer bakko add/practice/delete (`kl.practice.mine`) |
| 7 | 🔢 **Number & price game** | **Easy → hard level**: Sino 6 level (1–10 → 11–99 → 100–999 → ₩1,000 → ₩10,000 → ₩100,000+), Native 3 level. Notun user Level 1 e; tana 5 ta thik (hint/uttor dekha chara) → porer level khule (`kl.numbers`). 💡 Hint e shongkha bhenge dekhay |

### 🌐 Live help
| # | Module | Ki korbe |
|---|---|---|
| 8 | 🌐 **Live Translator** | Korean ra kotha bolle English/Bangla **subtitle** + optional 🎧 voice (Section 3.2) |
| 9 | 🚨 **Emergency** | 112 (police), 119 (ambulance/fire), 1345 (immigration helpline), emergency phrase; tap korlei call |

### 🏠 Life tools (Korea te daily life)
| # | Module | Ki korbe |
|---|---|---|
| 10 | ✅ **Arrival Setup** (ager "First 30 Days") | Ekhon 💰 Money & Setup er ongsho (`/money/setup`); `/checklist` ekhane redirect kore |
| 11 | 🥫 **Food ingredient checker** | Packet er Korean ingredient (돼지고기, 젤라틴, 주정...) search kore pork/alcohol ache kina dekho |
| 12 | 🗑️ **Garbage guide** | 분리수거: ki kon bag/bin e jabe |
| 13 | 🔬 **Smart Farm vocabulary** | Lab/department er technical shobdo (온실, 양액, 생육, 수확...) |
| 14 | ✉️ **Message templates** | Professor ke email, senior ke KakaoTalk, landlord ke message: copy kore pathao |
| 15b | 🕐 **Bangladesh ⇄ Korea time** (`/time`) | Home e chhoto ghori (🇧🇩 + 🇰🇷 pashapashi, "কোরিয়া 3 ঘণ্টা এগিয়ে"); tap korle boro ghori (second shoho), 📞 bari te phone korar bhalo shomoy (BD shokal 8 – rat 10 → Korea shokal 11 – rat 1), 🔄 time converter (dui dik, ager/porer din), 12/24 ghonta. Phone je time zone ei thakuk, `Intl` + `Asia/Dhaka` / `Asia/Seoul` diye thik shomoy (`lib/timezone.ts`) |
| 15 | 🗣️ **Dialect** | Jinju/Gyeongsang dialect ↔ standard Korean: 93 ta shobdo, 8 category chip, search (Korean/Bangla/Banglish), udahoron bakko, 🎯 quiz (4 option) |

### ⚙️ Settings
| # | Module | Ki korbe |
|---|---|---|
| 16 | ⚙️ **Settings + Backup** | 🌐 **App er bhasha (বাংলা / English)**, 🕐 ghori (12/24 ghonta, Home e dekhabe ki na), speech speed, translator language, font size, theme (Auto/Light/Dark); progress **export/import** (JSON file) |

### 🎓 Academic Prep (Smart Farm master's er prostuti)
| # | Module | Ki korbe |
|---|---|---|
| 17 | 🎓 **Academic Prep** (`/academic`) | Hub: overall progress, "Class shuru: X din baki" (date ar countdown dekhano/lukano edit e bodlano jay), 5 ta section tile + %, **＋ নতুন section** (nijer section: icon/naam/rong/task, `/academic/s/:id`) |
|   | ✉️ Professor Email (`/academic/email`) | Form → English/한국어 intro email live preview, 📋 Copy Subject/Body, Open in Mail (`mailto:`), checklist, tips |
|   | 🐍 Python (`/academic/python`) | 4 shoptahr roadmap (basics → pandas → matplotlib → greenhouse mini project), code snippet + copy |
|   | 🔌 IoT Basics (`/academic/iot`) | Arduino vs Raspberry Pi table, smart farm sensor card (Korean word + 🔊), Wokwi hands-on checklist |
|   | 📖 Reading (`/academic/reading`) | 7 ta background topic (📋 → 📖 → ✅), Google Scholar link, boi suggestion, **My papers** list (add/note/delete) |
|   | 🙇 Lab Culture (`/academic/lab`) | Korean lab er Do / Don't, Korean phrase + 🔊, "✓ Mone rakhbo" tick, Lab phrase e link |

Overall % = Email checklist + Python + IoT task + ✅ reading topic + nijer section er task. Home e "🎓 Academic Prep: X% done" card, More page e tile.

**✏️ Shob editable:** protita Academic page e upore "✏️ Edit" → list er jinish add/edit/upore-niche/delete (↩️ undo), lekha bodlano, "↺ Default" e ferot. Generic `components/EditableList.tsx` + `lib/editable.ts` (`useEditable`: edit na kora porjonto kichu save hoy na). Edit kora data `kl.academic.edit.<naam>` e (`AC_DEFAULTS` er key: emailChecklist, pythonWeeks, sensors, books, custom, hub...).

### 💰 Money & Setup (taka-poysha ar Korea te setup)
| # | Module | Ki korbe |
|---|---|---|
| 18 | 💰 **Money & Setup** (`/money`) | Hub: setup progress, mash e baki (stipend − khoroch, KRW + BDT), 6 tile, disclaimer |
|   | 🎓 Scholarship (`/money/scholarship`) | Ki cover kore (Yes/No/Jani na), stipend, payment date, notes; "Jani na" theke International Office er prosno + English email draft (📋 Copy) |
|   | 💵 Budget (`/money/budget`) | 3 group (jawar age / prothom 1–2 mash / proti mash), custom line add/delete, KRW+BDT total, "Aro lagbe" check, mash e baki + CSS bar |
|   | 💱 Converter (`/money/converter`) | KRW ⇄ BDT ⇄ USD, swap, quick chip, won note er Korean reading + 🔊, manual rate |
|   | 💴 Cash Plan (`/money/cash`) | Koto cash nibe (USD → KRW/BDT), kothay exchange, Bangladesh Bank niyom, safety, checklist |
|   | ✅ Arrival Setup (`/money/setup`) | Phase onujayi timeline (Bangladesh → Day 1–3 → Week 1–2 → 90 din → ARC er por), docs, Korean phrase + 🔊/📺, ARC deadline badge |
|   | 📱 Apps (`/money/apps`) | Naver Map, KakaoMap, KakaoTalk, Papago, Kakao T, Coupang: "Installed" tick |

> ⚠️ Kono dam/fee/stipend data te nei: shob amount 0 theke shuru, user nije dey. Rate: `open.er-api.com` (free, key lage na) → offline hole cache → manual rate shobar upore.

### ⭐ Shob page e thakbe
- 🔊 **Speak button:** prottek phrase er pashe
- 📺 **"Show to Korean" mode:** tap korle full screen e boro Korean lekha, dokandar/driver ke dekhao
- ⭐ **Favorite** ar 🔍 **Search** (type kore ba 🎤 bole)

### 🌐 Bhasha (বাংলা ⇄ English)
Puro app er lekha duto bhashay. Bodlano jay 2 jaygay: header er bhasha button (phone e "বাং · EN" toggle, desktop e বাং | EN duto button), ar Settings → ভাষা · Language. `kl.settings.lang` e save hoy (default `bn`).
- **UI lekha:** `t('বাংলা', 'English')` (`lib/i18n.ts`). Render er shomoy call korte hobe, module level e na.
- **Data lekha** (`src/data/*`, user er edit kora copy o): Bangla string-tai key; `tx(s)` `src/i18n/en/*.ts` dictionary theke English dey. Dictionary te na thakle (user er nijer lekha) jemon ache temon dekhay. Edit box e English mode e English lekha dekhay; user bodlale tar lekha-i save hoy.
- `App.tsx` render er shuru te `setLang()` kore ar `key={lang}` diye puro app notun kore mount kore, tai bhasha bodlale shob lekha ekshathe bodlay (data/progress kichu hariye jay na).
- **Ulta dictionary (বাংলা mode):** data te English e ba "Bangla + English" mishiye lekha thakle (category naam, budget line, plan er kaj...) `src/i18n/bn.ts` + `src/i18n/bn-data.ts` theke puro Bangla dekhay. Tai বাংলা mode e o shob Bangla (shudhu Python, ARC, app er naam, Korean ar romanization chara).
- Search (phrase, dialect, food) duto bhashatei kaj kore (`both()`), Banglish `kw` o age moto.
- Korean lekha ar romanization kokhono bodlay na. Hangul er "বাংলা uchcharon" hint English mode e lukano thake.

### 🧭 Navigation
Nav er list ek jaygay: `lib/nav.ts` (`mainTabs`, `moreSections`, `activeNav`). AppHeader, BottomNav ar More page shobai eta use kore.
- **Header** (`components/AppHeader.tsx`, shob page e): bam e 한 logo + "Sowpnil Roy Life", dan e bhasha button ar laal **112**.
  - Phone e 112 = `tel:112` (shorashori dialer khole). Desktop e "জরুরি 112 · 119" → `/emergency` page.
  - Desktop e majhkhane top nav: হোম · হাঙ্গুল · বাক্য · কার্ড · লাইভ · "সব পেজ ▾" (→ `/more`).
- **📱 Phone/tablet (< 1024px):** niche bottom nav e 5 ta tab (Home · Hangul · Phrases · Cards · Live). Baki shob page Home er "আরও" tile ba `/more` page theke (`.more-tile`).
- **💻 Desktop (≥ 1024px):** bottom nav lukano, header er top nav dekhay. Active link = shobcheye lomba path match (`activeNav`), tai `/money/setup` e "Arrival Setup" active, "Money & Setup" na.
- `components/SideNav.tsx` purono sidebar; ekhon kothao use hoy na (design e nei).
- 🚨 Emergency: phone e header er 112 + More → জরুরি; desktop e header er "জরুরি 112 · 119".

### 🎨 Design ("Split Sticker", zip er HTML design theke)
Design file: `sowpnil-roy-life-design.zip` (21 ta HTML + `assets/style.css`). Notun page banale ba bodlale age oi HTML dekhe milao; nijer moto notun design banio na.
- **Style file:** `src/index.css` (purono base) er pore `src/sticker.css` load hoy (`main.tsx`). Design er shob rong, kard, page layout `sticker.css` e; page onujayi section kora ache (Practice, Numbers, Dialect, Academic, Money, Setup, Food, Garbage, Templates, Settings, Time...).
- **Rong (`:root` variable):** background `--bg` #CFEAFF, lekha `--ink` #13233A, holud `--accent` #FFD23F. Pastel: `--pink`, `--mint`, `--sky`, `--lilac`, `--butter`, `--coral`. Laal `--danger`, sobuj `--green`. Component e notun hard-coded rong na diye ei variable use koro, tahole dark mode nije thik hoy.
- **Font** (internet chara o chole, `@fontsource` diye local): Baloo Da 2 (Bangla/English), Black Han Sans (`--font-ko`, Korean), Space Grotesk (`--font-num`, shonkha/shomoy).
- **Sticker look:** 3px kalo border, niche 6–9px mota border, halka tilt (`tilt-l`, `tilt-r`). Icon er bodole Korean okkhor (glyph), emoji na.
- **Page hero:** `components/PageHeader.tsx` navy hero banay: glyph box, badge, title, desc, dan pashe `right` (seg button ityadi), "← পিছনে" button hero er upore. Glyph/rong `lib/pageMeta.ts` (`pageMeta(path)`) theke ase.
  - Academic page nijer hero banay (`.ac-hero`), PageHeader na.
  - `pageMeta.ts` e helper: `noEmoji()` (data lekha theke emoji/pataka bad), `stripEmoji()`, `catGlyph()` (phrase category er okkhor).
- **Layout helper:** `.split` (side + main, desktop e pashapashi), `.bento`, `lib/useMedia.ts` (JS e media query lagle).
- **Dark mode** (design e nei, nijer banano): Settings → থিম: অটো / লাইট / ডার্ক. `<html data-theme>` diye. Dark rong `sticker.css` er shurute variable e, ar shesh e notun page er hard-coded halka rong er dark bodol (`data-theme='dark'` ar `prefers-color-scheme` duitar jonnoi).
- **Shomoy/tarikh:** duto bhashatei "5:42 PM" ar "Mon, Dec 14" (design er moto). 24 ঘণ্টা option o ache.
- Tap target ≥ 44px; 320px width e kaj kore.
- **Responsive:**
  - `< 720px` phone: ek column, niche bottom nav.
  - `720–1023px` tablet: list/grid 2 column (dialect, academic tile, garbage, food).
  - `≥ 1024px` desktop: top nav, `.split` page e side + main pashapashi, grid 3–6 column (level path 6, emergency number 5, garbage/food 4).
  - Test: 320 / 360 / 768 / 1024 / 1280 px e 34 ta route e (বাংলা + English) horizontal scroll nei.

---

## 3.1 🎤 Voice features

App 2 dik theke voice e kaj korbe: **app bolbe (🔊)** ar **app shunbe (🎤)**.

| Feature | Kivabe kaj kore | Kothay |
|---|---|---|
| 🔊 **Listen** | Tap korle Korean uchcharon. Normal ar 🐢 slow speed | Shob page |
| 🎤 **Pronunciation practice** | Tumi bolbe, app **% score** debe ar bhul syllable laal kore dekhabe | Phrase card, Flashcard, Hangul |
| 🎤 **Voice search** | Bangla te "pani" bolo, "물 주세요" khuje debe | Search bar |
| 🎧 **Listening mode** | Hands-free: category r phrase por por bajbe. Bus e boshe shono | Phrasebook category |
| 🗣️ **Voice flashcard** | বাংলা মানে dekhe Korean bolo, app check korbe | Flashcards |

### Pronunciation practice flow
```
[🔊 Shuno] → [🎤 Bolo] → app ko-KR te shune text banay
      → target phrase er shathe compare (jamo level e)
      → 🎉 90%+ "Darun!"   👍 70–89% "Bhalo, aro ektu"   🔁 <70% "Abar try koro"
      → bhul syllable laal color e highlight
```

---

## 3.2 🌐 Live Translator

Korean ra kotha bolbe, tumi **English ba Bangla te subtitle dekhbe** (chaile 🎧 earphone e shunbe).

### Pipeline
```
🎤 Mic (Korean kotha)
   ↓  liveListen.ts: Web Speech API, continuous mode, auto-restart
📝 Korean text: "다음 주에 실험해요"
   ↓  translate.ts → fetch('/api/translate')
🔐 Vercel function: api/translate.ts (API key ekhane lukano)
   ↓  Google Cloud Translation
🌐 "We'll do the experiment next week" / "Agami shoptahe experiment korbo"
   ↓
📺 SubtitleView (boro font)   +   🎧 (optional) speak(translation, 'en-US' | 'bn-BD')
```

### Screen layout
```
┌─────────────────────────────────┐
│ 🌐 Live Translator   [EN | বাং] │
│─────────────────────────────────│
│ 다음 주에 실험해요                │  ← Korean (chhoto, shekhar jonno)
│ We'll do the experiment next    │  ← Translation (BORO font)
│ week                            │
│                                 │
│ 이 센서 데이터를 확인해 주세요     │
│ Please check this sensor data   │
│                                 │
│ 온실 온도가... (dhushor, typing)  │  ← interim: ekhono bola cholche
│─────────────────────────────────│
│ [🎧 Voice: OFF]  [⏺ START]  [💾] │
└─────────────────────────────────┘
```

### Features
- **Target language:** English / বাংলা toggle
- **Mode:** Subtitle only (recommended) / Subtitle + 🎧 voice
- **Interim text:** bola cholar shomoy dhushor color e, bakko shesh hole translate
- **💾 Transcript save:** conversation shesh e save, pore abar porte parbe
- **📚 Learn from conversation:** transcript er je kono line e tap korle **flashcard e add** hobe. Lab meeting theke shoja Korean shikha!
- **🔬 Glossary:** smart farm shobdo gulo translation er age/pore thik kore dewa (optional, pore)

### ⚠️ Limitation (expectation thik rakho)
| Bishoy | Bastobota |
|---|---|
| Delay | 1–3 second |
| Accuracy | 1-jon, clear kotha hole bhalo. Group/noisy jaygay bhul beshi |
| Dialect | Gyeongsang dialect e STT beshi bhul korte pare |
| Internet | Puro feature online, offline e cholbe na |
| Browser | Android Chrome e shobcheye bhalo |
| Khoroch | Google Cloud Translation e proti mash free quota ache. Shuru te card add kora lagte pare |

### 🤝 Etiquette ar privacy
- Translator use korar age bole nao: "Ami translator app use kori, thik ache?"
- **Audio record kora hobe na**, shudhu text. Transcript shudhu tomar browser e thakbe
- Nijer conversation chara onner kotha record/transcribe korbe na. Korea r privacy niyom mene cholo

---

## 3.3 🏠 Life tools detail

| Tool | Data file | Logic |
|---|---|---|
| ✅ Arrival Setup | `money.ts` (`setupSteps`) | Tick → `kl.money.setup` e save, phase progress (Money & Setup e) |
| 🥫 Food checker | `ingredients.ts` | Search box: Korean shobdo likho/paste koro → 🔴 avoid / 🟡 check koro / 🟢 safe |
| 🗑️ Garbage guide | `garbage.ts` | Category card (general, food, plastic, can, glass, paper) + Korean naam |
| 🔬 Smart Farm vocab | `vocab.ts` (`deck: 'smartfarm'`) | Flashcard e alada deck hishebe |
| ✉️ Templates | `templates.ts` | `[naam]`, `[bishoy]` fill korar box → 📋 Copy button |
| 🔢 Number game | `lib/numbers.ts` | Random dam → Korean reading, 🎤 diye bolao parbe |

> ⚠️ Garbage ar setup er niyom area/dorm onujayi alada hote pare. Korea pouchanor por dorm/university theke confirm kore data update koro.

---

## 4. Folder structure

```
korea-life-korean/
├── api/                             # 🔐 Vercel serverless (backend)
│   └── translate.ts                 # Korean → en/bn
├── public/
│   └── icon-192.png                 # "Add to Home Screen" icon (optional)
├── src/
│   ├── main.tsx
│   ├── App.tsx                      # Router
│   ├── index.css                    # Purono base style (mobile-first)
│   ├── sticker.css                  # 🎨 Design ("Split Sticker"): rong, kard, protita page er layout, dark mode
│   │
│   ├── data/                        # 📦 Shudhu content
│   │   ├── types.ts
│   │   ├── hangul.ts
│   │   ├── hangulCourse.ts         # 📚 11 lesson (okkhor → shobdo + chhobi → bakko), jamoInfo
│   │   ├── phrases.ts
│   │   ├── phrasesEveryday.ts      # Daily talk, Cafe, Phone, Campus, Feelings
│   │   ├── vocab.ts                 # general + smartfarm deck
│   │   ├── plan.ts
│   │   ├── dialect.ts
│   │   ├── emergency.ts
│   │   ├── ingredients.ts           # Food checker
│   │   ├── garbage.ts
│   │   ├── templates.ts             # Email/message
│   │   ├── academic.ts              # 🎓 Email template, Python/IoT plan, reading topic, lab culture
│   │   └── money.ts                 # 💰 Budget line, setup step (ager First 30 Days), apps, cash tips
│   │
│   ├── i18n/en/                     # 🌐 English dictionary (Bangla data string → English): core, hangul, phrases, cards, academic, money, misc
│   ├── i18n/bn.ts, bn-data.ts       # 🌐 Ulta: data er English/mishano lekha → puro Bangla (বাংলা mode)
│   │
│   ├── lib/                         # 🧠 Logic
│   │   ├── speech.ts                # 🔊 TTS
│   │   ├── voice.ts                 # 🎤 Ekbar shona (practice/search)
│   │   ├── liveListen.ts            # 🎤🔁 Continuous shona (translator)
│   │   ├── translate.ts             # 🌐 /api/translate call
│   │   ├── score.ts                 # Pronunciation %
│   │   ├── srs.ts                   # Flashcard scheduling
│   │   ├── hangul.ts                # Syllable compose, romanize (연음 shoho), jamoParts
│   │   ├── numbers.ts               # Number → Korean, game er LEVELS, hint breakdown
│   │   ├── editable.ts              # ✏️ useEditable, note rong, uid, moveItem
│   │   ├── plan.ts                  # 📅 Study plan note (kl.planNotes), planStats
│   │   ├── nav.ts                   # 🧭 mainTabs + moreSections + activeNav
│   │   ├── pageMeta.ts              # 🎨 Page er hero glyph/rong/badge, noEmoji, stripEmoji, catGlyph
│   │   ├── useMedia.ts              # Media query hook (phone/desktop)
│   │   ├── timezone.ts              # 🕐 BD/KR shomoy (Intl), convertTime, formatClock (10:30 AM / 22:30), useNow
│   │   ├── i18n.ts                  # 🌐 t('বাংলা','English'), tx() dictionary lookup, setLang
│   │   ├── storage.ts               # localStorage wrapper
│   │   ├── backup.ts                # Export/import
│   │   ├── academic.ts              # 🎓 Progress hishab, template fill, Scholar link, safe URL
│   │   ├── currency.ts              # 💱 Rate (live/cache/manual), convert, format
│   │   └── money.ts                 # 💰 Budget hishab, setup progress, ARC deadline, checklist migration
│   │
│   ├── components/                  # ♻️ Reusable UI
│   │   ├── AppHeader.tsx            # 🧭 Upore header: logo, desktop top nav, বাং/EN, 112
│   │   ├── BottomNav.tsx            # 📱 phone/tablet
│   │   ├── SideNav.tsx              # (purono sidebar, ekhon use hoy na)
│   │   ├── WorldClock.tsx           # 🕐 Home er BD ⇄ KR ghori + ZoneClock
│   │   ├── LangToggle.tsx           # 🌐 Header er বাং · EN (phone) / বাং | EN (desktop) + Settings er duto tab
│   │   ├── EditableList.tsx         # ✏️ generic add/edit/upore-niche/delete list
│   │   ├── EditControls.tsx         # ✏️ Edit toggle, ↺ Default banner, ColorDots
│   │   ├── PageHeader.tsx           # 🎨 Navy page hero (glyph, badge, title, desc, ← পিছনে)
│   │   ├── Icon.tsx                 # SVG line icon (nav, header, list)
│   │   ├── PhraseCard.tsx
│   │   ├── SpeakButton.tsx
│   │   ├── MicButton.tsx
│   │   ├── ScoreResult.tsx
│   │   ├── ShowToKoreanModal.tsx
│   │   ├── SearchBar.tsx
│   │   ├── SubtitleView.tsx         # 🌐 Translator subtitle
│   │   ├── CopyButton.tsx
│   │   ├── ProgressBar.tsx
│   │   ├── ChecklistItem.tsx        # Tick row (detail + link shoho)
│   │   └── MoneyInput.tsx           # 💰 Amount (comma, negative na) + currency select
│   │
│   └── features/                    # 📱 Screen
│       ├── home/HomePage.tsx
│       ├── hangul/HangulPage.tsx
│       ├── hangul/Course.tsx        # 📚 step-by-step course + quiz
│       ├── phrasebook/PhrasebookPage.tsx
│       ├── phrasebook/CategoryPage.tsx
│       ├── flashcards/FlashcardsPage.tsx
│       ├── plan/PlanPage.tsx
│       ├── voice/PracticePage.tsx
│       ├── voice/ListeningMode.tsx
│       ├── games/NumberGamePage.tsx
│       ├── live/LiveTranslatePage.tsx
│       ├── live/TranscriptsPage.tsx
│       ├── emergency/EmergencyPage.tsx
│       ├── dialect/DialectPage.tsx
│       ├── life/FoodCheckerPage.tsx
│       ├── life/GarbagePage.tsx
│       ├── life/TemplatesPage.tsx
│       ├── more/MorePage.tsx        # ☰ baki shob feature er tile
│       ├── settings/SettingsPage.tsx
│       ├── time/TimePage.tsx        # 🕐 Boro ghori, phone korar shomoy, converter
│       ├── academic/                # 🎓 Academic Prep
│       │   ├── AcademicPage.tsx     # Hub: progress + 5 tile
│       │   ├── EmailPage.tsx
│       │   ├── PythonPage.tsx
│       │   ├── IotPage.tsx
│       │   ├── ReadingPage.tsx
│       │   ├── LabCulturePage.tsx
│       │   ├── CustomSectionPage.tsx # ＋ nijer banano section (/academic/s/:id)
│       │   └── shared.tsx           # AcTop (Edit toggle), TaskList, EditableText
│       └── money/                   # 💰 Money & Setup
│           ├── MoneyPage.tsx        # Hub
│           ├── ScholarshipPage.tsx
│           ├── BudgetPage.tsx
│           ├── ConverterPage.tsx
│           ├── CashPlanPage.tsx
│           ├── SetupPage.tsx        # Arrival setup timeline (ager First 30 Days)
│           └── AppsPage.tsx
├── index.html
├── vite.config.ts
├── tsconfig.json
└── package.json
```

**Main rule:**
- `data/` e shudhu content
- `lib/` e shudhu logic
- `features/` e shudhu screen
- `api/` e shudhu server code (API key shudhu ekhane)

---

## 5. Data model

```ts
// src/data/types.ts
export interface Phrase {
  id: string;      // "rest-01"
  ko: string;      // "이거 주세요"
  rom: string;     // "igeo juseyo"
  bn: string;      // "Eta din"
  note?: string;
  kw?: string[];   // 🎤 voice search keyword (Bangla script + English)
}

export interface PhraseCategory {
  id: string;
  icon: string;
  title: string;
  phrases: Phrase[];
}

export interface VocabCard {
  id: string;
  deck: 'general' | 'smartfarm' | 'transcript';
  ko: string;
  rom: string;
  bn: string;
}

export interface PlanWeek {
  week: number;
  phase: string;
  tasks: string[];
}

export interface ChecklistItem {
  id: string;
  title: string;   // "ARC (외국인등록증) apply"
  detail: string;  // ki lagbe, kothay jete hobe
}

export interface Ingredient {
  ko: string;      // "젤라틴"
  en: string;      // "gelatin"
  bn: string;      // "Gelatin (beshirbhag pork theke)"
  level: 'avoid' | 'check' | 'ok';
}

export interface MessageTemplate {
  id: string;
  title: string;   // "Professor ke email"
  to: 'professor' | 'senior' | 'landlord' | 'office';
  body: string;    // [naam], [bishoy] placeholder shoho
}

export interface TranscriptLine {
  ko: string;
  translated: string;
  lang: 'en' | 'bn';
  time: string;    // ISO
}

// 🎓 Academic Prep
export interface AcademicTask { id: string; title: string; detail?: string; link?: { label: string; url: string } }
export interface AcademicWeek { id: string; title: string; tasks: AcademicTask[] }   // "Week 1: Python basics"
export interface ReadingTopic { id: string; title: string; why: string; keywords: string[]; ko?: string; rom?: string }
export type ReadingStatus = 'todo' | 'reading' | 'done';
export interface MyPaper { id: string; title: string; url?: string; topicId?: string; status: ReadingStatus; note?: string }
export interface CultureTip { id: string; icon: string; title: string; detail: string; type: 'do' | 'dont'; ko?: string; rom?: string }
export interface SmartFarmSensor { id: string; icon: string; name: string; measures: string; words: { ko: string; rom: string; bn: string }[] }

// 💰 Money & Setup
export type Currency = 'KRW' | 'BDT' | 'USD';
export interface BudgetLine { id: string; label: string; amount: number; currency: Currency; note?: string; custom?: boolean }  // amount default 0
export interface BudgetGroup { id: 'predeparture' | 'firstMonths' | 'monthly'; title: string; hint: string; lines: BudgetLine[] }
export interface SetupStep {
  id: string; phase: 'before' | 'day1' | 'week1' | 'within90' | 'afterArc'; icon: string; title: string; detail: string;
  docs?: string[]; ko?: string; rom?: string; bn?: string; link?: { label: string; url: string };  // url "/..." hole app er bhitorer page
}
export interface AppInfo { id: string; icon: string; name: string; why: string; when: 'now' | 'arrival' | 'afterArc'; tip?: string }
```

### Example data

```ts
// src/data/phrases.ts
export const categories: PhraseCategory[] = [
  {
    id: 'restaurant', icon: '🍜', title: 'Restaurant',
    phrases: [
      { id: 'rest-01', ko: '이거 주세요', rom: 'igeo juseyo', bn: 'Eta din', kw: ['এটা', 'দিন', 'this'] },
      { id: 'rest-02', ko: '물 좀 주세요', rom: 'mul jom juseyo', bn: 'Ektu pani din', kw: ['পানি', 'জল', 'water'] },
      { id: 'rest-03', ko: '돼지고기 들어가요?', rom: 'dwaejigogi deureogayo?', bn: 'Ete ki pork ache?' },
    ],
  },
];

// src/data/ingredients.ts
export const ingredients: Ingredient[] = [
  { ko: '돼지고기', en: 'pork',         bn: 'Shukorer mangsho',          level: 'avoid' },
  { ko: '돈육',     en: 'pork meat',    bn: 'Shukorer mangsho',          level: 'avoid' },
  { ko: '돈지',     en: 'lard',         bn: 'Shukorer chorbi',           level: 'avoid' },
  { ko: '라드',     en: 'lard',         bn: 'Shukorer chorbi',           level: 'avoid' },
  { ko: '베이컨',   en: 'bacon',        bn: 'Bacon (pork)',              level: 'avoid' },
  { ko: '젤라틴',   en: 'gelatin',      bn: 'Gelatin (beshirbhag pork)', level: 'check' },
  { ko: '햄',       en: 'ham',          bn: 'Ham (mostly pork)',         level: 'check' },
  { ko: '주정',     en: 'ethanol',      bn: 'Alcohol',                   level: 'check' },
  { ko: '맛술',     en: 'cooking wine', bn: 'Ranna r wine',              level: 'check' },
];

// src/data/vocab.ts (smart farm deck)
export const smartFarmVocab: VocabCard[] = [
  { id: 'sf-01', deck: 'smartfarm', ko: '온실',   rom: 'onsil',        bn: 'Greenhouse' },
  { id: 'sf-02', deck: 'smartfarm', ko: '양액',   rom: 'yangaek',      bn: 'Nutrient solution' },
  { id: 'sf-03', deck: 'smartfarm', ko: '생육',   rom: 'saengyuk',     bn: 'Growth (gach er briddhi)' },
  { id: 'sf-04', deck: 'smartfarm', ko: '수확',   rom: 'suhwak',       bn: 'Harvest (fosol tola)' },
  { id: 'sf-05', deck: 'smartfarm', ko: '광합성', rom: 'gwanghapseong', bn: 'Photosynthesis' },
  { id: 'sf-06', deck: 'smartfarm', ko: '센서',   rom: 'senseo',       bn: 'Sensor' },
  { id: 'sf-07', deck: 'smartfarm', ko: '실험',   rom: 'silheom',      bn: 'Experiment' },
];

// src/data/templates.ts
export const templates: MessageTemplate[] = [
  {
    id: 'prof-email', title: 'Professor ke email', to: 'professor',
    body: `교수님께,

안녕하십니까, 교수님. 스마트팜학과 석사과정 [naam]입니다.

[bishoy]

감사합니다.
[naam] 드림`,
  },
];
```

### localStorage keys

| Key | Ki save hoy |
|---|---|
| `kl.favorites` | `string[]`: favorite phrase id |
| `kl.srs` | `{ [cardId]: { box: 1-5, due: "2026-12-20" } }` |
| `kl.plan` | `{ "w1-t0": true, ... }`: purono study plan tick (ekhon shudhu `kl.planNotes` banate migrate) |
| `kl.planNotes` | `PlanNote[]`: `{ id, title, sub, color, body, items: { id, text, done }[] }`; edit na korle thake na (default + `kl.plan` tick) |
| `kl.numbers` | `{ sino: 1-6, native: 1-3 }`: number game e koyta level khola |
| `kl.practice.mine` | `{ id, ko, bn }[]`: nijer practice bakko |
| `kl.practice.day` | `{ date, ids }`: aj koyta phrase practice kora holo (⭐ ajker 5 ta) |
| `kl.hangul.course` | `{ [lessonId]: { best } }`: Hangul course er shesh kora lesson + quiz score |
| `kl.academic.edit.*` | Academic er edit kora list/lekha (`emailChecklist`, `pythonWeeks`, `custom`, `hub` ...); `null`/na thakle default |
| `kl.academic.customTicks` | `{ [taskId]: true }`: nijer banano section er task tick |
| `kl.voice` | `{ [phraseId]: { best: 92, tries: 4 } }` |
| `kl.transcripts` | `{ id, date, lines: TranscriptLine[] }[]` (shesh 20 ta rakho) |
| `kl.customCards` | `VocabCard[]`: transcript theke add kora card |
| `kl.settings` | `{ speechRate: 0.85, liveLang: 'en', liveVoice: false, fontSize: 'md', theme: 'auto', arrivalDate, name, lang: 'bn' \| 'en', clock24: false, showClock: true }` |
| `kl.academic.emailForm` | `{ myName, professorName, myUniversity, myInterest, myEmail }` |
| `kl.academic.email` | `{ [taskId]: true }`: professor email checklist |
| `kl.academic.python` | `{ [taskId]: true }`: Python roadmap |
| `kl.academic.iot` | `{ [taskId]: true }`: IoT checklist |
| `kl.academic.readingTopics` | `{ [topicId]: 'todo' \| 'reading' \| 'done' }` |
| `kl.academic.papers` | `MyPaper[]`: professor er suggest kora paper |
| `kl.academic.lab` | `{ [tipId]: true }`: lab culture "✓ Mone rakhbo" |

| `kl.money.setup` | `{ [stepId]: true }`: Arrival setup (purono `kl.checklist` app shuru te ekhane merge hoy, tarpor muche jay) |
| `kl.money.arrivalDate` | `"2027-03-01"`: ARC deadline (+90 din) er jonno |
| `kl.money.scholarship` | `{ name, covers: { [id]: 'yes' \| 'no' \| 'unknown' }, stipend, currency, payDay, firstPayMonth, notes, myName }` |
| `kl.money.budget` | `{ values: { [lineId]: { amount, currency } }, custom: { [groupId]: BudgetLine[] }, haveBdt }` |
| `kl.money.converter` | `{ amount, from, to }` |
| `kl.money.cashPlan` | `{ usd }` |
| `kl.money.cash` | `{ [itemId]: true }`: cash checklist |
| `kl.money.apps` | `{ [appId]: true }`: installed |
| `kl.money.rates` | `{ KRW, BDT, updated, fetchedAt }`: shesh live rate (cache) |
| `kl.money.manualRates` | `{ KRW?, BDT?, updated }`: user er rate, live er cheye agey |

> 🎓 Shob Academic key `kl.academic.` ar 💰 Money key `kl.money.` diye shuru, tai Backup export/import e automatic chole ashe.

> 💡 **Voice search keyword (`kw`):** Bangla te bolle mic Bangla script e text dey ("পানি"). Tai phrase e Bangla script keyword rakho.

> ⚠️ **localStorage = oi browser e.** Phone er Chrome er data laptop e dekhabe na. Browser data clear korle muche jabe, tai **Backup** use koro.

---

## 6. Core logic

### a) 🔊 Korean uchcharon: `lib/speech.ts`
```ts
export function speak(text: string, lang = 'ko-KR', rate = 0.85): Promise<void> {
  return new Promise(resolve => {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang;   // 'ko-KR' | 'en-US' | 'bn-BD'
    u.rate = rate;   // 0.6 = 🐢 slow
    const voice = speechSynthesis.getVoices().find(v => v.lang.startsWith(lang.slice(0, 2)));
    if (voice) u.voice = voice;
    u.onend = () => resolve();
    u.onerror = () => resolve();
    speechSynthesis.speak(u);
  });
}
```

### b) 🎤 Ekbar shona: `lib/voice.ts`
```ts
const SR: any = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
export const isVoiceSupported = () => !!SR;

export function listen(lang: 'ko-KR' | 'bn-BD' | 'en-US'): Promise<string[]> {
  return new Promise((resolve, reject) => {
    if (!SR) return reject(new Error('not-supported'));
    const rec = new SR();
    rec.lang = lang;
    rec.interimResults = false;
    rec.maxAlternatives = 3;
    let done = false;
    rec.onresult = (e: any) => {
      done = true;
      resolve(Array.from(e.results[0]).map((r: any) => r.transcript as string));
    };
    rec.onerror = (e: any) => { done = true; reject(new Error(e.error)); }; // 'not-allowed' | 'no-speech' | 'network'
    rec.onend = () => { if (!done) reject(new Error('no-speech')); };
    rec.start();
  });
}
```

### c) 🎤🔁 Continuous shona (translator): `lib/liveListen.ts`
```ts
const SR: any = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

export function startLive(
  onInterim: (text: string) => void,   // bola cholche (dhushor)
  onFinal: (text: string) => void,     // bakko shesh → translate
  onError: (err: string) => void,
) {
  const rec = new SR();
  rec.lang = 'ko-KR';
  rec.continuous = true;
  rec.interimResults = true;
  let running = true;

  rec.onresult = (e: any) => {
    for (let i = e.resultIndex; i < e.results.length; i++) {
      const r = e.results[i];
      if (r.isFinal) onFinal(r[0].transcript.trim());
      else onInterim(r[0].transcript);
    }
  };
  rec.onerror = (e: any) => {
    if (e.error === 'not-allowed') { running = false; onError('Mic permission dao'); }
  };
  rec.onend = () => { if (running) rec.start(); }; // Chrome nije bondho korle abar chalu
  rec.start();

  return () => { running = false; rec.stop(); }; // stop function
}
```

### d) 🌐 Translate (browser side): `lib/translate.ts`
```ts
export async function translate(text: string, target: 'en' | 'bn'): Promise<string> {
  const r = await fetch('/api/translate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, target }),
  });
  if (!r.ok) throw new Error('translate-failed');
  const data = await r.json();
  return data.translated as string;
}
```

### e) 🔐 Translate (server side): `api/translate.ts`
```ts
// Vercel serverless function. API key shudhu ekhane, browser e kokhono na.
export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });

  const { text, target } = req.body ?? {};
  if (typeof text !== 'string' || !text.trim() || text.length > 1000)
    return res.status(400).json({ error: 'bad text' });
  if (target !== 'en' && target !== 'bn')
    return res.status(400).json({ error: 'bad target' });

  const r = await fetch(
    `https://translation.googleapis.com/language/translate/v2?key=${process.env.GOOGLE_API_KEY}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ q: text, source: 'ko', target, format: 'text' }),
    },
  );
  if (!r.ok) return res.status(502).json({ error: 'google error' });

  const data = await r.json();
  res.json({ translated: data.data.translations[0].translatedText });
}
```

### f) Pronunciation score: `lib/score.ts`
Hangul ke jamo te bhenge (한 → ㅎㅏㄴ) compare kori, tahole choto bhul o dhora pore.
```ts
const I = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
const M = 'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ';
const F = ' ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ';

function toJamo(text: string): string {
  let out = '';
  for (const ch of text.replace(/[\s.,?!]/g, '')) {
    const c = ch.charCodeAt(0) - 0xac00;
    if (c < 0 || c > 11171) { out += ch; continue; }
    out += I[Math.floor(c / 588)] + M[Math.floor((c % 588) / 28)] + (c % 28 ? F[c % 28] : '');
  }
  return out;
}

function distance(a: string, b: string): number {   // Levenshtein
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      dp[i][j] = Math.min(dp[i-1][j] + 1, dp[i][j-1] + 1, dp[i-1][j-1] + (a[i-1] === b[j-1] ? 0 : 1));
  return dp[a.length][b.length];
}

export function pronunciationScore(target: string, heard: string[]): number {
  const t = toJamo(target);
  const best = Math.max(...heard.map(h => {
    const x = toJamo(h);
    return 1 - distance(t, x) / Math.max(t.length, x.length, 1);
  }));
  return Math.round(Math.max(0, best) * 100);
}
```

### g) 🎧 Listening mode
```ts
const wait = (ms: number) => new Promise(r => setTimeout(r, ms));

export async function playCategory(phrases: Phrase[], stop: () => boolean) {
  for (const p of phrases) {
    if (stop()) break;
    await speak(p.ko, 'ko-KR', 0.8);
    await wait(1500);              // nije repeat korar shomoy
    await speak(p.ko, 'ko-KR', 0.8);
    await wait(2500);
  }
}
```

### h) Hangul syllable builder: `lib/hangul.ts`
```ts
const INITIAL = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';            // 19
const MEDIAL  = 'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ';         // 21
const FINAL   = ' ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ'; // 28

export function compose(i: string, m: string, f = ' ') {
  const code = 0xac00 + (INITIAL.indexOf(i) * 21 + MEDIAL.indexOf(m)) * 28 + FINAL.indexOf(f);
  return String.fromCharCode(code); // compose('ㅎ','ㅏ','ㄴ') → "한"
}
```

### i) Flashcard (Leitner): `lib/srs.ts`
```ts
const INTERVAL_DAYS = [0, 1, 3, 7, 14, 30]; // box 0..5

// "Jantam" → box +1, "Bhule gesi" → box 1 e fere jay
export function review(box: number, correct: boolean) {
  const newBox = correct ? Math.min(box + 1, 5) : 1;
  const due = new Date();
  due.setDate(due.getDate() + INTERVAL_DAYS[newBox]);
  return { box: newBox, due: due.toISOString().slice(0, 10) };
}
```

### j) 🔢 Number → Korean: `lib/numbers.ts`
```ts
const DIGITS = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];
const SMALL = ['', '십', '백', '천'];
const BIG = ['', '만', '억'];

// 12500 → "만 이천오백"  (dam bolle shathe "원" jog koro)
export function sinoKorean(n: number): string {
  if (n === 0) return '영';
  const parts: string[] = [];
  let i = 0;
  while (n > 0) {
    const chunk = n % 10000;
    if (chunk) {
      let s = '';
      const ds = String(chunk).padStart(4, '0');
      for (let j = 0; j < 4; j++) {
        const d = Number(ds[j]);
        if (!d) continue;
        const unit = SMALL[3 - j];
        s += (d === 1 && unit ? '' : DIGITS[d]) + unit; // 1000 = 천, 일천 na
      }
      if (i === 1 && chunk === 1) s = '';                // 10000 = 만, 일만 na
      parts.unshift(s + BIG[i]);
    }
    n = Math.floor(n / 10000);
    i++;
  }
  return parts.join(' ');
}
```

### k) Save/load: `lib/storage.ts`
```ts
export function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function save<T>(key: string, value: T) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full / blocked */
  }
}
```

### l) 💾 Backup: `lib/backup.ts`
```ts
export function exportBackup() {
  const data: Record<string, string> = {};
  Object.keys(localStorage)
    .filter(k => k.startsWith('kl.'))
    .forEach(k => (data[k] = localStorage.getItem(k) ?? ''));
  const blob = new Blob([JSON.stringify(data)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `sowpnil-roy-life-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
}

export async function importBackup(file: File) {
  const data = JSON.parse(await file.text());
  Object.entries(data).forEach(([k, v]) => {
    if (k.startsWith('kl.') && typeof v === 'string') localStorage.setItem(k, v);
  });
  location.reload();
}
```

---

## 7. Setup & Deploy

### 7.1 Local e chalano (VS Code)
`GETTING_STARTED.md` er Step 0–9 follow koro. Short e:
```bash
npm create vite@latest korea-life-korean -- --template react-ts
cd korea-life-korean
npm install
npm install react-router-dom
npm run dev
```

### 7.2 GitHub e code rakho
```bash
git init
git add .
git commit -m "first version"
git branch -M main
git remote add origin https://github.com/TOMAR-NAAM/korea-life-korean.git
git push -u origin main
```

### 7.3 Vercel e deploy
1. **vercel.com** e GitHub diye login
2. **Add New → Project** → `korea-life-korean` repo → **Deploy**
3. Framework preset **Vite** auto dhorbe. 1–2 minute e link ready (`https://korea-life-korean.vercel.app`)
4. **Porer bar theke:** code change → `git push` → website auto update ✨

### 7.4 🌐 Translator er jonno (porer phase e)
1. **console.cloud.google.com** e project banao → **Cloud Translation API** enable → **API key** banao
2. API key te **restriction** dao: shudhu Cloud Translation API use korte parbe
3. Vercel → Project → **Settings → Environment Variables** → `GOOGLE_API_KEY` = tomar key → **Redeploy**
4. Local e `api/` test korte:
   ```bash
   npm install -g vercel
   vercel dev
   ```
   (`npm run dev` e `api/` chole na, `vercel dev` e chole)

⚠️ API key **kokhono** `src/` er bhitore ba GitHub e rakhbe na.

### 7.5 Phone e "app er moto" use
Phone er Chrome e link kholo → ⋮ menu → **Add to Home screen**. Home screen e icon ashbe, tap korlei website khulbe.

---

## 8. Build order

### Phase A: Core website (~1.5 shoptah)
| Step | Ki banabe | Shomoy |
|---|---|---|
| 1 | Project setup + `App.tsx` + BottomNav (`GETTING_STARTED.md`) | 1 din |
| 2 | `speech.ts` + `SpeakButton` | ½ din |
| 3 | **Phrasebook** (shob category) + Show-to-Korean modal | 2–3 din |
| 4 | **Hangul** chart + syllable builder | 2 din |
| 5 | `storage.ts` + Favorites + Search | 1 din |
| 6 | **Deploy to Vercel** 🚀 | ½ din |

### Phase B: Shekha (~1 shoptah)
| Step | Ki banabe | Shomoy |
|---|---|---|
| 7 | **Study Plan** checkbox | 1 din |
| 8 | **Flashcards** (SRS) + Smart Farm deck | 2 din |
| 9 | Home dashboard + **More** page | 1 din |
| 10 | 🔢 Number & price game | 1 din |

### Phase C: Life tools (~1 shoptah)
| Step | Ki banabe | Shomoy |
|---|---|---|
| 11 | ✅ Arrival Setup checklist (ekhon 💰 Money & Setup e) | ½ din |
| 12 | 🥫 Food ingredient checker | 1 din |
| 13 | 🗑️ Garbage guide + 🗣️ Dialect + 🚨 Emergency | 1 din |
| 14 | ✉️ Message templates + Copy button | 1 din |
| 15 | ⚙️ Settings + 💾 Backup/restore | 1 din |

### Phase D: Voice (~4 din)
| Step | Ki banabe | Shomoy |
|---|---|---|
| 16 | 🎤 `voice.ts` + `MicButton` + voice search | 1 din |
| 17 | 🎤 `score.ts` + Pronunciation practice | 2 din |
| 18 | 🎧 Listening mode + voice flashcard | 1 din |

### Phase E: Live Translator (~1 shoptah)
| Step | Ki banabe | Shomoy |
|---|---|---|
| 19 | Google Cloud setup + `api/translate.ts` + Vercel env variable | 1 din |
| 20 | `liveListen.ts` + `translate.ts` + **English subtitle** | 2 din |
| 21 | বাংলা option + 🎧 voice output + settings | 1 din |
| 22 | 💾 Transcript save + tap → flashcard e add | 2 din |

**Total ~5 shoptah.** Phase A shesh hole-i deploy koro, tarpor proti phase shesh e `git push`.
Korea jawar age (March) **Phase A–C** shesh korar target rakho. Voice ar Translator Korea giyeo banate parbe.

---

## 9. UI/UX rules

- **Mobile-first:** shob design age phone er jonno
- **Boro tap target:** button kompokkhe 44px
- **Bottom navigation:** ek hate use kora jay, 5 tab er beshi na
- **Korean text boro:** Korean font বাংলা lekhar cheye boro
- **3 line format:** Korean → romanization → বাংলা ortho (app er shob UI lekha বাংলা horofe; Banglish search kw er moddhe lukano ache)
- **Subtitle boro ar high contrast:** translator e translation text shobcheye boro
- **Voice feedback clear:** mic on thakle laal pulse animation, shesh hole sathe sathe result
- **Fallback:** mic/translator kaj na korle bujhar moto message dekhao, website jeno kokhono atke na jay
- **Loading state:** translate hote deri hole "..." dekhao

---

## 10. ⚠️ Limitation summary

| Feature | Internet | Browser | Khoroch |
|---|---|---|---|
| Website khola | ✅ Lagbe | Shob | Free (Vercel) |
| 🔊 Uchcharon | Lagbe (website er jonno) | Shob (Korean voice installed thakle) | Free |
| 🎤 Voice practice/search | ✅ Lagbe | Chrome best, Safari mostly, Firefox ❌ | Free |
| 🌐 Live Translator | ✅ Lagbe | Chrome best | Free quota, tarpor Google billing |
| 💾 Progress | Na | Oi browser ei thake | Free |

---

## 11. Future ideas (porer version)

**Shekha moja korte:**
- 🔥 XP, level, badge, daily goal
- 💬 Scripted role-play conversation (restaurant/doctor)
- ⌨️ Korean typing game (KakaoTalk e chat korar jonno)
- 📝 TOPIK I practice question
- 🎙️ Nijer voice record kore native er shathe compare
- 🔤 Konglish list (컴퓨터, 커피, 버스)
- 📒 Mistake notebook (kom score er phrase auto joma)

**Website improve:**
- ✏️ My phrases: nijer phrase add
- 🌙 Dark mode
- 📤 Phrase share (KakaoTalk/WhatsApp)
- 💱 Taka ↔ Won converter

**Boro upgrade:**
- ☁️ Supabase diye login + cloud sync (shob device e eki progress)
- 🤖 AI voice conversation partner (role-play)
- 🔬 AI translation + smart farm glossary (translator aro accurate)
- 📷 Camera diye menu/packet scan → Food checker e auto search
