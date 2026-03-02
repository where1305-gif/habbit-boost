import { captureException as sentryCapture } from './sentry'

const IS_DEV = import.meta.env.DEV

/**
 * Context for error reporting. Use captureAppError(error, { action, feature, route, userId?, extra? })
 * for form/Firebase/auth failures so events are queryable in Sentry. Never pass password or raw form payloads.
 */
export interface ErrorContext {
  component?: string
  action?: string
  feature?: string
  route?: string
  userId?: string
  habitId?: string
  challengeId?: string
  extra?: Record<string, unknown>
}

function sanitize(ctx: ErrorContext): Record<string, unknown> {
  const safe: Record<string, unknown> = {}
  if (ctx.component) safe.component = ctx.component
  if (ctx.action) safe.action = ctx.action
  if (ctx.feature) safe.feature = ctx.feature
  if (ctx.route) safe.route = ctx.route
  if (ctx.userId) safe.userId = ctx.userId
  if (ctx.habitId) safe.habitId = ctx.habitId
  if (ctx.challengeId) safe.challengeId = ctx.challengeId
  if (ctx.extra) {
    const cleaned = { ...ctx.extra }
    delete cleaned.password
    delete cleaned.token
    delete cleaned.credential
    safe.extra = cleaned
  }
  return safe
}

/** Extract Firebase/Firestore error code and message for debugging. */
export function getFirebaseErrorInfo(err: unknown): { code?: string; message: string } {
  if (!err || typeof err !== 'object') return { message: String(err) }
  const obj = err as { code?: string; message?: string }
  return {
    code: typeof obj.code === 'string' ? obj.code : undefined,
    message: typeof obj.message === 'string' ? obj.message : String(err),
  }
}

/** Call in Firestore catch blocks to surface path, code, and message. Never swallows. */
export function logFirestoreError(
  err: unknown,
  ctx: { path: string; action: string; userId?: string; extra?: Record<string, unknown> },
) {
  const { code, message } = getFirebaseErrorInfo(err)
  const payload = {
    path: ctx.path,
    action: ctx.action,
    userId: ctx.userId,
    code,
    message,
    ...ctx.extra,
  }
  console.error('[HabitBoost] Firestore write failed:', payload)
  logError(err, {
    feature: ctx.action.split('_')[0] ?? 'firestore',
    action: ctx.action,
    userId: ctx.userId,
    extra: { path: ctx.path, code, ...ctx.extra },
  })
}

export function logError(error: unknown, ctx: ErrorContext = {}) {
  const safe = sanitize(ctx)
  const message = error instanceof Error ? error.message : String(error)
  const stack = error instanceof Error ? error.stack : undefined

  if (IS_DEV) {
    console.error(`[HabitBoost] ${ctx.action || 'Error'}:`, error, safe)
    return
  }

  const payload = {
    message,
    stack,
    ...safe,
    url: window.location.href,
    timestamp: new Date().toISOString(),
    userAgent: navigator.userAgent,
  }

  console.error('[HabitBoost]', payload)
  try {
    sentryCapture(error instanceof Error ? error : new Error(String(error)), payload as Record<string, unknown>)
  } catch {
    // Sentry not configured
  }
}

/** Alias for logError; use for manual reporting from catch blocks (form/Firebase/auth failures). */
export function captureAppError(error: unknown, ctx: ErrorContext = {}) {
  logError(error, ctx)
}

export function logWarn(message: string, ctx: ErrorContext = {}) {
  if (IS_DEV) {
    console.warn(`[HabitBoost] ${message}`, sanitize(ctx))
  }
}

const SUBMIT_TIMEOUT_MS = 12000

/**
 * Call when starting an async submit; clears the timer on resolve/reject.
 * If the promise is still pending after SUBMIT_TIMEOUT_MS, logs a warning (dev only) for debugging stuck loaders.
 */
export function withSubmitTimeoutLog<T>(
  promise: Promise<T>,
  action: string,
  feature: string,
): Promise<T> {
  const timer = setTimeout(() => {
    logWarn('submit_still_pending', { action, feature, extra: { durationMs: SUBMIT_TIMEOUT_MS } })
  }, SUBMIT_TIMEOUT_MS)
  promise.finally(() => clearTimeout(timer))
  return promise
}

export function logInfo(message: string, ctx: ErrorContext = {}) {
  if (IS_DEV) {
    console.info(`[HabitBoost] ${message}`, sanitize(ctx))
  }
}

export function installGlobalErrorHandlers() {
  window.addEventListener('error', (event) => {
    logError(event.error ?? event.message, {
      action: 'unhandled_error',
      extra: { filename: event.filename, lineno: event.lineno, colno: event.colno },
    })
  })

  window.addEventListener('unhandledrejection', (event) => {
    logError(event.reason, { action: 'unhandled_promise_rejection' })
  })
}
