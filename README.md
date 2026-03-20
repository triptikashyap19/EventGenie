<p align="center">
  <h1 align="center">🏰 EventGenie — AI Event Concierge for India</h1>
  <p align="center">
    <strong>Describe your dream event → Get an AI-curated Indian venue proposal in seconds.</strong>
  </p>
  <p align="center">
    <a href="https://eventgenie-ten.vercel.app">🌐 Live Demo</a>&nbsp;&nbsp;·&nbsp;&nbsp;
    <a href="#features">Features</a>&nbsp;&nbsp;·&nbsp;&nbsp;
    <a href="#tech-stack">Tech Stack</a>&nbsp;&nbsp;·&nbsp;&nbsp;
    <a href="#local-setup">Setup</a>
  </p>
</p>

---

## 🎯 What It Does

EventGenie is a full-stack **AI-powered event planning concierge** built specifically for the Indian market. Users describe their event in natural language — and within seconds, get a beautifully structured venue proposal with:

- 🏛️ **Venue Name** — Real Indian palaces, mahals, heritage hotels, resorts, and 5-star properties
- 📍 **Location & Region** — Mapped across India (Rajasthan, Kerala, Goa, Himachal, Maharashtra…)
- 💰 **Estimated Cost in ₹** — Budget-aware pricing in Indian Rupees
- ✍️ **"Why It Fits"** — AI-generated justification with cultural and regional context
- 🎯 **Event Details** — Capacity, duration, best season, and curated amenity lists

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| **AI Venue Proposals** | Powered by Google Gemini — takes natural language input and returns structured JSON with venue, cost, justification, and amenities |
| **India-Specific Intelligence** | AI prompt engineered to recommend mahals, palaces, heritage hotels, hill stations, backwater resorts — with ₹ pricing |
| **Data Persistence** | All proposals stored in Supabase (PostgreSQL) — history survives page refreshes |
| **Wishlist** | ❤️ Save your favorite venues for future reference, persisted in localStorage |
| **Loading Animation** | India-themed multi-step loading states while AI generates proposals |
| **Responsive Design** | Premium dark UI with teal/gold palette, floating particles, shimmer effects, and smooth animations |

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| **Framework** | [Next.js 14](https://nextjs.org/) (App Router, TypeScript) |
| **AI** | [Google Gemini](https://ai.google.dev/) (gemini-2.0-flash) |
| **Database** | [Supabase](https://supabase.com/) (PostgreSQL) |
| **Styling** | Vanilla CSS (custom design system, animations) |
| **Fonts** | [Outfit](https://fonts.google.com/specimen/Outfit) + [DM Sans](https://fonts.google.com/specimen/DM+Sans) |
| **Deployment** | [Vercel](https://vercel.com/) |

---

## 📁 Project Structure

```
EventGenie/
├── app/
│   ├── api/proposals/route.ts   # POST: generate proposal  |  GET: fetch history
│   ├── globals.css              # Complete design system (teal/gold, animations)
│   ├── layout.tsx               # Root layout, fonts, SEO metadata
│   └── page.tsx                 # Main page (search, results, wishlist, history)
├── components/
│   ├── ProposalCard.tsx         # Venue card (full + compact) with ❤️ wishlist
│   └── LoadingAnimation.tsx     # Multi-step AI loading animation
├── lib/
│   ├── gemini.ts                # Gemini AI client + India-specific prompt
│   └── supabase.ts              # Supabase client initialization
├── .env.example                 # Required environment variables
└── README.md
```

---

## 🚀 Local Setup

### Prerequisites
- Node.js 18+
- A [Gemini API key](https://aistudio.google.com/app/apikey) (free)
- A [Supabase project](https://supabase.com/) (free tier)

### 1. Clone & Install

```bash
git clone https://github.com/triptikashyap19/EventGenie.git
cd EventGenie
npm install
```

### 2. Configure Environment

```bash
cp .env.example .env.local
```

Fill in your credentials in `.env.local`:

```env
GEMINI_API_KEY=your_gemini_api_key

NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 3. Set Up Supabase Database

In your [Supabase Dashboard](https://supabase.com/dashboard), create a `proposals` table:

| Column | Type | Default | Primary |
|--------|------|---------|---------|
| `id` | int8 | auto-increment | ✅ |
| `query` | text | — | — |
| `proposal` | jsonb | — | — |
| `created_at` | timestamptz | `now()` | — |

Then add **RLS Policies** (Authentication → Policies):
- **SELECT** → Allow for `anon` role → Expression: `true`
- **INSERT** → Allow for `anon` role → Check: `true`

### 4. Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## 🤝 API Reference

### `POST /api/proposals`

Generate a new AI venue proposal.

**Request:**
```json
{
  "query": "Royal retreat in a Rajasthan mahal, 30 guests"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "query": "Royal retreat in a Rajasthan mahal, 30 guests",
    "created_at": "2026-03-20T17:30:00.000Z",
    "proposal": {
      "venueName": "Samode Palace",
      "location": "Samode, Rajasthan",
      "region": "Rajasthan",
      "estimatedCost": "₹18,00,000 - ₹25,00,000",
      "whyItFits": "A magnificent 475-year-old heritage property...",
      "eventType": "Royal Leadership Retreat",
      "capacity": "30 guests",
      "duration": "3 days / 2 nights",
      "amenities": ["Heritage suites", "Royal dining", "Camel safari", "..."],
      "bestSeason": "October - February"
    }
  }
}
```

### `GET /api/proposals`

Returns all past proposals, ordered newest first.

---

## 🌐 Deployment

The app is deployed on Vercel:

**🔗 [https://eventgenie-ten.vercel.app](https://eventgenie-ten.vercel.app)**

To deploy your own:

```bash
npx vercel --prod
```

Set environment variables in Vercel Dashboard → Settings → Environment Variables.

---

## 📋 Assignment Checklist

| Requirement | Status |
|-------------|--------|
| AI endpoint with structured JSON response | ✅ |
| Venue Name, Location, Cost, "Why it fits" | ✅ |
| Database persistence (Supabase) | ✅ |
| History visible on page refresh | ✅ |
| Clean search input | ✅ |
| Loading animation | ✅ |
| Professional result cards + history | ✅ |
| Full-stack flow (frontend ↔ backend ↔ DB) | ✅ |
| Live deployed URL | ✅ |
| Public GitHub repo with README | ✅ |

### Bonus Features
- 🇮🇳 India-specific venue intelligence (mahals, palaces, heritage hotels)
- ❤️ Wishlist to save favorite venues
- 🎨 Premium dark UI with teal/gold palette and micro-animations
- 📱 Fully responsive design
- 🌤️ Region-specific best season recommendations

---

<p align="center">
  Built with ♥ using Next.js, Gemini AI, and Supabase
</p>
