# Error monitoring verification

Use these steps to confirm production-grade error monitoring works after deployment or before release.

## 1. Forced render crash

- **Steps:** Temporarily throw an error in a route component (e.g. add `throw new Error('test crash')` in `DashboardPage`).
- **Expect:** Route-level error boundary shows fallback ("This page ran into a problem"), not a white screen. "Try Again" and "Reload" work. With `VITE_SENTRY_DSN` set, one Sentry event with boundary/route context.

## 2. Failed Firebase write

- **Steps:** Disable network (DevTools → Network → Offline) or use invalid Firestore rules, then trigger Create Habit or Start Challenge.
- **Expect:** Toast with connection/permission message, loading stops, modal/sheet closes or stays open with error. Sentry event with `action` / `feature` (and optional `userId`).

## 3. Offline submit

- **Steps:** Go offline, submit any form (e.g. Create Habit, Save Reflection).
- **Expect:** Connection-style toast and Sentry event for the failed request.

## 4. Unhandled promise rejection

- **Steps:** In dev, add `useEffect(() => { Promise.reject(new Error('test')) }, [])` in any component.
- **Expect:** Global handler runs; Sentry receives an unhandled rejection event (if DSN set).

## 5. Source maps (if upload enabled)

- **Steps:** Set `SENTRY_AUTH_TOKEN`, `SENTRY_ORG`, `SENTRY_PROJECT`, run production build, deploy. Trigger an error in production, open event in Sentry.
- **Expect:** Stack trace shows original source file and line numbers.
