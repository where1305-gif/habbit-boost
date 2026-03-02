import { useEffect, useRef } from 'react'
import { Toaster } from 'sonner'
import { useAuthStore } from '../stores/authStore'
import { useHabitStore } from '../stores/habitStore'
import { useGamificationStore } from '../stores/gamificationStore'
import { useReflectionStore } from '../stores/reflectionStore'
import { useChallengeStore } from '../stores/challengeStore'
import { useUIStore } from '../stores/uiStore'
import { ErrorBoundary } from '../components/feedback/ErrorBoundary'
import { OfflineBanner } from '../components/feedback/OfflineBanner'
import { setUser as setSentryUser } from '../lib/sentry'
import { scheduleReminders, clearScheduledReminders, requestNotificationPermission } from '../lib/reminderService'
import { runGamificationUpdate } from '../lib/gamificationEngine'

function SentryUserSync() {
  const user = useAuthStore((s) => s.user)
  useEffect(() => {
    setSentryUser(user?.uid ?? null, user?.email ?? null)
  }, [user])
  return null
}

function DataSubscriber() {
  const user = useAuthStore((s) => s.user)
  const subscribeToHabits = useHabitStore((s) => s.subscribeToHabits)
  const subscribeToCompletions = useHabitStore((s) => s.subscribeToCompletions)
  const habitReset = useHabitStore((s) => s.reset)
  const subscribeStats = useGamificationStore((s) => s.subscribe)
  const ensureStatsExist = useGamificationStore((s) => s.ensureStatsExist)
  const gamificationReset = useGamificationStore((s) => s.reset)
  const subscribeReflections = useReflectionStore((s) => s.subscribe)
  const reflectionReset = useReflectionStore((s) => s.reset)
  const subscribeChallenges = useChallengeStore((s) => s.subscribe)
  const challengeReset = useChallengeStore((s) => s.reset)

  // Reset stores only when user becomes null (logout). Do NOT reset in effect cleanup,
  // as cleanup also runs on Strict Mode remount / dependency change, which would clear
  // data before re-subscribe completes and cause a race.
  useEffect(() => {
    if (!user) {
      habitReset()
      gamificationReset()
      reflectionReset()
      challengeReset()
    }
  }, [user, habitReset, gamificationReset, reflectionReset, challengeReset])

  useEffect(() => {
    if (!user) return

    ensureStatsExist(user.uid)
    const unsub1 = subscribeToHabits(user.uid)
    const unsub2 = subscribeToCompletions(user.uid)
    const unsub3 = subscribeStats(user.uid)
    const unsub4 = subscribeReflections(user.uid)
    const unsub5 = subscribeChallenges(user.uid)

    return () => {
      unsub1()
      unsub2()
      unsub3()
      unsub4()
      unsub5()
    }
  }, [user, subscribeToHabits, subscribeToCompletions, subscribeStats, ensureStatsExist, subscribeReflections, subscribeChallenges])

  return null
}

function ReminderScheduler() {
  const habits = useHabitStore((s) => s.habits)
  const completions = useHabitStore((s) => s.completions)
  const user = useAuthStore((s) => s.user)

  useEffect(() => {
    if (!user || habits.length === 0) return

    const hasReminders = habits.some((h) => h.reminders && h.reminders.length > 0)
    if (!hasReminders) return

    requestNotificationPermission()
    scheduleReminders(habits, completions)

    return () => clearScheduledReminders()
  }, [user, habits, completions])

  return null
}

function GamificationEngine() {
  const user = useAuthStore((s) => s.user)
  const habits = useHabitStore((s) => s.habits)
  const completions = useHabitStore((s) => s.completions)
  const habitsLoading = useHabitStore((s) => s.isLoading)
  const stats = useGamificationStore((s) => s.stats)
  const statsLoading = useGamificationStore((s) => s.isLoading)
  const challenges = useChallengeStore((s) => s.challenges)
  const reflections = useReflectionStore((s) => s.reflections)
  const lastRunRef = useRef('')

  useEffect(() => {
    if (!user || habitsLoading || statsLoading || habits.length === 0) return

    const key = `${completions.length}-${habits.length}-${challenges.length}-${reflections.length}`
    if (key === lastRunRef.current) return
    lastRunRef.current = key

    const timer = setTimeout(() => {
      runGamificationUpdate(user.uid, habits, completions, stats, challenges, reflections.length)
    }, 500)

    return () => clearTimeout(timer)
  }, [user, habits, completions, stats, challenges, reflections, habitsLoading, statsLoading])

  return null
}

function AuthInitializer() {
  const initialize = useAuthStore((s) => s.initialize)

  useEffect(() => {
    const unsubscribe = initialize()
    return unsubscribe
  }, [initialize])

  return null
}

function Providers({ children }: { children: React.ReactNode }) {
  const theme = useUIStore((s) => s.theme)

  return (
    <ErrorBoundary>
      <AuthInitializer />
      <SentryUserSync />
      <DataSubscriber />
      <ReminderScheduler />
      <GamificationEngine />
      <OfflineBanner />
      <Toaster
        position="top-center"
        toastOptions={{
          className: 'font-sans',
          style: {
            borderRadius: '16px',
            padding: '12px 16px',
          },
        }}
        theme={theme}
        richColors
      />
      {children}
    </ErrorBoundary>
  )
}

export { Providers }
