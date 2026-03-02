import { useMemo } from 'react'
import { useHabitStore } from '../stores/habitStore'
import { useGamificationStore } from '../stores/gamificationStore'
import { getLevelFromXP } from '../lib/constants'
import { computeStreak, computePerfectDays, computeMomentum } from '../lib/statsUtils'
import type { UserStats } from '../types'

export { computeStreak, computePerfectDays, computeMomentum }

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
