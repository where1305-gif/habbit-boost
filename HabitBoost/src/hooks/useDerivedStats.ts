import { useMemo } from 'react'
import { useHabitStore } from '../stores/habitStore'
import { useGamificationStore } from '../stores/gamificationStore'
import { getLevelFromXP } from '../lib/constants'
import { formatDate, subDays, getLast7Days } from '../lib/dateUtils'
import type { Habit, HabitCompletion, UserStats } from '../types'

// ── Pure computation helpers (no React, no Firestore) ────────────────

function getScheduledHabitsForDate(habits: Habit[], dateStr: string): Habit[] {
  const d = new Date(dateStr + 'T00:00:00')
  const dow = d.getDay()
  const dom = d.getDate()
  return habits.filter((h) => {
    if (h.frequencyType === 'daily') return true
    if (h.frequencyType === 'weekly') return h.daysOfWeek?.includes(dow)
    if (h.frequencyType === 'monthly') return h.monthDays?.includes(dom)
    return h.daysOfWeek?.includes(dow)
  })
}

export function computeStreak(
  habits: Habit[],
  completions: HabitCompletion[],
): { current: number; longest: number } {
  if (habits.length === 0) return { current: 0, longest: 0 }

  const completedByDate: Record<string, Set<string>> = {}
  for (const c of completions) {
    if (!c.completed) continue
    if (!completedByDate[c.date]) completedByDate[c.date] = new Set()
    completedByDate[c.date].add(c.habitId)
  }

  let current = 0
  let longest = 0
  let streak = 0

  for (let i = 0; i < 90; i++) {
    const date = formatDate(subDays(new Date(), i))
    const scheduled = getScheduledHabitsForDate(habits, date)

    if (scheduled.length === 0) continue

    const completed = completedByDate[date]
    const allDone = completed && scheduled.every((h) => completed.has(h.id))

    if (allDone) {
      streak++
      longest = Math.max(longest, streak)
    } else {
      if (i === 0) continue // today isn't over yet
      if (current === 0) current = streak
      streak = 0
    }
  }

  if (current === 0) current = streak

  return { current, longest }
}

export function computePerfectDays(
  habits: Habit[],
  completions: HabitCompletion[],
): number {
  if (habits.length === 0) return 0

  const completedByDate: Record<string, Set<string>> = {}
  for (const c of completions) {
    if (!c.completed) continue
    if (!completedByDate[c.date]) completedByDate[c.date] = new Set()
    completedByDate[c.date].add(c.habitId)
  }

  let count = 0
  for (const [date, set] of Object.entries(completedByDate)) {
    const scheduled = getScheduledHabitsForDate(habits, date)
    if (scheduled.length > 0 && scheduled.every((h) => set.has(h.id))) {
      count++
    }
  }
  return count
}

export function computeMomentum(
  habits: Habit[],
  completions: HabitCompletion[],
): number {
  const last7 = getLast7Days()
  let totalPossible = 0
  let totalCompleted = 0

  for (const day of last7) {
    const scheduled = getScheduledHabitsForDate(habits, day)
    totalPossible += scheduled.length
    totalCompleted += completions.filter(
      (c) => c.date === day && c.completed,
    ).length
  }

  return totalPossible > 0
    ? Math.round((totalCompleted / totalPossible) * 100)
    : 0
}

// ── Derived stats type ───────────────────────────────────────────────

export interface DerivedStats extends UserStats {
  level: number
}

// ── React hook — the SINGLE source of truth for every stat display ───

export function useDerivedStats(): DerivedStats {
  const habits = useHabitStore((s) => s.habits)
  const completions = useHabitStore((s) => s.completions)
  const stored = useGamificationStore((s) => s.stats)

  return useMemo(() => {
    const liveTotal = completions.filter((c) => c.completed).length
    const { current, longest } = computeStreak(habits, completions)
    const livePerfect = computePerfectDays(habits, completions)
    const momentum = computeMomentum(habits, completions)
    const level = getLevelFromXP(stored.xp)

    return {
      // Canonical values from Firestore
      xp: stored.xp,
      badges: stored.badges ?? [],
      freezesAvailable: stored.freezesAvailable,
      freezesUsed: stored.freezesUsed,
      lastActiveDate: stored.lastActiveDate,

      // Derived — live-computed, with max() guard against 90-day window
      level,
      totalCompletions: Math.max(liveTotal, stored.totalCompletions),
      currentStreak: current,
      longestStreak: Math.max(longest, stored.longestStreak),
      perfectDays: Math.max(livePerfect, stored.perfectDays),
      momentumScore: momentum,
      weeklyConsistency: momentum,
    }
  }, [habits, completions, stored])
}
