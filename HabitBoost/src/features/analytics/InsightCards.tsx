import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, Calendar, Percent } from 'lucide-react'
import { Card } from '../../components/ui/Card'
import { formatDate, getLast30Days } from '../../lib/dateUtils'
import type { HabitCompletion } from '../../types'

interface InsightCardsProps {
  completions: HabitCompletion[]
  habitCount: number
}

function InsightCards({ completions, habitCount }: InsightCardsProps) {
  const insights = useMemo(() => {
    const last30 = getLast30Days()
    const dayOfWeekCounts: Record<string, number> = {
      Sun: 0, Mon: 0, Tue: 0, Wed: 0, Thu: 0, Fri: 0, Sat: 0,
    }
    let totalCompletedDays = 0

    for (const day of last30) {
      const dayCount = completions.filter((c) => c.date === day && c.completed).length
      const dayName = formatDate(day, 'EEE') as keyof typeof dayOfWeekCounts
      dayOfWeekCounts[dayName] = (dayOfWeekCounts[dayName] || 0) + dayCount
      if (dayCount > 0) totalCompletedDays++
    }

    const entries = Object.entries(dayOfWeekCounts)
    const bestDay = entries.reduce((a, b) => (a[1] >= b[1] ? a : b))
    const weakestDay = entries.reduce((a, b) => (a[1] <= b[1] ? a : b))

    const totalPossible = last30.length * habitCount
    const totalCompleted = completions.filter((c) => last30.includes(c.date) && c.completed).length
    const successRate = totalPossible > 0 ? Math.round((totalCompleted / totalPossible) * 100) : 0

    return {
      bestDay: bestDay[0],
      weakestDay: weakestDay[0],
      successRate,
      activeDays: totalCompletedDays,
    }
  }, [completions, habitCount])

  const cards = [
    { icon: TrendingUp, label: 'Best Day', value: insights.bestDay, color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
    { icon: TrendingDown, label: 'Weakest Day', value: insights.weakestDay, color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-900/20' },
    { icon: Percent, label: 'Success Rate', value: `${insights.successRate}%`, color: 'text-brand-600 dark:text-brand-400', bg: 'bg-brand-50 dark:bg-brand-900/20' },
    { icon: Calendar, label: 'Active Days (30d)', value: `${insights.activeDays}/30`, color: 'text-violet-500', bg: 'bg-violet-50 dark:bg-violet-900/20' },
  ]

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {cards.map((card, i) => (
        <motion.div
          key={card.label}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
        >
          <Card className={card.bg} padding="md">
            <card.icon className={`w-5 h-5 ${card.color} mb-2`} />
            <p className={`text-xl font-bold ${card.color}`}>{card.value}</p>
            <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">{card.label}</p>
          </Card>
        </motion.div>
      ))}
    </div>
  )
}

export { InsightCards }
