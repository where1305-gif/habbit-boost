import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { Lightbulb, TrendingUp, TrendingDown, Sparkles, AlertTriangle } from 'lucide-react'
import { Card } from '../../components/ui/Card'
import { useHabitStore } from '../../stores/habitStore'
import { getDayOfWeekName } from '../../lib/dateUtils'
import type { HabitCompletion } from '../../types'

interface SmartInsightsProps {
  completions: HabitCompletion[]
  days: string[]
}

interface Insight {
  icon: typeof Lightbulb
  text: string
  type: 'positive' | 'neutral' | 'warning'
}

function SmartInsights({ completions, days }: SmartInsightsProps) {
  const habits = useHabitStore((s) => s.habits)

  const insights = useMemo(() => {
    const results: Insight[] = []
    if (habits.length === 0 || days.length === 0) return results

    const daysSet = new Set(days)
    const periodCompletions = completions.filter((c) => c.completed && daysSet.has(c.date))

    // Best / worst day of week
    const dowCounts = [0, 0, 0, 0, 0, 0, 0]
    const dowTotals = [0, 0, 0, 0, 0, 0, 0]
    for (const d of days) {
      const dow = new Date(d + 'T00:00:00').getDay()
      dowTotals[dow]++
    }
    for (const c of periodCompletions) {
      const dow = new Date(c.date + 'T00:00:00').getDay()
      dowCounts[dow]++
    }
    const dowRates = dowCounts.map((count, i) => dowTotals[i] > 0 ? count / dowTotals[i] : -1)
    const activeRates = dowRates.filter((r) => r >= 0)
    const bestDow = dowRates.indexOf(Math.max(...activeRates, 0))
    const worstDow = activeRates.length > 0 ? dowRates.indexOf(Math.min(...activeRates)) : -1

    if (bestDow >= 0 && worstDow >= 0 && dowRates[bestDow] > 0) {
      const diff = Math.round(((dowRates[bestDow] - dowRates[worstDow]) / (dowRates[worstDow] || 1)) * 100)
      if (diff > 20) {
        results.push({
          icon: TrendingUp,
          text: `You're ${diff}% more active on ${getDayOfWeekName(bestDow)}s than ${getDayOfWeekName(worstDow)}s.`,
          type: 'positive',
        })
      }
    }

    // Strongest habit
    const habitCompletionCounts: Record<string, number> = {}
    for (const c of periodCompletions) {
      habitCompletionCounts[c.habitId] = (habitCompletionCounts[c.habitId] || 0) + 1
    }
    const sortedHabits = Object.entries(habitCompletionCounts).sort((a, b) => b[1] - a[1])
    if (sortedHabits.length > 0) {
      const strongestHabit = habits.find((h) => h.id === sortedHabits[0][0])
      const rate = Math.round((sortedHabits[0][1] / days.length) * 100)
      if (strongestHabit && rate > 50) {
        results.push({
          icon: Sparkles,
          text: `Your strongest habit is "${strongestHabit.title}" with a ${rate}% completion rate.`,
          type: 'positive',
        })
      }
    }

    // Weakest habit
    if (sortedHabits.length > 1) {
      const weakestEntry = sortedHabits[sortedHabits.length - 1]
      const weakestHabit = habits.find((h) => h.id === weakestEntry[0])
      const rate = Math.round((weakestEntry[1] / days.length) * 100)
      if (weakestHabit && rate < 40) {
        results.push({
          icon: AlertTriangle,
          text: `"${weakestHabit.title}" only has a ${rate}% rate. Consider making it easier or adjusting the schedule.`,
          type: 'warning',
        })
      }
    }

    // Perfect days
    const dayCompletionCounts: Record<string, number> = {}
    for (const c of periodCompletions) {
      dayCompletionCounts[c.date] = (dayCompletionCounts[c.date] || 0) + 1
    }
    const perfectDays = Object.values(dayCompletionCounts).filter(
      (count) => count >= habits.length && habits.length > 0,
    ).length
    if (perfectDays > 0) {
      results.push({
        icon: Sparkles,
        text: `You had ${perfectDays} perfect day${perfectDays > 1 ? 's' : ''} in this period!`,
        type: 'positive',
      })
    }

    // Trend
    if (days.length >= 14) {
      const half = Math.floor(days.length / 2)
      const firstHalfDays = new Set(days.slice(0, half))
      const secondHalfDays = new Set(days.slice(half))
      const firstHalf = periodCompletions.filter((c) => firstHalfDays.has(c.date)).length
      const secondHalf = periodCompletions.filter((c) => secondHalfDays.has(c.date)).length
      if (secondHalf > firstHalf * 1.2) {
        results.push({
          icon: TrendingUp,
          text: 'Your activity is trending upward! Keep the momentum going.',
          type: 'positive',
        })
      } else if (firstHalf > secondHalf * 1.2) {
        results.push({
          icon: TrendingDown,
          text: 'Activity dipped recently. A small restart can get you back on track.',
          type: 'warning',
        })
      }
    }

    return results.slice(0, 4)
  }, [completions, days, habits])

  if (insights.length === 0) return null

  const typeColors = {
    positive: 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/10',
    neutral: 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/10',
    warning: 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/10',
  }

  return (
    <Card padding="md">
      <div className="flex items-center gap-2 mb-3">
        <Lightbulb className="w-4 h-4 text-amber-500" />
        <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200">Smart Insights</h3>
      </div>
      <div className="space-y-2">
        {insights.map((insight, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className={`flex items-start gap-2.5 p-2.5 rounded-xl ${typeColors[insight.type]}`}
          >
            <insight.icon className="w-4 h-4 mt-0.5 shrink-0" />
            <p className="text-xs leading-relaxed">{insight.text}</p>
          </motion.div>
        ))}
      </div>
    </Card>
  )
}

export { SmartInsights }
