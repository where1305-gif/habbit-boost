import {
  Dumbbell, Droplets, BookOpen, Moon, Coffee,
  Music, Code, DollarSign, Target, Heart, Brain,
  Salad, Bike, Pen, Camera, Palette,
  type LucideIcon,
} from 'lucide-react'
import type { HabitType, DifficultyLevel, TimeOfDay, ChallengeTemplate } from '../types'

// ---- XP & Levels ----

export const XP_PER_COMPLETION = 10
export const XP_PERFECT_DAY_BONUS = 25
export const XP_PER_LEVEL = 100
export const MAX_FREEZES = 3

export const LEVEL_THRESHOLDS = [
  0, 100, 250, 500, 800, 1200, 1700, 2300, 3000, 4000,
  5000, 6500, 8000, 10000, 13000, 16000, 20000, 25000, 30000, 40000,
] as const

export function getLevelFromXP(xp: number): number {
  for (let i = LEVEL_THRESHOLDS.length - 1; i >= 0; i--) {
    if (xp >= LEVEL_THRESHOLDS[i]) return i + 1
  }
  return 1
}

export function getXPProgressInLevel(xp: number): { current: number; needed: number; percent: number } {
  const level = getLevelFromXP(xp)
  const currentThreshold = LEVEL_THRESHOLDS[level - 1] ?? 0
  const nextThreshold = LEVEL_THRESHOLDS[level] ?? currentThreshold + XP_PER_LEVEL
  const current = xp - currentThreshold
  const needed = nextThreshold - currentThreshold
  return { current, needed, percent: Math.min((current / needed) * 100, 100) }
}

// ---- Habit Type Config ----

export const HABIT_TYPES: { value: HabitType; label: string; description: string; icon: string }[] = [
  { value: 'boolean', label: 'Yes / No', description: 'Did you do it?', icon: '✅' },
  { value: 'quantity', label: 'Quantity', description: 'Track a measurable goal', icon: '🔢' },
  { value: 'timer', label: 'Timer', description: 'Time yourself', icon: '⏱️' },
  { value: 'negative', label: 'Quit / Avoid', description: 'Track days without', icon: '🚫' },
]

export const DIFFICULTY_OPTIONS: { value: DifficultyLevel; label: string; icon: string; xpMultiplier: number }[] = [
  { value: 'easy', label: 'Easy', icon: '🟢', xpMultiplier: 1 },
  { value: 'medium', label: 'Medium', icon: '🟡', xpMultiplier: 1.5 },
  { value: 'hard', label: 'Hard', icon: '🔴', xpMultiplier: 2 },
]

export const TIME_OF_DAY_OPTIONS: { value: TimeOfDay; label: string; icon: string }[] = [
  { value: 'anytime', label: 'Anytime', icon: '🕐' },
  { value: 'morning', label: 'Morning', icon: '🌅' },
  { value: 'afternoon', label: 'Afternoon', icon: '☀️' },
  { value: 'evening', label: 'Evening', icon: '🌙' },
]

// ---- Mood / Reflection ----

export const MOOD_OPTIONS: { value: number; label: string; emoji: string; color: string }[] = [
  { value: 1, label: 'Awful', emoji: '😞', color: 'text-red-500' },
  { value: 2, label: 'Bad', emoji: '😔', color: 'text-orange-500' },
  { value: 3, label: 'Okay', emoji: '😐', color: 'text-yellow-500' },
  { value: 4, label: 'Good', emoji: '😊', color: 'text-emerald-500' },
  { value: 5, label: 'Great', emoji: '😄', color: 'text-brand-500' },
]

// ---- Icon & Color Pickers ----

export const HABIT_ICONS = [
  '💪', '🏃', '📚', '🧘', '💧', '🥗', '😴', '✍️', '🎵', '💻',
  '🎯', '💊', '🚴', '📷', '🎨', '💰', '📧', '🌱', '⏰',
  '🏋️', '🚫', '🙏', '📖', '☕', '🎸', '🏊', '🧹', '💡',
  '🤸', '📝', '🎮', '🍎',
] as const

