import * as Sentry from '@sentry/react'

const dsn = import.meta.env.VITE_SENTRY_DSN as string | undefined

export function initSentry() {
  if (!dsn || typeof dsn !== 'string' || dsn.trim() === '') return

  Sentry.init({
    dsn,
    environment: import.meta.env.MODE,
    release: import.meta.env.VITE_SENTRY_RELEASE ?? undefined,
    integrations: [Sentry.browserTracingIntegration()],
    tracesSampleRate: 0.1,
    beforeSend(event, hint) {
      const error = hint.originalException
      if (error && typeof error === 'object' && 'message' in error) {
        const msg = String((error as Error).message)
        if (msg.includes('password') || msg.includes('token') || msg.includes('credential')) return null
      }
      return event
    },
    ignoreErrors: [
      'ResizeObserver loop',
      'Non-Error promise rejection',
      'Loading chunk',
      'ChunkLoadError',
    ],
  })
}

export function captureException(error: unknown, context?: Record<string, unknown>) {
  if (!dsn) return
  const safe = { ...context }
  delete safe.password
  delete safe.token
  delete safe.credential
  Sentry.captureException(error, { extra: safe })
}

export function setUser(id: string | null, email?: string | null) {
  if (!dsn) return
  if (id) Sentry.setUser({ id, email: email ?? undefined })
  else Sentry.setUser(null)
}
