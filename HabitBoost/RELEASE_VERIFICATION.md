# Release verification checklists

Use these after implementing fixes or before a production release.

---

## Data durability verification

1. **Create habit** — See it on dashboard.
2. **Complete habit** (boolean and, if applicable, quantity/timer) — Progress and completion show.
3. **Refresh page** — Habits and completions still present; stats/achievements match.
4. **Close tab and reopen app** — Same as above.
5. **Sign out, then sign back in** — No other user's data; own habits, completions, and stats correct.
6. **Create challenge and complete a day** — Challenge progress persists; refresh and reopen show same.
7. **Earn achievement** (e.g. first completion, streak) — Achievements page and profile show it; refresh preserves it.
8. **Return next day** — Streak and "today" state correct; no spurious resets.
9. **Simulate slow network** (throttling) — No infinite loading; after load, data matches; any failed userStats write is at least logged.
10. **Multi-session** — Open app in another device/browser, sign in with same account; data consistent (Firestore is source of truth).

---

## Password reset verification

1. **Valid email (registered)** — Reset email received; link opens app (or Firebase default) and allows new password.
2. **Invalid email format** — Clear error message; no unnecessary Firebase call if client-side validation is in place.
3. **Unknown email** — Firebase returns error; show user-friendly "No account found for this email" (or similar); suggest signup.
4. **Success screen** — Includes "Check spam / other folders" (or similar).
5. **Production domain** — From production URL, trigger reset; domain is in Firebase Authorized domains; email arrives and link uses correct domain.
6. **Localhost** — If testing locally, add localhost to Authorized domains (and use actionCodeSettings with correct url).
7. **Firebase Console** — Email/Password provider enabled; Authorized domains include app URL; no sender/template issues if using custom SMTP later.

### Forgot Password and Authorized domains

Forgot Password requires the app's **production domain** (e.g. `habitboost-rho.vercel.app` or your custom domain) to be listed in **Firebase Console → Authentication → Authorized domains**. If the domain is missing, reset emails may not be sent or the link may not work. Add your deployment URL there before going live.

---

## Firestore composite index (reflections)

The reflections query uses `where('userId', '==', userId)` and `orderBy('createdAt', 'desc')`. Firestore requires a **composite index** on the `reflections` collection for `(userId, createdAt)`. If the index is missing, the subscription will fail and the error will be logged. Create the index in Firebase Console (link is usually provided in the error message or in the Firestore Indexes tab).
