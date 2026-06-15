# Plan: Afterword App — Foundation

## Context

The user wants to build **Afterword**, a mobile-first React PWA described in full in the attached spec. They will be adding individual designed Figma screens incrementally. The goal of this session is to establish the **structural foundation** — routing, auth, contexts, shell, core components, and Supabase integration — so each screen can be dropped in cleanly as they arrive.

---

## What We're Building

A full-stack React + Supabase PWA. Key traits:
- 390px centered column (mobile-first), desktop sidebar shows QR
- Custom design tokens (canvas/night/deep-blue/pear/coral/mist/cornflower)
- Scholar (serif) + Helvetica Neue typography
- Supabase for auth, PostgreSQL, and storage
- Gemini 2.0 Flash for AI interviewer
- React Router v6 with protected routes
- 25+ screens across 6 tabs

---

## Phase 1 — Design System & Tokens

**File:** `src/styles/theme.css`

Override the existing CSS variables with Afterword's design tokens:
```
--canvas: #FBFBF8  --white: #FFFFFF  --mist: #DBE3E9
--deep-blue: #4A6FA5  --cornflower: #6AA6DA  --pear: #E1E5AC
--coral: #F4845F  --night: #111111  --mid-grey: #6B7280
```

Map these to Tailwind utilities via `@theme inline`. Load Scholar via `@font-face` in `src/styles/fonts.css` pointing to the `.otf` asset already in the project (not Google Fonts — Scholar is a paid font).

---

## Phase 2 — Supabase & Env Setup

**Files:**
- `src/lib/supabase.js` — `createClient(VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY)`
- `src/lib/gemini.js` — `GoogleGenerativeAI(VITE_GOOGLE_AI_API_KEY)`, export `getModel()`

Install missing packages:
- `@google/generative-ai` (Gemini)
- `resend` (email) — only if not already present

---

## Phase 3 — Auth Context

**File:** `src/contexts/AuthContext.jsx`

- On mount: `supabase.auth.getSession()` → set session
- `onAuthStateChange` subscription → update session/user
- Expose: `{ user, session, loading, signUp, signIn, signOut }`

**File:** `src/components/ProtectedRoute.jsx`
- Loading → full-screen spinner on canvas bg
- No session → `navigate('/welcome')`
- Session → `<Outlet />`

---

## Phase 4 — Vault Context

**File:** `src/contexts/VaultContext.jsx`

On auth: parallel Supabase fetches for:
- `stories` count
- `memories` count
- `recipients` list
- 2 most recent entries

Expose: `{ storiesCount, memoriesCount, recipients, recentEntries, loading, refetch() }`

---

## Phase 5 — Layout Shell & Navigation

**`src/components/layout/AppShell.jsx`**
- Outer: `w-screen h-screen bg-canvas flex flex-row justify-center`
- App column: `w-full max-w-[390px] h-full relative overflow-hidden bg-canvas`
- Desktop sidebar (lg+): `w-60 hidden lg:flex flex-col justify-center gap-6 pl-8`
  - "Afterword" in font-scholar italic text-2xl
  - Tagline text-mid-grey text-sm
  - QR code pointing to VITE_APP_URL
  - "Best experienced on mobile" text-xs

**`src/components/layout/NavBar.jsx`**
- Fixed bottom, bg-night, rounded-t-[20px], h-[68px]
- 5 tabs: Home / Legacy / + / Vault / People
- Center + button: bg-pear rounded-full, absolute top-[-8px], opens QuickAddSheet
- Active tab via `useLocation()` matching route prefix
- Hidden on: `/legacy/interview`, `/legacy/capsule/new`

**`src/components/layout/QuickAddSheet.jsx`**
- Global BottomSheet with 6 quick-add cards
- Story → `/legacy/interview`, Memory → `/legacy/memories/new`
- Letter → `/legacy/capsule/new`, Capsule → `/legacy/capsule/new`
- Voice Note → `/legacy/interview`, Vault Item → `/vault`

---

## Phase 6 — Shared UI Components

**`src/components/ui/`** — create or adapt:
- `BottomSheet.tsx` — fixed overlay, drag handle, slide animation, pb-safe
- `ChapterCard.tsx` — book/icon, title, subtitle, count badge
- `PersonAvatar.tsx` — circle with initial or photo, optional label
- `Badge.tsx` — small colored pill (mood, trigger type)
- `InputField.tsx` — bottom-border-only style (no box) for onboarding
- `SkeletonCard.tsx` — mist-colored loading placeholder

