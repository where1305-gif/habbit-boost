import { create } from 'zustand'
import type { Challenge, ChallengeDuration } from '../types'
import { createChallenge, subscribeToChallenges, updateChallenge } from '../services/challengeService'

interface ChallengeStore {
  challenges: Challenge[]
  isLoading: boolean

  subscribe: (userId: string) => () => void
  reset: () => void
  createChallenge: (userId: string, data: {
    title: string
    description: string
    habitIds: string[]
    duration: ChallengeDuration
  }) => Promise<void>
  completeChallenge: (challengeId: string) => Promise<void>
  abandonChallenge: (challengeId: string) => Promise<void>
  incrementDay: (challengeId: string) => Promise<void>

  getActiveChallenges: () => Challenge[]
  getCompletedChallenges: () => Challenge[]
}

export const useChallengeStore = create<ChallengeStore>((set, get) => ({
  challenges: [],
  isLoading: true,

  subscribe: (userId: string) => {
    return subscribeToChallenges(userId, (challenges) => {
      set({ challenges, isLoading: false })
    })
  },

  reset: () => set({ challenges: [], isLoading: true }),

  createChallenge: async (userId, data) => {
    await createChallenge({
      userId,
      title: data.title,
      description: data.description,
      habitIds: data.habitIds,
      duration: data.duration,
    })
  },

  completeChallenge: async (challengeId) => {
    await updateChallenge(challengeId, { status: 'completed' })
  },

  abandonChallenge: async (challengeId) => {
    await updateChallenge(challengeId, { status: 'abandoned' })
  },

  incrementDay: async (challengeId) => {
    const challenge = get().challenges.find((c) => c.id === challengeId)
    if (!challenge) return
    const newDays = challenge.completedDays + 1
    const updates: Record<string, unknown> = { completedDays: newDays }
    if (newDays >= challenge.duration) {
      updates.status = 'completed'
    }
    await updateChallenge(challengeId, updates)
  },

  getActiveChallenges: () => get().challenges.filter((c) => c.status === 'active'),
  getCompletedChallenges: () => get().challenges.filter((c) => c.status === 'completed'),
}))
