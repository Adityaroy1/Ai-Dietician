# 🥗 AI Dietician Pro

A personalized nutrition planner with **live Gemini AI chat**, built with React + Vite.

---

## 🚀 Setup (Run Locally)

### 1. Install dependencies
```bash
npm install
```

### 2. Add your Gemini API key
```bash
# Copy the example env file
cp .env.example .env
```
Then open `.env` and replace `your_gemini_api_key_here` with your actual key.

> 🔑 Get a **free** Gemini API key at: https://aistudio.google.com/app/apikey

### 3. Start the dev server
```bash
npm run dev
```
Open http://localhost:5173 in your browser.

---

## 🌐 Deploy / Host Online (Free)

### Option A — Vercel (Recommended, easiest)
1. Push this folder to a GitHub repo
2. Go to https://vercel.com → Import your repo
3. In Vercel project settings → **Environment Variables** → add:
   - Key: `VITE_GEMINI_API_KEY`
   - Value: your Gemini key
4. Deploy — you'll get a live URL instantly!

### Option B — Netlify
1. Push to GitHub
2. Go to https://netlify.com → New site from Git
3. Build command: `npm run build`
4. Publish directory: `dist`
5. In Site Settings → **Environment Variables** → add `VITE_GEMINI_API_KEY`
6. Redeploy

### Option C — GitHub Pages
```bash
npm run build
# Then upload the /dist folder to GitHub Pages
```
Note: For GitHub Pages you need to set the `base` in `vite.config.js` to your repo name.

---

## 📁 Project Structure

```
ai-dietician/
├── index.html              # Entry HTML
├── vite.config.js          # Vite config
├── .env.example            # API key template (rename to .env)
├── .gitignore              # Keeps .env out of git
└── src/
    ├── main.jsx            # React entry point
    ├── App.jsx             # View router
    ├── gemini.js           # Gemini API integration
    ├── styles/
    │   └── global.css      # All styles
    └── components/
        ├── StartView.jsx   # Welcome page
        ├── InputView.jsx   # User input form
        ├── ResultView.jsx  # Results + meal plan
        └── AiChat.jsx      # Gemini AI chat widget
```

---

## ⚠️ Security Note

- Never commit your `.env` file to GitHub (it's already in `.gitignore`)
- Always add your API key via the hosting platform's environment variable settings
- The Gemini free tier is generous — no credit card needed
