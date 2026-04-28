# Heal · Held · Heard — Mental Wellness Studio

A full-stack Next.js 15 mental wellness platform.

---

## Project Structure

```
wellness-studio/              ← npm run dev from HERE
├── app/                      ← Next.js App Router (pages + API routes)
│   ├── layout.tsx            ← Root layout (Header, AnimatePresence)
│   ├── globals.css           ← Design tokens + Tailwind
│   ├── page.tsx              ← Homepage
│   ├── about/page.tsx
│   ├── blog/page.tsx
│   ├── breathe/page.tsx
│   ├── contact/page.tsx
│   ├── echo/page.tsx
│   ├── faqs/page.tsx
│   ├── how-it-works/page.tsx
│   ├── intake/page.tsx
│   ├── quiz/page.tsx
│   ├── sanctuary-room/page.tsx
│   ├── specialties/[slug]/page.tsx
│   └── api/                  ← Backend API routes (Next.js Route Handlers)
│       ├── chat/route.ts         POST — Gemini AI chatbot
│       ├── echo/
│       │   ├── analyze/route.ts  POST — transcript → emotional analysis
│       │   └── report/route.ts   POST — weekly Echo report + email
│       ├── sanctuary/join/route.ts  POST — room assignment
│       └── send-intake/route.ts  POST — intake form → Resend email
│
├── components/
│   ├── breathing/            BreathingTool, BreathingModal, BreathingWidget
│   ├── chatbot/              ChatbotWidget, ChatDrawer, CrisisButton, TypingIndicator
│   ├── echo/                 EchoRecorder, EchoDashboard, EchoReport
│   ├── layout/               Header
│   ├── mindful/              MindfulGames (Focus Dot, Gratitude Jar, Calm Clouds)
│   ├── quiz/                 QuizShell, QuizIntro, QuizProgress, QuizQuestionCard,
│   │                         QuizResults, CrisisBanner, QuizEntryWidget
│   ├── sanctuary/            SanctuaryLanding, SanctuaryWaiting, SanctuaryRoom
│   ├── sections/
│   │   ├── About/AboutPreview.tsx
│   │   └── FAQ/FAQPreview.tsx
│   └── ui/                   CTA, Footer, Quote, Sanctuary, SanctuaryEntry,
│                             Specialties
│
├── lib/
│   ├── chatbot/crisisKeywords.ts
│   ├── quiz/                 types, questions, scoring, index
│   └── sanctuary/            roomUtils, supabaseClient
│
├── store/
│   ├── chatStore.ts          Zustand — chat state (sessionStorage)
│   └── echoStore.ts          Zustand — echo entries (localStorage)
│
├── .env.example              ← Copy to .env.local and fill in keys
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json             ← @/* maps to ./*
└── package.json
```

---

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables
cp .env.example .env.local
# Fill in GEMINI_API_KEY, RESEND_API_KEY, NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY

# 3. Start the dev server
npm run dev
# → http://localhost:3000
```

---

## Environment Variables

| Variable | Where to get it |
|---|---|
| `GEMINI_API_KEY` | [Google AI Studio](https://aistudio.google.com/app/apikey) |
| `RESEND_API_KEY` | [Resend Dashboard](https://resend.com/api-keys) |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase Dashboard → Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase Dashboard → Settings → API |

> The app works without Supabase (sanctuary feature will be unavailable) and without Resend (intake emails silently skipped). Only `GEMINI_API_KEY` is required for the core chatbot and echo features.

---

## Pages

| Route | Description |
|---|---|
| `/` | Homepage with all tools |
| `/about` | Full therapist bio + "Seek professional help" CTA |
| `/intake` | 3-step intake form |
| `/breathe` | Standalone breathing tool |
| `/echo` | Voice journal (The Echo) |
| `/quiz` | Wellness self-assessment |
| `/sanctuary-room` | Anonymous listening room |
| `/specialties/[anxiety\|trauma\|burnout]` | Specialty detail pages |
| `/faqs` | Full FAQ accordion |
| `/contact` | Contact info + booking |
| `/blog` | Blog listing |
| `/how-it-works` | Feature explainer |