export const HABIT_COLORS = [
  '#0D9488', '#10B981', '#3B82F6', '#6366F1', '#8B5CF6', '#A855F7',
  '#EC4899', '#EF4444', '#F97316', '#F59E0B', '#84CC16', '#06B6D4',
] as const

// ---- Badges ----

export interface BadgeDefinition {
  id: string
  name: string
  description: string
  icon: string
  requirement: (stats: {
    totalCompletions: number
    currentStreak: number
    longestStreak: number
    level: number
    perfectDays?: number
    challengesCompleted?: number
    reflectionDays?: number
    categoryCount?: number
  }) => boolean
}

export const BADGES: BadgeDefinition[] = [
  { id: 'first-step', name: 'First Step', description: 'Complete your first habit', icon: '🌱', requirement: (s) => s.totalCompletions >= 1 },
  { id: 'week-warrior', name: 'Week Warrior', description: '7-day streak', icon: '🔥', requirement: (s) => s.longestStreak >= 7 },
  { id: 'fortnight-focus', name: 'Fortnight Focus', description: '14-day streak', icon: '⚡', requirement: (s) => s.longestStreak >= 14 },
  { id: 'monthly-master', name: 'Monthly Master', description: '30-day streak', icon: '👑', requirement: (s) => s.longestStreak >= 30 },
  { id: 'century', name: 'Century Club', description: '100 total completions', icon: '💯', requirement: (s) => s.totalCompletions >= 100 },
  { id: 'five-hundred', name: 'High Performer', description: '500 total completions', icon: '🏆', requirement: (s) => s.totalCompletions >= 500 },
  { id: 'thousand', name: 'Legend', description: '1,000 total completions', icon: '🌟', requirement: (s) => s.totalCompletions >= 1000 },
  { id: 'level-5', name: 'Rising Star', description: 'Reach level 5', icon: '⭐', requirement: (s) => s.level >= 5 },
  { id: 'level-10', name: 'Dedicated', description: 'Reach level 10', icon: '💎', requirement: (s) => s.level >= 10 },
  { id: 'level-20', name: 'Unstoppable', description: 'Reach level 20', icon: '🚀', requirement: (s) => s.level >= 20 },
  { id: 'perfect-day', name: 'Perfect Day', description: 'Complete all habits in a day', icon: '🌟', requirement: (s) => (s.perfectDays ?? 0) >= 1 },
  { id: 'perfect-week', name: 'Perfect Week', description: '7 consecutive perfect days', icon: '💫', requirement: (s) => (s.perfectDays ?? 0) >= 7 },
  { id: 'comeback-kid', name: 'Comeback Kid', description: 'Return after 3+ day gap', icon: '🔄', requirement: (s) => s.totalCompletions >= 5 && s.currentStreak >= 1 && s.currentStreak < s.longestStreak },
  { id: 'challenge-champion', name: 'Challenge Champion', description: 'Complete a challenge', icon: '🏅', requirement: (s) => (s.challengesCompleted ?? 0) >= 1 },
  { id: 'reflective', name: 'Reflective', description: 'Log reflections for 7 days', icon: '📓', requirement: (s) => (s.reflectionDays ?? 0) >= 7 },
  { id: 'variety', name: 'Variety', description: '5+ active habit categories', icon: '🎨', requirement: (s) => (s.categoryCount ?? 0) >= 5 },
]

// ---- Challenge Templates ----

