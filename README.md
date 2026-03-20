# EventGenie — AI Event Concierge

> **Plan the perfect corporate offsite in seconds.** Describe your event in plain English and get an AI-curated venue proposal with cost estimates, justification, and amenity details.

## ✨ Features

- **AI Venue Proposals** — Powered by Google Gemini 1.5 Flash with structured JSON output
- **History Persistence** — All past proposals saved to Firebase Firestore, visible on refresh
- **Clean Modern UI** — Dark glassmorphism design with smooth animations
- **Graceful Fallback** — Works with mock data if API keys are not configured

---

## 🚀 Local Setup

### 1. Clone & Install

```bash
git clone <your-repo-url>
cd EventGenie
npm install
```

### 2. Configure Environment Variables

Copy the example env file:
```bash
cp .env.example .env.local
```

Then fill in your credentials in `.env.local`:

```env
GEMINI_API_KEY=your_gemini_api_key_here

FIREBASE_PROJECT_ID=your_firebase_project_id
FIREBASE_CLIENT_EMAIL=your_firebase_client_email
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
```

#### Getting API Keys

**Gemini API Key:**
1. Go to [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Click "Create API key" — it's free

**Firebase Credentials:**
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project → Enable Firestore Database
3. Go to **Project Settings → Service Accounts → Generate new private key**
4. Copy `project_id`, `client_email`, and `private_key` into `.env.local`

> **Note:** The app works without API keys — it returns a realistic mock proposal so you can still see the full UI.

### 3. Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| AI | Google Gemini 1.5 Flash |
| Database | Firebase Firestore |
| Styling | Vanilla CSS |
| Deployment | Vercel |

---

## 📁 Project Structure

```
EventGenie/
├── app/
│   ├── api/proposals/route.ts   # POST (generate) + GET (history)
│   ├── globals.css              # Design system
│   ├── layout.tsx               # Root layout + metadata
│   └── page.tsx                 # Main page
├── components/
│   ├── ProposalCard.tsx         # Venue proposal card
│   └── LoadingAnimation.tsx     # AI planning animation
├── lib/
│   ├── firebase.ts              # Firebase Admin SDK
│   └── gemini.ts                # Gemini AI + prompt
├── .env.example                 # Required environment variables
└── README.md
```

---

## 🌐 Deployment (Vercel)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project** → Import your repo
3. Add environment variables in Vercel dashboard (same as `.env.local`)
4. Click **Deploy**

---

## 🤝 API Reference

### `POST /api/proposals`
Generate a new venue proposal.

**Request Body:**
```json
{ "query": "A 10-person leadership retreat in the mountains for 3 days with a $4k budget" }
```

**Response:**
```json
{
  "success": true,
  "data": {
    "query": "...",
    "createdAt": "2026-03-19T06:16:37.000Z",
    "proposal": {
      "venueName": "Aspen Mountain Lodge",
      "location": "Aspen, Colorado, USA",
      "estimatedCost": "$3,800 - $4,200",
      "whyItFits": "...",
      "eventType": "Leadership Retreat",
      "capacity": "10-15 guests",
      "duration": "3 days / 2 nights",
      "amenities": ["Mountain View Conference Room", "..."],
      "bestSeason": "Spring & Fall"
    }
  }
}
```

### `GET /api/proposals`
Returns all past proposals ordered by newest first.
