# HabitBoost — Release readiness report

Pre-launch hardening audit. Use this for internal testing and Play Store submission.

---

## 1. Flow verification (critical paths)

| Flow | Loading guard | finally / cleanup | Modal closes on success | Toast once | Duplicate prevented | Verdict |
|------|----------------|-------------------|--------------------------|------------|----------------------|---------|
| **Create Habit** | `isSubmitting` + early return | `finally { setIsSubmitting(false) }` | `onClose()` in try | Yes | Guard + disabled button | ✅ Safe |
| **Edit Habit** | Same as Create | Same | Same | Yes | Same | ✅ Safe |
| **Start Challenge** | Optimistic: close immediately, no wait | N/A (fire-and-forget) | `onClose()` before Firestore | Yes | Guard + disabled | ✅ Safe |
| **Complete Habit** | Store + subscription | N/A | N/A | Implicit | Idempotent | ✅ Safe |
| **Delete Habit** | `isDeleting` + ConfirmDialog `isLoading` | `finally` + `setDeletingId(null)` | Dialog closes on confirm | Yes | Guard | ✅ Safe |
| **Abandon Challenge** | `isAbandoning` + `isLoading` | `finally` | Same | Yes | Guard | ✅ Safe |
| **Delete Account** | `isDeleting` + button `isLoading` | `finally { setIsDeleting(false) }` | Stays open on error only | Yes | Guard | ✅ Safe |
| **Sign Out** | Near-instant | N/A | AuthGuard redirects | N/A | N/A | ✅ Safe |
| **Onboarding complete** | `isSubmitting` guard | `finally` | Navigates away | Yes | Guard | ✅ Safe |
| **Save Reflection** | `isSubmitting` guard | `finally` + `onClose()` in try | Yes | Yes | Guard | ✅ Safe |
| **Refresh persistence** | N/A | N/A | N/A | N/A | Firestore subscriptions | ✅ Safe |
| **Offline** | OfflineBanner + toasts on fail | N/A | N/A | N/A | N/A | ✅ Acceptable |

**Stuck-loader / modal-open bug:** Addressed. Create Habit and Edit Habit close the modal and clear loading in try/finally. Start Challenge uses optimistic UI (modal closes and list updates immediately; Firestore runs in background). All other submit flows use `finally` and/or loading flags so the UI does not stay stuck.

---

## 2. Error monitoring

- **Logger** (`src/lib/logger.ts`): `logError`, `logWarn`, `logInfo`; sanitizes context (no password/token); used in ErrorBoundary and global handlers.
- **Global handlers** (`main.tsx`): `installGlobalErrorHandlers()` for `window.error` and `unhandledrejection`; errors go through `logError`.
- **Sentry** (`src/lib/sentry.ts`): Optional. Set `VITE_SENTRY_DSN` in env to enable. Captures unhandled errors, route/context via ErrorBoundary and logger; `setUser(uid, email)` on auth change; `beforeSend` and `ignoreErrors` to avoid sensitive/noisy events.
- **Error boundaries**: Route-level (`router.tsx`): each route wrapped in `<ErrorBoundary boundary="...">` with retry + reload; `componentDidCatch` logs and (when DSN set) Sentry receives the error.

**To enable Sentry:** Add `VITE_SENTRY_DSN=https://...@sentry.io/...` to `.env` and rebuild.

---

## 3. Legal / trust / compliance pages

- **Privacy Policy**: `/privacy` — `src/features/legal/PrivacyPolicyPage.tsx` (data collected, retention, rights, contact).
- **Terms of Service**: `/terms` — `src/features/legal/TermsPage.tsx` (acceptance, use, content, deletion, contact).
- **Account deletion**: `/delete-account` — `src/features/legal/DeleteAccountPage.tsx` (in-app path + email request; what gets deleted; Play-compliant).

**Settings links:** Profile → Settings → Legal & Support: Privacy Policy, Terms of Service, Account deletion & data, Contact Support. All point to in-app routes or mailto.

**Production URLs:** When deployed, use your domain (e.g. `https://habitboost.app/privacy`) in Play Console and Data Safety.

---

## 4. PWA / TWA readiness

