import { create } from 'zustand'
import type { DailyReflection, MoodScore } from '../types'
import { todayStr } from '../lib/dateUtils'
import { subscribeToReflections, upsertTodayReflection } from '../services/reflectionService'

interface ReflectionStore {
  reflections: DailyReflection[]
  isLoading: boolean

  subscribe: (userId: string) => () => void
  reset: () => void
  getTodayReflection: () => DailyReflection | undefined
  saveReflection: (userId: string, data: {
    mood: MoodScore
    note: string
    wins: string[]
    gratitude?: string
  }) => Promise<void>
}

export const useReflectionStore = create<ReflectionStore>((set, get) => ({
  reflections: [],
  isLoading: true,

  subscribe: (userId: string) => {
    return subscribeToReflections(userId, (reflections) => {
      set({ reflections, isLoading: false })
    })
  },

  reset: () => set({ reflections: [], isLoading: true }),

  getTodayReflection: () => {
    const today = todayStr()
    return get().reflections.find((r) => r.date === today)
  },

  saveReflection: async (userId, data) => {
    const today = todayStr()
    const existing = get().reflections.find((r) => r.date === today)
    await upsertTodayReflection({ userId, existingId: existing?.id, data })
  },
}))
