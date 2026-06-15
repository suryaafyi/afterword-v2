Build the complete foundation for Afterword from the approved plan. Execute all 9 phases in order. Here is exactly what each phase must produce:
PHASE 1 — Design tokens

Create src/styles/theme.css with CSS custom properties for all 9 colors: --canvas #FBFBF8, --white #FFFFFF, --mist #DBE3E9, --deep-blue #4A6FA5, --cornflower #6AA6DA, --pear #E1E5AC, --coral #F4845F, --night #111111, --mid-grey #6B7280. Map to Tailwind via @theme inline so bg-canvas, bg-night, text-deep-blue etc. all work as utility classes. Create src/styles/fonts.css: load Scholar via @font-face pointing to the .otf file already in the project. Font family name must be exactly 'Scholar'. Add font-style: italic and font-weight: 400 to the @font-face rule. Map to Tailwind: fontFamily: { scholar: ["'Scholar'", "Georgia", "serif"] }. Both font-scholar and font-helvetica must work as Tailwind utilities.
PHASE 2 — Library files

src/lib/supabase.js: export const supabase = createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_ANON_KEY). src/lib/gemini.js: export const getModel = () => new GoogleGenerativeAI(import.meta.env.VITE_GOOGLE_AI_API_KEY).getGenerativeModel({ model: 'gemini-2.0-flash' }). Also export INTERVIEWER_SYSTEM_PROMPT string. Install: pnpm add @google/generative-ai @supabase/supabase-js
PHASE 3 — AuthContext

src/contexts/AuthContext.jsx: useState for user, session, loading. On mount: supabase.auth.getSession(). onAuthStateChange listener. signUp uses supabase.auth.signUp({ email, password }) client-side ONLY — no edge function. signIn uses supabase.auth.signInWithPassword. signOut uses supabase.auth.signOut. Export useAuth() hook. src/components/ProtectedRoute.jsx: loading → spinner on Night bg. No session → navigate('/welcome', { replace: true }). Session → Outlet.
PHASE 4 — VaultContext

src/contexts/VaultContext.jsx: on user.id change, Promise.all fetches stories count, memories count, recipients list, 2 most recent entries from Supabase. Expose { storiesCount, memoriesCount, recipients, recentEntries, loading, refetch }. Export useVault() hook.
PHASE 5 — AppShell + NavBar + QuickAddSheet

AppShell: outer w-screen h-screen bg-canvas flex flex-row justify-center items-stretch. App column: w-full max-w-[390px] h-full relative overflow-y-auto overflow-x-hidden bg-canvas. Desktop sidebar: hidden lg:flex flex-col justify-center gap-4 pl-10 w-56 flex-shrink-0 — contains "Afterword" font-scholar italic text-2xl text-night, tagline text-mid-grey text-sm, QR code img pointing to VITE_APP_URL, "Best experienced on mobile" text-xs text-mid-grey.
NavBar: fixed bottom-0 left-[50%] translate-x-[-50%] w-full max-w-[390px] h-[68px] bg-night rounded-t-[20px] z-40. 5 tabs evenly spaced: Home, Legacy, [+ button], Vault, People. Icons text-canvas, opacity-50 inactive, opacity-100 active. Active via useLocation() pathname.startsWith(). Center + button: absolute top-0 left-[50%] -translate-x-1/2 -translate-y-[8px], w-12 h-12 rounded-full bg-pear, opens QuickAddSheet on click. Hide NavBar entirely on /legacy/interview and /legacy/capsule/new.
QuickAddSheet: BottomSheet with handle and "What do you want to add?" font-scholar italic text-xl text-night. 2-column grid of 6 option cards (163×72px each, rounded-xl). Story bg-deep-blue text-canvas → /legacy/interview. Memory bg-pear text-night → /legacy/memories/new. Voice Note bg-cornflower text-canvas → /legacy/interview. Letter bg-coral text-canvas → /legacy/capsule/new. Capsule bg-night text-canvas → /legacy/capsule/new. Vault Item bg-mist text-night → /vault. Tapping a card navigates and closes the sheet.
PHASE 6 — Shared UI Components

BottomSheet.jsx: fixed inset-0 z-50, black/40 overlay, sheet absolute bottom-0 max-w-[390px] bg-canvas rounded-t-[20px], translateY(0) open / translateY(100%) closed, 300ms ease-out transition. Drag handle: w-10 h-1 bg-mist rounded-full mx-auto mt-3.
ChapterCard.jsx: accepts chapter prop (my-story|memories|letters|timeline|capsules|practical) and size (full|mini). Full = 342×72px, mini = 116×60px. Colors: my-story=bg-deep-blue text-canvas, memories=bg-pear text-night, letters=bg-coral text-canvas, timeline=bg-cornflower text-canvas, capsules=bg-night text-canvas, practical=bg-mist text-night. Chapter name font-scholar italic. Entry count text-xs opacity-65 below.
PersonAvatar.jsx: accepts name, color (deep-blue|coral|cornflower|pear), showLabels, relationship. Circle 44px with initial letter font-scholar italic. showLabels=true adds name and relationship below. Zero percentages, zero rings.
Badge.jsx: small pill, rounded-full, text-[10px], accepts bg and text color props.
InputField.jsx: variant "dark" = border-b border-canvas/30 bg-transparent text-canvas placeholder:text-canvas/30. Variant "light" = border-b border-mist text-night placeholder:text-mid-grey/60.
PHASE 7 — Router

src/App.jsx: createBrowserRouter with ALL routes from approved plan. Every unbuilt page is a placeholder div. ProtectedRoute wraps all authenticated routes. /r/:token has NO auth wrapper — fully public. Wrap in AuthProvider then VaultProvider.
PHASE 8 — Edge Function

supabase/functions/server/index.tsx. Two routes only: POST /generate-token — insert into unlock_tokens { user_id, recipient_id, is_active: true }, return { token, url: VITE_APP_URL + '/r/' + token }. GET /recipient/:token — validate token, update first_accessed_at if null, fetch user + recipient + assigned content, return as JSON. CORS headers on all responses.
PHASE 9 — PWA

public/manifest.json: name "Afterword", short_name "Afterword", display "standalone", background_color "#FBFBF8", theme_color "#111111", start_url "/", portrait orientation, icons at 192px and 512px. index.html head: manifest link, theme-color meta #111111, mobile-web-app-capable, apple-mobile-web-app-capable, apple-mobile-web-app-status-bar-style black-translucent, apple-mobile-web-app-title Afterword, apple-touch-icon.
VERIFY BEFORE FINISHING:

/ loads with Night bg and "Afterword" in font-scholar italic
/welcome loads with Deep Blue #4A6FA5 full-screen background
/home without auth → redirects to /welcome
NavBar shows on /home, /legacy, /vault, /people — hidden on /legacy/interview
Tapping + opens QuickAddSheet with 6 colored option cards
Desktop lg+ shows 390px app column with sidebar on the right
bg-canvas, bg-night, text-deep-blue, font-scholar work as Tailwind utilities
All routes render without crashing