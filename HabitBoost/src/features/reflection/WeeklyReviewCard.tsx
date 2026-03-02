import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { Trophy, Flame, CheckCircle2, Sparkles } from 'lucide-react'
import { Card } from '../../components/ui/Card'
import { useHabitStore } from '../../stores/habitStore'
import { useDerivedStats } from '../../hooks/useDerivedStats'
import { getCurrentWeekRange } from '../../lib/dateUtils'

function WeeklyReviewCard() {
  const habits = useHabitStore((s) => s.habits)
  const completions = useHabitStore((s) => s.completions)
  const stats = useDerivedStats()

  const review = useMemo(() => {
    const { start, end } = getCurrentWeekRange()
    const weekCompletions = completions.filter(
      (c) => c.completed && c.date >= start && c.date <= end,
    )

    const totalPossible = habits.length * 7
    const completionRate = totalPossible > 0
      ? Math.round((weekCompletions.length / totalPossible) * 100)
      : 0

    const habitCounts: Record<string, number> = {}
    for (const c of weekCompletions) {
      habitCounts[c.habitId] = (habitCounts[c.habitId] || 0) + 1
    }
    const topHabitId = Object.entries(habitCounts).sort((a, b) => b[1] - a[1])[0]?.[0]
    const topHabit = habits.find((h) => h.id === topHabitId)

    const dayGroups: Record<string, number> = {}
    for (const c of weekCompletions) {
      dayGroups[c.date] = (dayGroups[c.date] || 0) + 1
    }
    const perfectDaysThisWeek = Object.values(dayGroups).filter(
      (count) => count >= habits.length && habits.length > 0,
    ).length

    return { completionRate, totalCompleted: weekCompletions.length, topHabit, perfectDaysThisWeek }
  }, [habits, completions])

  if (habits.length === 0) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
    >
      <Card padding="md">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-4 h-4 text-amber-500" />
          <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200">This Week</h3>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-brand-50 dark:bg-brand-900/10 rounded-xl p-2.5 text-center">
            <CheckCircle2 className="w-4 h-4 text-brand-600 dark:text-brand-400 mx-auto mb-1" />
            <p className="text-lg font-bold text-brand-600 dark:text-brand-400">{review.totalCompleted}</p>
            <p className="text-[10px] text-gray-500 dark:text-gray-400">Completed</p>
          </div>
          <div className="bg-amber-50 dark:bg-amber-900/10 rounded-xl p-2.5 text-center">
            <Flame className="w-4 h-4 text-amber-500 mx-auto mb-1" />
            <p className="text-lg font-bold text-amber-500">{stats.currentStreak}d</p>
            <p className="text-[10px] text-gray-500 dark:text-gray-400">Streak</p>
          </div>
          <div className="bg-violet-50 dark:bg-violet-900/10 rounded-xl p-2.5 text-center">
            <Trophy className="w-4 h-4 text-violet-500 mx-auto mb-1" />
            <p className="text-lg font-bold text-violet-500">{review.completionRate}%</p>
            <p className="text-[10px] text-gray-500 dark:text-gray-400">Rate</p>
          </div>
          <div className="bg-emerald-50 dark:bg-emerald-900/10 rounded-xl p-2.5 text-center">
            <Sparkles className="w-4 h-4 text-emerald-500 mx-auto mb-1" />
            <p className="text-lg font-bold text-emerald-500">{review.perfectDaysThisWeek}</p>
            <p className="text-[10px] text-gray-500 dark:text-gray-400">Perfect Days</p>
          </div>
        </div>

        {review.topHabit && (
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-3 text-center">
            Top habit: <span className="font-medium text-gray-700 dark:text-gray-300">{review.topHabit.title}</span>
          </p>
        )}
      </Card>
    </motion.div>
  )
}

export { WeeklyReviewCard }