| Item | Status |
|------|--------|
| `manifest.json` | ✅ name, short_name, description, start_url, scope, display, orientation, theme_color, background_color, categories, icons (SVG + PNG refs), screenshots placeholder |
| `index.html` | ✅ viewport-fit=cover, theme-color, apple-mobile-web-app, favicon → `/icons/icon.svg` |
| Service worker | ✅ `public/sw.js`: install/activate, fetch (navigation + static assets), cache name versioned |
| Registration | ✅ `main.tsx`: `navigator.serviceWorker.register('/sw.js')` on load |
| Safe areas | ✅ CSS utilities + TopBar/BottomTabBar/PageContainer use safe-area |
| `.well-known/assetlinks.json` | ⚠️ Present; **replace** `TODO:REPLACE_WITH_YOUR_SIGNING_CERTIFICATE_SHA256_FINGERPRINT` with real SHA256 before TWA |
| PNG icons | ❌ **Release blocker:** Manifest references `/icons/icon-48.png` … `icon-512.png` and maskable; files are missing. Add real PNGs (e.g. from `public/icons/icon.svg`) for 192, 512, and maskable at minimum. |

**Before generating the Android TWA package:** Add PNG icons, host the app at the final HTTPS URL, and set the correct fingerprint in `assetlinks.json`.

---

## 5. Play Store submission checklist

### Target SDK
- **New apps:** Target **API level 35** (Android 15). When building the TWA (e.g. Bubblewrap), ensure the generated project uses `targetSdkVersion 35`.

### Must-fix before submission
1. **PNG app icons** — Generate from `public/icons/icon.svg` (e.g. 192, 512, maskable). Required for manifest and Play listing.
2. **assetlinks.json** — Host at `https://your-domain/.well-known/assetlinks.json` with the signing certificate SHA256 fingerprint.
3. **Production base URL** — Deploy PWA to final HTTPS domain; set Privacy Policy and Account deletion URLs to that domain (e.g. `https://habitboost.app/privacy`, `https://habitboost.app/delete-account`).

### Required Play Console entries
- Privacy Policy URL (e.g. `https://habitboost.app/privacy`)
- Account deletion URL (e.g. `https://habitboost.app/delete-account`) and/or in-app flow description
- Data Safety: declare data collected (e.g. email, habit/completion data); no selling/sharing if applicable
- Support contact (e.g. support@habitboost.app)
- Target audience / content rating (e.g. 13+)
- App signing: use Play App Signing (recommended)

### Assets for listing
- **Feature graphic:** 1024×500 PNG
- **Phone screenshots:** At least 2 (e.g. 1080×1920)
- **Short description:** ≤80 chars
- **Full description:** ≤4000 chars

### Internal testing
1. Upload first AAB to internal testing track.
2. Confirm install, open, auth, Create Habit, Start Challenge, Delete Account flow, and that legal links open correctly.
3. Test on a physical device (TWA / Chrome install).

---

## 6. Release-blocker report

### A. Confirmed safe
- All critical submit flows: loading state and modal/sheet close correctly; no stuck spinner when backend succeeds.
- Start Challenge: optimistic UI; modal closes and list updates immediately; background Firestore write; failure shows toast and removes optimistic card.
- Create/Edit Habit, Delete Habit, Abandon Challenge, Delete Account, Onboarding, Reflection: guards, try/finally, and success/error toasts in place.
- Error monitoring: logger, global handlers, route-level ErrorBoundary, optional Sentry with safe context and user id.
- Legal pages: Privacy, Terms, Account Deletion at `/privacy`, `/terms`, `/delete-account`; Settings links and Account deletion link in Settings.
- PWA: manifest, service worker, safe areas, theme/display; SVG app icon in place.

### B. Still fragile
- **Firestore offline:** No offline persistence; failed writes only show a toast. Acceptable for v1.
- **Very large accounts:** Account deletion batches all user docs; Firestore batch limit 500. Unlikely to hit for typical use; monitor if you add bulk export/delete.
- **Sentry:** Only active when `VITE_SENTRY_DSN` is set; ensure it’s set in production for visibility.

### C. Release blockers (must fix before internal testing / Play)
1. **PNG app icons** — Manifest and Play require real PNGs (e.g. 192, 512, maskable). Generate from `public/icons/icon.svg`.
2. **assetlinks.json** — Replace placeholder SHA256 with the fingerprint of the key used to sign the TWA.
3. **Production URLs** — Deploy to production and use final URLs for Privacy Policy and Account deletion in Play Console and in-app if you switch from relative paths to absolute.

### D. Nice-to-have (after first release)
- Skeleton loaders for more screens
- Pull-to-refresh
- Firestore offline persistence
- Sentry Replay (if you need session replay; consider privacy)
- App rating prompt
- Export data

---

## Quick reference

- **Sentry:** Set `VITE_SENTRY_DSN` in `.env` (see `.env.example`).
- **Legal URLs (production):** `https://<your-domain>/privacy`, `/terms`, `/delete-account`.
- **TWA:** Generate PNG icons → deploy PWA → set assetlinks.json → build TWA with targetSdkVersion 35 → upload AAB to internal testing.
