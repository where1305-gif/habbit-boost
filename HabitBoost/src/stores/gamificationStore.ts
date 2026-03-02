import { create } from 'zustand'
import type { UserStats } from '../types'
import { ensureUserStatsExists, subscribeToUserStats } from '../services/statsService'

export const DEFAULT_STATS: UserStats = {
  level: 1,
  xp: 0,
  totalCompletions: 0,
  currentStreak: 0,
  longestStreak: 0,
  badges: [],
  freezesAvailable: 1,
  freezesUsed: 0,
  perfectDays: 0,
  weeklyConsistency: 0,
  momentumScore: 0,
}

interface GamificationStore {
  stats: UserStats
  isLoading: boolean
  subscribe: (userId: string) => () => void
  ensureStatsExist: (userId: string) => Promise<void>
  reset: () => void
}

export const useGamificationStore = create<GamificationStore>((set) => ({
  stats: DEFAULT_STATS,
  isLoading: true,

  subscribe: (userId: string) => {
    return subscribeToUserStats(userId, (stats) => {
      if (stats) {
        set({
          stats: {
            ...DEFAULT_STATS,
            ...stats,
          } as UserStats,
          isLoading: false,
        })
      } else {
        set({ stats: DEFAULT_STATS, isLoading: false })
      }
    })
  },

  ensureStatsExist: async (userId: string) => {
    await ensureUserStatsExists(userId, DEFAULT_STATS)
  },

  reset: () => set({ stats: DEFAULT_STATS, isLoading: true }),
}))
