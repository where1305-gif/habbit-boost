import { doc, updateDoc, increment as fbIncrement } from 'firebase/firestore'
import { db } from './firebase'
import { logError } from './logger'
import { todayStr } from './dateUtils'
import { XP_PERFECT_DAY_BONUS, BADGES, getLevelFromXP } from './constants'
import { computeStreak, computePerfectDays, computeMomentum } from './statsUtils'
import type { Habit, HabitCompletion, UserStats, Challenge } from '../types'

let challengeIncrementedDate = ''
const challengeIncrementedToday = new Set<string>()

function ensureChallengeSetFresh(today: string) {
  if (challengeIncrementedDate !== today) {
    challengeIncrementedToday.clear()
    challengeIncrementedDate = today
  }
}

export function runGamificationUpdate(
  userId: string,
  habits: Habit[],
  completions: HabitCompletion[],
  stats: UserStats,
  challenges: Challenge[],
  reflectionCount = 0,
) {
  const today = todayStr()
  ensureChallengeSetFresh(today)
  const todayCompletions = completions.filter((c) => c.date === today && c.completed)

  const updates: Record<string, unknown> = {}
  let hasUpdates = false

  // --- Streak (uses shared computeStreak) ---
  const { current, longest } = computeStreak(habits, completions)
  if (current !== stats.currentStreak) {
    updates.currentStreak = current
    hasUpdates = true
  }
  if (longest > stats.longestStreak) {
    updates.longestStreak = longest
    hasUpdates = true
  }

  // --- Level (derive from XP and persist) ---
  const level = getLevelFromXP(stats.xp)
  if (level !== stats.level) {
    updates.level = level
    hasUpdates = true
  }

  // --- Perfect day ---
  const todayHabits = habits.filter((h) => {
    const dow = new Date().getDay()
    const dom = new Date().getDate()
    if (h.frequencyType === 'daily') return true
    if (h.frequencyType === 'weekly') return h.daysOfWeek?.includes(dow)
    if (h.frequencyType === 'monthly') return h.monthDays?.includes(dom)
    return h.daysOfWeek?.includes(dow)
  })
  const allDoneToday = todayHabits.length > 0 && todayCompletions.length >= todayHabits.length
  if (allDoneToday && stats.lastActiveDate !== today) {
    updates.perfectDays = fbIncrement(1)
    updates.xp = fbIncrement(XP_PERFECT_DAY_BONUS)
    updates.lastActiveDate = today
    hasUpdates = true
  }

  // --- Momentum (uses shared computeMomentum) ---
  const momentum = computeMomentum(habits, completions)
  if (Math.abs(momentum - (stats.momentumScore || 0)) > 2) {
    updates.momentumScore = momentum
    updates.weeklyConsistency = momentum
    hasUpdates = true
  }

  // --- Sync totalCompletions counter ---
  const liveTotal = completions.filter((c) => c.completed).length
  if (liveTotal > stats.totalCompletions) {
    updates.totalCompletions = liveTotal
    hasUpdates = true
  }

  // --- Sync perfectDays from live computation ---
  const livePerfect = computePerfectDays(habits, completions)
  if (livePerfect > stats.perfectDays && !updates.perfectDays) {
    updates.perfectDays = livePerfect
    hasUpdates = true
  }

  // --- Badge evaluation ---
  const categories = new Set(habits.map((h) => h.category || h.tags?.[0]).filter(Boolean))
  const reflectionDays = reflectionCount
  const challengesCompleted = challenges.filter((c) => c.status === 'completed').length

  const earnedBadgeIds = BADGES
    .filter((b) => b.requirement({
      totalCompletions: Math.max(liveTotal, stats.totalCompletions),
      currentStreak: current,
      longestStreak: Math.max(longest, stats.longestStreak),
      level,
      perfectDays: Math.max(livePerfect, stats.perfectDays),
      challengesCompleted,
      reflectionDays,
      categoryCount: categories.size,
    }))
    .map((b) => b.id)

  const currentBadges = stats.badges || []
  const newBadges = earnedBadgeIds.filter((id) => !currentBadges.includes(id))
  if (newBadges.length > 0) {
    updates.badges = [...currentBadges, ...newBadges]
    hasUpdates = true
  }

  // --- Challenge progress (once per challenge per day) ---
  const activeChallenges = challenges.filter((c) => c.status === 'active')
  for (const challenge of activeChallenges) {
    if (challenge.habitIds.length === 0) continue
    const dayKey = `${challenge.id}:${today}`
    if (challengeIncrementedToday.has(dayKey)) continue

    const challengeHabitsDone = challenge.habitIds.every((hid) =>
      todayCompletions.some((c) => c.habitId === hid),
    )
    if (challengeHabitsDone) {
      challengeIncrementedToday.add(dayKey)
      const challengeUpdates: Record<string, unknown> = {
        completedDays: challenge.completedDays + 1,
      }
      if (challenge.completedDays + 1 >= challenge.duration) {
        challengeUpdates.status = 'completed'
      }
      updateDoc(doc(db, 'challenges', challenge.id), challengeUpdates).catch((err) =>
        logError(err, { feature: 'gamification', action: 'update_challenge', challengeId: challenge.id, userId }),
      )
    }
  }

  // --- Write stats ---
  if (hasUpdates) {
    updateDoc(doc(db, 'userStats', userId), updates).catch((err) =>
      logError(err, { feature: 'gamification', action: 'update_userStats', userId }),
    )
  }
}