export const CHALLENGE_TEMPLATES: ChallengeTemplate[] = [
  {
    id: 'morning-reset',
    title: 'Morning Reset',
    description: 'Build a powerful morning routine in 7 days',
    duration: 7,
    suggestedHabits: [
      { title: 'Wake up early', category: 'Productivity', habitType: 'boolean' },
      { title: 'Morning meditation', category: 'Mindfulness', habitType: 'timer' },
      { title: 'Drink water', category: 'Health', habitType: 'quantity' },
      { title: 'Stretch for 10 min', category: 'Fitness', habitType: 'timer' },
    ],
    icon: '🌅',
    color: '#F59E0B',
  },
  {
    id: 'study-sprint',
    title: 'Study Sprint',
    description: 'Accelerate your learning for 14 days',
    duration: 14,
    suggestedHabits: [
      { title: 'Read 30 minutes', category: 'Learning', habitType: 'timer' },
      { title: 'Take notes', category: 'Learning', habitType: 'boolean' },
      { title: 'Practice problems', category: 'Learning', habitType: 'quantity' },
      { title: 'Review flashcards', category: 'Learning', habitType: 'boolean' },
    ],
    icon: '📚',
    color: '#8B5CF6',
  },
  {
    id: 'better-sleep',
    title: 'Better Sleep',
    description: '21-day journey to better sleep quality',
    duration: 21,
    suggestedHabits: [
      { title: 'No screens 1h before bed', category: 'Health', habitType: 'negative' },
      { title: 'Consistent bedtime', category: 'Health', habitType: 'boolean' },
      { title: 'Evening wind-down', category: 'Mindfulness', habitType: 'timer' },
      { title: 'No caffeine after 2pm', category: 'Health', habitType: 'negative' },
    ],
    icon: '🌙',
    color: '#6366F1',
  },
  {
    id: 'full-focus',
    title: 'Full Focus',
    description: '30-day deep productivity transformation',
    duration: 30,
    suggestedHabits: [
      { title: 'Plan tomorrow tonight', category: 'Productivity', habitType: 'boolean' },
      { title: 'Deep work block', category: 'Productivity', habitType: 'timer' },
      { title: 'Inbox zero', category: 'Productivity', habitType: 'boolean' },
      { title: 'No social media', category: 'Productivity', habitType: 'negative' },
      { title: 'Review weekly goals', category: 'Productivity', habitType: 'boolean' },
    ],
    icon: '🎯',
    color: '#0D9488',
  },
  {
    id: 'fitness-kickstart',
    title: 'Fitness Kickstart',
    description: '14-day fitness foundation builder',
    duration: 14,
    suggestedHabits: [
      { title: 'Exercise 30 min', category: 'Fitness', habitType: 'timer' },
      { title: 'Drink 8 glasses of water', category: 'Health', habitType: 'quantity' },
      { title: 'Eat healthy meal', category: 'Health', habitType: 'boolean' },
      { title: 'Track calories', category: 'Health', habitType: 'boolean' },
    ],
    icon: '💪',
    color: '#EF4444',
  },
]

// ---- Focus Areas & Suggested Habits ----

export const FOCUS_AREAS = [
  { id: 'health', label: 'Health', icon: '💪', color: 'bg-red-100 text-red-700 border-red-200' },
  { id: 'fitness', label: 'Fitness', icon: '🏃', color: 'bg-orange-100 text-orange-700 border-orange-200' },
  { id: 'learning', label: 'Learning', icon: '📚', color: 'bg-violet-100 text-violet-700 border-violet-200' },
  { id: 'mindfulness', label: 'Mindfulness', icon: '🧘', color: 'bg-indigo-100 text-indigo-700 border-indigo-200' },
  { id: 'productivity', label: 'Productivity', icon: '⚡', color: 'bg-blue-100 text-blue-700 border-blue-200' },
  { id: 'finance', label: 'Finance', icon: '💰', color: 'bg-green-100 text-green-700 border-green-200' },
  { id: 'creative', label: 'Creative', icon: '🎨', color: 'bg-pink-100 text-pink-700 border-pink-200' },
] as const

