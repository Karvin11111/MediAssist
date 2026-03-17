# 🏥 MedAssist — Your Smart Health Companion

An AI-powered medical assistance website that analyzes symptoms against a 220+ disease database and provides health insights, OTC medicine suggestions, and home remedy videos.

## ✨ Features

- 🔍 **Smart Symptom Analysis** — Select from 58 symptoms, filter by severity and days
- 🧠 **Disease Prediction Engine** — Jaccard + precision similarity scoring against 220+ diseases
- 💊 **OTC Medicine Suggestions** — Age & severity-aware recommendations
- 🌿 **Home Remedy Videos** — YouTube API integration
- 🏥 **Hospital Finder** — Geolocation-based Google Maps redirect
- 🌙 **Dark/Light Mode** — Full theme toggle
- 📱 **Fully Responsive** — Works on all devices
- 🔒 **Privacy First** — All processing happens in-browser, no data sent to servers

---

## 🚀 Quick Start

### Prerequisites
- Node.js 16+
- npm or yarn

### Install & Run

```bash
cd medassist
npm install
npm start
```

App runs at `http://localhost:3000`

---

## 🌐 Deploy to Netlify

### Option 1: Drag & Drop
1. Run `npm run build`
2. Go to [netlify.com](https://netlify.com)
3. Drag the `build/` folder into Netlify's deploy area

### Option 2: GitHub Integration
1. Push this folder to a GitHub repo
2. Connect the repo on [app.netlify.com](https://app.netlify.com)
3. Build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `build`
4. Click **Deploy** — Netlify handles the rest!

### Environment Variables (Optional)
Set `REACT_APP_YT_API_KEY` in Netlify's environment variables for YouTube video integration.

---

## 📺 YouTube API Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a project → Enable **YouTube Data API v3**
3. Create an API key (restrict to your Netlify domain)
4. Open `src/pages/DetailsPage.jsx`
5. Replace `YOUR_YOUTUBE_API_KEY` with your actual key

Or use environment variable:
```js
const YT_API_KEY = process.env.REACT_APP_YT_API_KEY || 'YOUR_KEY';
```

---

## 📁 Project Structure

```
medassist/
├── public/
│   ├── index.html
│   └── Real_Disease_Symptom_Database_220.xlsx   ← disease database
├── src/
│   ├── components/
│   │   ├── Navbar.jsx              ← sticky top navigation
│   │   ├── ConfidenceRing.jsx      ← animated SVG confidence meter
│   │   └── FloatingAssistant.jsx   ← floating help button
│   ├── pages/
│   │   ├── HomePage.jsx            ← landing page with user form
│   │   ├── DiagnosePage.jsx        ← symptom selector + severity
│   │   ├── ResultsPage.jsx         ← top 5 disease cards
│   │   └── DetailsPage.jsx         ← full disease details + videos
│   ├── styles/
│   │   └── global.css              ← all design tokens + animations
│   ├── utils/
│   │   └── prediction.js           ← Excel loader + prediction engine
│   ├── App.jsx                     ← routing + state management
│   └── index.js                    ← React entry point
├── netlify.toml
└── package.json
```

---

## 🧠 Prediction Algorithm

The engine uses a multi-factor scoring approach:

```
Final Score = 
  (Jaccard Similarity × 0.4 + Precision × 0.6)    ← symptom match
  + Age Group Bonus  (±0.05 to +0.10)
  + Severity Match   (±0.10)
  + Duration Match   (±0.03 to +0.08)
```

**Jaccard Similarity**: `|A ∩ B| / |A ∪ B|` — how similar your symptom set is to the disease's
**Precision**: `matched / total_selected` — how many of your symptoms match

Top 5 results are ranked by confidence percentage.

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Primary Blue | `#0a6cdc` |
| Teal | `#00bfa5` |
| Green | `#1db97a` |
| Display Font | Syne |
| Body Font | DM Sans |
| Border Radius | 16px |
| Card Shadow | `0 8px 32px rgba(10,44,128,0.12)` |

---

## ⚕️ Medical Disclaimer

MedAssist is an educational tool only. It does not provide medical diagnosis or treatment advice. Always consult a qualified healthcare professional for medical concerns.

---

*Built with React + SheetJS + CSS Glassmorphism*
