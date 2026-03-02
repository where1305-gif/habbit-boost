import { create } from 'zustand'
import type { Habit, HabitCompletion } from '../types'
import { todayStr, formatDate, subDays } from '../lib/dateUtils'
import { XP_PER_COMPLETION, getDifficultyXPMultiplier } from '../lib/constants'
import { archiveHabit, createHabit, deleteHabit, pauseHabit, resumeHabit, subscribeToActiveHabits, updateHabit } from '../services/habitService'
import { createCompletion, deleteCompletion, subscribeToCompletions, updateCompletion } from '../services/completionService'
import { applyCompletionReward } from '../services/statsService'

interface HabitStore {
  habits: Habit[]
  completions: HabitCompletion[]
  isLoading: boolean

  subscribeToHabits: (userId: string) => () => void
  subscribeToCompletions: (userId: string) => () => void

  addHabit: (userId: string, data: Partial<Habit>) => Promise<void>
  updateHabit: (habitId: string, data: Partial<Habit>) => Promise<void>
  pauseHabit: (habitId: string) => Promise<void>
  resumeHabit: (habitId: string) => Promise<void>
  archiveHabit: (habitId: string) => Promise<void>
  deleteHabit: (habitId: string) => Promise<void>

  toggleCompletion: (userId: string, habit: Habit) => Promise<void>
  incrementQuantity: (userId: string, habit: Habit, amount: number) => Promise<void>
  saveTimerCompletion: (userId: string, habit: Habit, duration: number) => Promise<void>

  getTodayHabits: () => Habit[]
  getHabitProgress: (habitId: string) => { isCompleted: boolean; amount: number; duration: number }

  reset: () => void
}

export const useHabitStore = create<HabitStore>((set, get) => ({
  habits: [],
  completions: [],
  isLoading: true,

  subscribeToHabits: (userId: string) => {
    return subscribeToActiveHabits(userId, (habits) => {
      set({ habits, isLoading: false })
    })
  },

  subscribeToCompletions: (userId: string) => {
    const cutoff = formatDate(subDays(new Date(), 90))
    return subscribeToCompletions(userId, cutoff, (completions) => {
      set({ completions })
    })
  },

  addHabit: async (userId, data) => {
    await createHabit(userId, data)
  },

  updateHabit: async (habitId, data) => {
    await updateHabit(habitId, data)
  },

  pauseHabit: async (habitId) => {
    await pauseHabit(habitId)
  },

  resumeHabit: async (habitId) => {
    await resumeHabit(habitId)
  },

  archiveHabit: async (habitId) => {
    await archiveHabit(habitId)
  },

  deleteHabit: async (habitId) => {
    await deleteHabit(habitId)
  },

  toggleCompletion: async (userId, habit) => {
    const today = todayStr()
    const { completions } = get()
    const existing = completions.find((c) => c.habitId === habit.id && c.date === today)

    if (existing?.completed) {
      await deleteCompletion(existing.id, userId)
      return
    }

    const xpMultiplier = getDifficultyXPMultiplier(habit.difficulty)
    const xpEarned = Math.round(XP_PER_COMPLETION * xpMultiplier)

    await createCompletion({
      userId,
      habitId: habit.id,
      date: today,
      completed: true,
      amount: habit.goal,
      notes: '',
      duration: 0,
    })
    await applyCompletionReward({ userId, xpEarned, date: today, habitId: habit.id })
  },

  incrementQuantity: async (userId, habit, amount) => {
    const today = todayStr()
    const { completions } = get()
    const existing = completions.find((c) => c.habitId === habit.id && c.date === today)
    const target = habit.targetQuantity || 1
    const newAmount = Math.max(0, Math.min((existing?.amount || 0) + amount, target))
    const isNowComplete = newAmount >= target

    if (existing) {
      await updateCompletion(existing.id, { amount: newAmount, completed: isNowComplete })
    } else {
      await createCompletion({
        userId,
        habitId: habit.id,
        date: today,
        completed: isNowComplete,
        amount: newAmount,
        notes: '',
        duration: 0,
      })
    }

    if (isNowComplete && !existing?.completed) {
      const xpMultiplier = getDifficultyXPMultiplier(habit.difficulty)
      const xpEarned = Math.round(XP_PER_COMPLETION * xpMultiplier)
      await applyCompletionReward({ userId, xpEarned, date: today, habitId: habit.id })
    }
  },

  saveTimerCompletion: async (userId, habit, duration) => {
    const today = todayStr()
    const { completions } = get()
    const existing = completions.find((c) => c.habitId === habit.id && c.date === today)
    const target = habit.targetDuration || 600
    const totalDuration = (existing?.duration || 0) + duration
    const isNowComplete = totalDuration >= target

    if (existing) {
      await updateCompletion(existing.id, { duration: totalDuration, amount: totalDuration, completed: isNowComplete })
    } else {
      await createCompletion({
        userId,
        habitId: habit.id,
        date: today,
        completed: isNowComplete,
        amount: totalDuration,
        duration: totalDuration,
        notes: '',
      })
    }

    if (isNowComplete && !existing?.completed) {
      const xpMultiplier = getDifficultyXPMultiplier(habit.difficulty)
      const xpEarned = Math.round(XP_PER_COMPLETION * xpMultiplier)
      await applyCompletionReward({ userId, xpEarned, date: today, habitId: habit.id })
    }
  },

  getTodayHabits: () => {
    const { habits } = get()
    const today = new Date().getDay()
    const todayDate = new Date().getDate()
    return habits.filter((h) => {
      if (h.frequencyType === 'daily') return true
      if (h.frequencyType === 'weekly') return h.daysOfWeek?.includes(today)
      if (h.frequencyType === 'monthly') return h.monthDays?.includes(todayDate)
      return h.daysOfWeek?.includes(today)
    })
  },

  getHabitProgress: (habitId: string) => {
    const { completions } = get()
    const today = todayStr()
    const comp = completions.find((c) => c.habitId === habitId && c.date === today)
    return {
      isCompleted: !!comp?.completed,
      amount: comp?.amount || 0,
      duration: comp?.duration || 0,
    }
  },

  reset: () => set({ habits: [], completions: [], isLoading: true }),
}))