export const SUGGESTED_HABITS: Record<string, { title: string; icon: string; category: string }[]> = {
  health: [
    { title: 'Drink 8 glasses of water', icon: '💧', category: 'Health' },
    { title: 'Eat a healthy breakfast', icon: '🥗', category: 'Health' },
    { title: 'Take vitamins', icon: '💊', category: 'Health' },
    { title: 'Sleep 8 hours', icon: '😴', category: 'Health' },
  ],
  fitness: [
    { title: 'Gym workout', icon: '🏋️', category: 'Fitness' },
    { title: 'Morning run', icon: '🏃', category: 'Fitness' },
    { title: '10,000 steps', icon: '👟', category: 'Fitness' },
    { title: '15 min stretching', icon: '🧘', category: 'Fitness' },
  ],
  learning: [
    { title: 'Read 20 minutes', icon: '📖', category: 'Learning' },
    { title: 'Learn a new word', icon: '📝', category: 'Learning' },
    { title: 'Online course lesson', icon: '💻', category: 'Learning' },
    { title: 'Practice a skill', icon: '🎯', category: 'Learning' },
  ],
  mindfulness: [
    { title: '10 min meditation', icon: '🧘', category: 'Mindfulness' },
    { title: 'Gratitude journal', icon: '🙏', category: 'Mindfulness' },
    { title: 'Deep breathing', icon: '🌬️', category: 'Mindfulness' },
    { title: 'No phone first hour', icon: '📵', category: 'Mindfulness' },
  ],
  productivity: [
    { title: 'Plan tomorrow tonight', icon: '📋', category: 'Productivity' },
    { title: 'Inbox zero', icon: '📧', category: 'Productivity' },
    { title: 'Focus block (2 hours)', icon: '⏰', category: 'Productivity' },
    { title: 'Review weekly goals', icon: '🎯', category: 'Productivity' },
  ],
  finance: [
    { title: 'Track expenses', icon: '💳', category: 'Finance' },
    { title: 'No impulse purchases', icon: '🚫', category: 'Finance' },
    { title: 'Save $5 today', icon: '🐷', category: 'Finance' },
    { title: 'Review budget', icon: '📊', category: 'Finance' },
  ],
  creative: [
    { title: 'Write 500 words', icon: '✍️', category: 'Creative' },
    { title: 'Sketch or draw', icon: '🎨', category: 'Creative' },
    { title: 'Practice instrument', icon: '🎵', category: 'Creative' },
    { title: 'Take a photo', icon: '📷', category: 'Creative' },
  ],
}

// ---- Tag / Category Colors ----

export const TAG_COLORS: Record<string, string> = {
  Health: 'bg-red-100 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-800',
  Fitness: 'bg-orange-100 text-orange-700 border-orange-200 dark:bg-orange-900/30 dark:text-orange-300 dark:border-orange-800',
  Learning: 'bg-violet-100 text-violet-700 border-violet-200 dark:bg-violet-900/30 dark:text-violet-300 dark:border-violet-800',
  Mindfulness: 'bg-indigo-100 text-indigo-700 border-indigo-200 dark:bg-indigo-900/30 dark:text-indigo-300 dark:border-indigo-800',
  Productivity: 'bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800',
  Finance: 'bg-green-100 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-300 dark:border-green-800',
  Creative: 'bg-pink-100 text-pink-700 border-pink-200 dark:bg-pink-900/30 dark:text-pink-300 dark:border-pink-800',
}

export const CATEGORIES = ['Health', 'Fitness', 'Learning', 'Mindfulness', 'Productivity', 'Finance', 'Creative'] as const

// ---- Habit Icon Mapping (auto-detect from title) ----

export interface HabitIconMapping {
  icon: LucideIcon
  color: string
  bg: string
  darkBg: string
}

