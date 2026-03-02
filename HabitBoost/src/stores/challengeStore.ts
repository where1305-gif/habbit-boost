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

  getActiveChallenges: () => get().challenges.filter((c) => c.status === 'active'),
  getCompletedChallenges: () => get().challenges.filter((c) => c.status === 'completed'),
}))