---

## Phase 7 — Router Setup

**File:** `src/app/App.tsx`

> Note: `PersonDetailPage` (`/people/:id`) includes a **"Generate shareable link"** button. On tap it calls `POST /generate-token` on the edge function with `{ user_id, recipient_id }`. The response `{ token }` is used to construct the full URL (`VITE_APP_URL + '/r/' + token`), displayed in a copy-to-clipboard modal. This is the only entry point to activate the `/r/:token` recipient experience.



Use `createBrowserRouter` + `RouterProvider`:

```
/                    → SplashPage
/welcome             → WelcomePage
/onboarding/recipients → OnboardingRecipients
/onboarding/account  → OnboardingAccount
/onboarding/about    → OnboardingAbout
/onboarding/trusted  → OnboardingTrusted
/onboarding/checkin  → OnboardingCheckin
/onboarding/complete → OnboardingComplete

[ProtectedRoute]
  /home              → HomePage
  /legacy            → LegacyPage
  /legacy/interview  → InterviewPage (no NavBar)
  /legacy/interview/result → InterviewResultPage
  /legacy/stories    → StoriesPage
  /legacy/memories   → MemoriesPage
  /legacy/memories/new → MemoryNewPage
  /legacy/capsules   → CapsulesPage
  /legacy/capsule/new → CapsuleNewPage (no NavBar)
  /legacy/timeline   → TimelinePage
  /vault             → VaultPage
  /vault/:category   → VaultCategoryPage
  /people            → PeoplePage
  /people/:id        → PersonDetailPage
  /people/:id/preview → PersonPreviewPage
  /checkin           → CheckinPage
  /settings          → SettingsPage

/r/:token            → RecipientExperiencePage (public, no auth)
```

Each route file starts as a placeholder `<div>` so the router doesn't break as screens are added.

---

## Phase 8 — Supabase Backend (Edge Function)

**File:** `supabase/functions/server/index.tsx`

User signup stays **client-side only** using `supabase.auth.signUp({ email, password })` in the React component. A Supabase trigger auto-inserts the `users` row — no edge function route needed for signup.

Edge function handles only:
- `POST /generate-token` — INSERT into `unlock_tokens { user_id, recipient_id, is_active: true }`, return `{ token, url: VITE_APP_URL + '/r/' + token }`
- `GET /recipient/:token` — validate token, `UPDATE first_accessed_at` if null, fetch user + recipient + assigned stories/memories/capsules

All routes: open CORS, logger middleware, detailed error messages.

KV store (via `kv_store.tsx`) for onboarding session data (recipients temp storage).

---

## Phase 9 — PWA Assets

- `public/manifest.json` — name "Afterword", display "standalone", theme_color "#111111", bg "#FBFBF8"
- `src/sw.js` — cache-first for static assets, network-first for API
- `index.html` — manifest link, theme-color meta, apple-mobile-web-app-capable

---

## Required Packages to Install

```bash
pnpm add @google/generative-ai
pnpm add @supabase/supabase-js  # if not already present
```

---

## Supabase Tables Expected (user creates via Supabase UI)

| Table | Key columns |
|---|---|
| `users` | id, full_name, year_of_birth, city, avatar_url, trusted_contact_*, checkin_interval_days, last_checkin_at, onboarding_complete |
| `stories` | id, user_id, title, body, ai_generated, created_at |
| `memories` | id, user_id, title, body, photo_urls, mood, created_at |
| `recipients` | id, user_id, name, relationship, personal_message, voice_note_url |
| `capsules` | id, user_id, recipient_id, trigger_type, body, is_sealed, sealed_at |
| `vault_items` | id, user_id, category, title, subtitle, masked_number, notes |
| `unlock_tokens` | id, user_id, recipient_id, token, is_active, first_accessed_at |
| `interview_sessions` | id, user_id, messages (json), created_at |

---

## Verification

1. App loads at `/` — Splash screen renders on canvas/night bg
2. `/welcome` route shows correctly without auth
3. Onboarding flow navigates step by step
4. Protected routes redirect to `/welcome` when no session
5. Desktop sidebar visible at lg+ breakpoint
6. NavBar hides on interview/capsule-new routes
7. QuickAddSheet opens/closes on + tap
8. Supabase signup creates user row