export function getHabitIcon(title: string, tags: string[]): HabitIconMapping {
  const text = (title + ' ' + tags.join(' ')).toLowerCase()

  if (text.match(/gym|workout|exercise|lift|push.?up|pull.?up|squat/))
    return { icon: Dumbbell, color: '#EF4444', bg: 'bg-red-50', darkBg: 'dark:bg-red-950/40' }
  if (text.match(/water|drink|hydrat/))
    return { icon: Droplets, color: '#3B82F6', bg: 'bg-blue-50', darkBg: 'dark:bg-blue-950/40' }
  if (text.match(/read|book|study|learn|course/))
    return { icon: BookOpen, color: '#8B5CF6', bg: 'bg-purple-50', darkBg: 'dark:bg-purple-950/40' }
  if (text.match(/code|program|develop|project/))
    return { icon: Code, color: '#6366F1', bg: 'bg-indigo-50', darkBg: 'dark:bg-indigo-950/40' }
  if (text.match(/sleep|rest|meditat|mindful|breath/))
    return { icon: Moon, color: '#818CF8', bg: 'bg-indigo-50', darkBg: 'dark:bg-indigo-950/40' }
  if (text.match(/money|save|financ|budget|expens/))
    return { icon: DollarSign, color: '#10B981', bg: 'bg-emerald-50', darkBg: 'dark:bg-emerald-950/40' }
  if (text.match(/music|guitar|piano|instrument|sing/))
    return { icon: Music, color: '#EC4899', bg: 'bg-pink-50', darkBg: 'dark:bg-pink-950/40' }
  if (text.match(/coffee|morning|wake/))
    return { icon: Coffee, color: '#92400E', bg: 'bg-amber-50', darkBg: 'dark:bg-amber-950/40' }
  if (text.match(/run|jog|walk|step|hike|bike|cycl/))
    return { icon: Bike, color: '#F97316', bg: 'bg-orange-50', darkBg: 'dark:bg-orange-950/40' }
  if (text.match(/eat|diet|food|meal|nutrition|salad|vegetable/))
    return { icon: Salad, color: '#22C55E', bg: 'bg-green-50', darkBg: 'dark:bg-green-950/40' }
  if (text.match(/write|journal|blog|essay|word/))
    return { icon: Pen, color: '#A855F7', bg: 'bg-purple-50', darkBg: 'dark:bg-purple-950/40' }
  if (text.match(/photo|camera|picture/))
    return { icon: Camera, color: '#06B6D4', bg: 'bg-cyan-50', darkBg: 'dark:bg-cyan-950/40' }
  if (text.match(/draw|sketch|paint|art|design|creat/))
    return { icon: Palette, color: '#F472B6', bg: 'bg-pink-50', darkBg: 'dark:bg-pink-950/40' }
  if (text.match(/health|vitamin|supplement|doctor/))
    return { icon: Heart, color: '#EF4444', bg: 'bg-red-50', darkBg: 'dark:bg-red-950/40' }
  if (text.match(/think|brain|puzzle|focus|concentrat/))
    return { icon: Brain, color: '#8B5CF6', bg: 'bg-purple-50', darkBg: 'dark:bg-purple-950/40' }

  return { icon: Target, color: '#0D9488', bg: 'bg-teal-50', darkBg: 'dark:bg-teal-950/40' }
}

// ---- Motivational Messages ----

export const MOTIVATIONAL_MESSAGES = [
  { text: "Small steps lead to big changes.", author: "James Clear" },
  { text: "You don't rise to the level of your goals. You fall to the level of your systems.", author: "James Clear" },
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "We are what we repeatedly do. Excellence is not an act, but a habit.", author: "Aristotle" },
  { text: "Success is the sum of small efforts repeated day in and day out.", author: "Robert Collier" },
  { text: "Motivation is what gets you started. Habit is what keeps you going.", author: "Jim Ryun" },
  { text: "Every action you take is a vote for the person you wish to become.", author: "James Clear" },
  { text: "The chains of habit are too light to be felt until they are too heavy to be broken.", author: "Warren Buffett" },
] as const

export const COMEBACK_MESSAGES = [
  "Welcome back! Every expert was once a beginner who came back.",
  "You showed up today. That's what matters most.",
  "Breaks happen. What counts is that you're here now.",
  "The best time to restart is right now. Let's go!",
  "Missing days doesn't erase your progress. You've got this.",
] as const

export function getProgressStory(completed: number, total: number) {
  if (total === 0) return { text: 'Start your journey', subtext: 'Add your first habit', mood: 'neutral' as const }
  if (completed === 0) return { text: 'Ready to begin', subtext: `${total} habits waiting`, mood: 'neutral' as const }
  if (completed === 1 && total > 1) return { text: 'First win!', subtext: `${total - completed} more to go`, mood: 'good' as const }
  if (completed === total) return { text: 'Day complete!', subtext: 'All habits done — amazing!', mood: 'celebration' as const }
  if (completed / total >= 0.7) return { text: 'Almost there', subtext: `${completed} of ${total} done`, mood: 'great' as const }
  if (completed / total >= 0.4) return { text: 'Building momentum', subtext: `${completed} of ${total} done`, mood: 'good' as const }
  return { text: 'Getting started', subtext: `${completed} of ${total} done`, mood: 'neutral' as const }
}

export function getDifficultyXPMultiplier(difficulty?: DifficultyLevel): number {
  return DIFFICULTY_OPTIONS.find((d) => d.value === difficulty)?.xpMultiplier ?? 1
}

export function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}
