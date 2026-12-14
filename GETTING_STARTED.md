# 🚀 Getting Started (zero theke)

Ei folder e puro website ready ache. Nicher step gulo follow korlei chalate parbe.

---

## Step 0: Ja ja install lagbe (ekbar)
1. **Node.js** (LTS): https://nodejs.org → download → install
2. **VS Code**: https://code.visualstudio.com
3. **Git**: https://git-scm.com (GitHub e rakhte chaile)

Check korte terminal e:
```bash
node -v
npm -v
```

## Step 1: Folder ta VS Code e kholo
VS Code → **File → Open Folder** → `language website` folder.
Terminal kholo: **View → Terminal** (ba `` Ctrl + ` ``).

## Step 2: Package install (prothom bar)
```bash
npm install
```

## Step 3: Local e chalao
```bash
npm run dev
```
Terminal e `http://localhost:5173` link ashbe → Ctrl + click → website khulbe. 🎉
Code change korle save korlei browser auto update hobe.

## Step 4: Phone e test (eki WiFi te)
```bash
npm run dev:phone
```
Terminal e `Network: http://192.168.x.x:5173` link ashbe, phone er browser e eta kholo.
⚠️ Ekhane mic (🎤) kaj na korte pare, karon mic er jonno **HTTPS** lage. Vercel e deploy korle HTTPS free.

## Step 5: Production build check
```bash
npm run build
```
Kono error na thakle `dist/` folder e final website toiri hoy.

## Step 6: GitHub e rakho
GitHub e `korea-life-korean` naame notun (empty) repo banao, tarpor:
```bash
git init
git add .
git commit -m "first version"
git branch -M main
git remote add origin https://github.com/TOMAR-NAAM/korea-life-korean.git
git push -u origin main
```

## Step 7: Vercel e deploy
1. **vercel.com** e GitHub diye login
2. **Add New → Project** → repo select → **Deploy**
3. 1–2 minute e link: `https://korea-life-korean.vercel.app`
4. Porer bar theke shudhu `git push` → website auto update ✨

## Step 8: 🌐 Live Translator chalu (optional, porer phase)
1. **console.cloud.google.com** → project → **Cloud Translation API** enable → **API key** banao
2. Key te restriction dao: shudhu Cloud Translation API
3. Vercel → Project → **Settings → Environment Variables** → `GOOGLE_API_KEY` = key → **Redeploy**
4. Local e `api/` test:
   ```bash
   npm install -g vercel
   copy .env.example .env      # tarpor .env e key bosao
   vercel dev
   ```
⚠️ API key kokhono `src/` e ba GitHub e rakhbe na (`.env` already `.gitignore` e ache).

## Step 9: Phone e "app er moto"
Phone er Chrome e link kholo → ⋮ menu → **Add to Home screen**.

---

## 📁 Kothay ki ache
| Ki change korte chao | File |
|---|---|
| Phrase add/edit | `src/data/phrases.ts` |
| Flashcard shobdo | `src/data/vocab.ts` |
| Study plan | `src/data/plan.ts` |
| Arrival setup / Food / Garbage | `src/data/money.ts`, `ingredients.ts`, `garbage.ts` |
| Email/message template | `src/data/templates.ts` |
| Color / design | `src/index.css` |

Bistarito design: `ARCHITECTURE.md`.
