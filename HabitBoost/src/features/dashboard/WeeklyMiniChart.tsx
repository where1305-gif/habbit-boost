import { motion } from 'framer-motion'
import { TrendingUp } from 'lucide-react'
import { Card } from '../../components/ui/Card'
import { useHabitStore } from '../../stores/habitStore'
import { getLast7Days, formatDate } from '../../lib/dateUtils'
import { cn } from '../../lib/cn'

function WeeklyMiniChart() {
  const completions = useHabitStore((s) => s.completions)
  const habits = useHabitStore((s) => s.habits)
  const last7 = getLast7Days()
  const maxPossible = Math.max(habits.length, 1)

  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-sm text-gray-800 dark:text-gray-200 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-brand-600 dark:text-brand-400" />
          Last 7 Days
        </h3>
      </div>
      <div className="flex gap-1.5">
        {last7.map((dateStr, i) => {
          const dayCompletions = completions.filter((c) => c.date === dateStr && c.completed).length
          const heightPercent = Math.min(100, (dayCompletions / maxPossible) * 100)
          const isToday = i === 6

          return (
            <div key={dateStr} className="flex-1 flex flex-col items-center gap-1.5">
              <div
                className={cn(
                  'w-full h-16 rounded-xl flex items-end justify-center p-1',
                  isToday ? 'bg-brand-50 dark:bg-brand-900/20 ring-1 ring-brand-200 dark:ring-brand-800' : 'bg-gray-50 dark:bg-slate-800',
                )}
              >
                <motion.div
                  className={cn(
                    'w-full rounded-lg',
                    dayCompletions > 0
                      ? 'bg-gradient-to-t from-brand-600 to-brand-400'
                      : 'bg-gray-200 dark:bg-slate-700',
                  )}
                  initial={{ height: 0 }}
                  animate={{ height: `${Math.max(heightPercent, dayCompletions > 0 ? 15 : 4)}%` }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                />
              </div>
              <span className={cn(
                'text-[10px] font-medium',
                isToday ? 'text-brand-600 dark:text-brand-400' : 'text-gray-400 dark:text-gray-500',
              )}>
                {formatDate(dateStr, 'EEE').slice(0, 1)}
              </span>
            </div>
          )
        })}
      </div>
    </Card>
  )
}

export { WeeklyMiniChart }
