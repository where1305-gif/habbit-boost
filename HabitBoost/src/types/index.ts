import type { Timestamp } from 'firebase/firestore'

// --- Enums / Union Types ---

export type HabitType = 'boolean' | 'quantity' | 'timer' | 'negative'
export type FrequencyType = 'daily' | 'weekly' | 'monthly' | 'custom'
export type GoalUnit = 'times' | 'minutes'
export type HabitStatus = 'active' | 'paused' | 'archived'
export type DifficultyLevel = 'easy' | 'medium' | 'hard'
export type TimeOfDay = 'morning' | 'afternoon' | 'evening' | 'anytime'
export type ThemeMode = 'light' | 'dark'
export type AuthMode = 'login' | 'signup'
export type MoodScore = 1 | 2 | 3 | 4 | 5
export type ChallengeStatus = 'active' | 'completed' | 'abandoned'
export type ChallengeDuration = 7 | 14 | 21 | 30

// --- Habit ---

export interface HabitReminder {
  id: string
  time: string          // "HH:mm"
  days: number[]        // which days (0-6), empty = all scheduled days
  enabled: boolean
  persistent: boolean   // keep reminding until completed
}

export interface Habit {
  id: string
  userId: string
  title: string
  description: string
  icon: string
  color: string

  habitType: HabitType

  frequencyType: FrequencyType
  daysOfWeek: number[]
  monthDays?: number[]
  customIntervalDays?: number

  goal: number
  goalUnit: GoalUnit
  targetQuantity?: number
  targetUnit?: string
  targetDuration?: number

  category: string
  tags: string[]
  priority: 'must-do' | 'should-do' | 'bonus'
  difficulty?: DifficultyLevel
  timeOfDay?: TimeOfDay

  status: HabitStatus
  isActive: boolean
  startDate?: string
  endDate?: string
  pausedAt?: Timestamp

  reminders?: HabitReminder[]

  createdAt: Timestamp | Date
  updatedAt?: Timestamp | Date
}

// --- Completions ---

export interface HabitCompletion {
  id: string
  userId: string
  habitId: string
  date: string
  completed: boolean
  amount: number
  duration?: number     // seconds elapsed for timer habits
  notes: string
  createdAt: Timestamp | Date
}

// --- User ---

export interface UserStats {
  level: number
  xp: number
  totalCompletions: number
  currentStreak: number
  longestStreak: number
  badges: string[]
  freezesAvailable: number
  freezesUsed: number
  perfectDays: number
  weeklyConsistency: number
  momentumScore: number
  lastActiveDate?: string
}

export interface UserProfile {
  uid: string
  email: string
  displayName: string
  photoURL: string
  focusAreas: string[]
  dailyTarget: number
  onboardingComplete: boolean
  createdAt: Timestamp | Date
}

export interface OnboardingData {
  focusAreas: string[]
  selectedHabits: { title: string; category: string }[]
  dailyTarget: number
}

// --- Reflection ---

export interface DailyReflection {
  id: string
  userId: string
  date: string
  mood: MoodScore
  note: string
  wins: string[]
  gratitude?: string
  createdAt: Timestamp | Date
}

// --- Challenges ---

export interface Challenge {
  id: string
  userId: string
  title: string
  description: string
  habitIds: string[]
  duration: ChallengeDuration
  startDate: string
  endDate: string
  status: ChallengeStatus
  completedDays: number
  createdAt: Timestamp | Date
}

export interface ChallengeTemplate {
  id: string
  title: string
  description: string
  duration: ChallengeDuration
  suggestedHabits: { title: string; category: string; habitType: HabitType }[]
  icon: string
  color: string
}

// --- Weekly Review ---

export interface WeeklyReview {
  id: string
  userId: string
  weekStart: string
  completionRate: number
  totalCompleted: number
  perfectDays: number
  topHabitId: string
  insights: string[]
  createdAt: Timestamp | Date
}
