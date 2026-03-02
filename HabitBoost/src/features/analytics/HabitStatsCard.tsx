import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, Flame, CheckCircle2, Calendar, TrendingUp } from 'lucide-react'
import { Card } from '../../components/ui/Card'
import { cn } from '../../lib/cn'
import { useHabitStore } from '../../stores/habitStore'
import { getLast30Days, getDayOfWeekName } from '../../lib/dateUtils'

function HabitStatsCard() {
  const habits = useHabitStore((s) => s.habits)
  const completions = useHabitStore((s) => s.completions)
  const [selectedHabitId, setSelectedHabitId] = useState<string>('')
  const [showDropdown, setShowDropdown] = useState(false)

  const selected = habits.find((h) => h.id === selectedHabitId) || habits[0]

  const stats = useMemo(() => {
    if (!selected) return null
    const hc = completions.filter((c) => c.habitId === selected.id && c.completed)
    const days30 = getLast30Days()
    const completedDates = new Set(hc.map((c) => c.date))

    const rate30 = days30.length > 0
      ? Math.round((days30.filter((d) => completedDates.has(d)).length / days30.length) * 100)
      : 0

    let currentStreak = 0
    for (let i = days30.length - 1; i >= 0; i--) {
      if (completedDates.has(days30[i])) currentStreak++
      else break
    }

    let bestStreak = 0
    let tempStreak = 0
    for (const d of days30) {
      if (completedDates.has(d)) {
        tempStreak++
        bestStreak = Math.max(bestStreak, tempStreak)
      } else {
        tempStreak = 0
      }
    }

    const dayOfWeekCounts = [0, 0, 0, 0, 0, 0, 0]
    for (const c of hc) {
      const dow = new Date(c.date + 'T00:00:00').getDay()
      dayOfWeekCounts[dow]++
    }
    const bestDowIndex = dayOfWeekCounts.indexOf(Math.max(...dayOfWeekCounts))

    return {
      total: hc.length,
      rate30,
      currentStreak,
      bestStreak,
      bestDay: getDayOfWeekName(bestDowIndex),
    }
  }, [selected, completions])

  if (habits.length === 0) return null

  return (
    <Card padding="md">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200">Habit Details</h3>
        <div className="relative">
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 dark:bg-slate-800 rounded-lg text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors"
          >
            <span>{selected?.icon || '🎯'}</span>
            <span className="max-w-[120px] truncate">{selected?.title || 'Select'}</span>
            <ChevronDown className="w-3.5 h-3.5" />
          </button>
          {showDropdown && (
            <div className="absolute right-0 top-full mt-1 w-56 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl shadow-lg z-10 max-h-48 overflow-y-auto">
              {habits.map((h) => (
                <button
                  key={h.id}
                  onClick={() => { setSelectedHabitId(h.id); setShowDropdown(false) }}
                  className={cn(
                    'w-full flex items-center gap-2 px-3 py-2 text-sm text-left hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors',
                    h.id === selected?.id && 'bg-brand-50 dark:bg-brand-900/20',
                  )}
                >
                  <span>{h.icon || '🎯'}</span>
                  <span className="truncate text-gray-700 dark:text-gray-300">{h.title}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {stats && (
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {[
            { icon: CheckCircle2, label: 'Total', value: stats.total, color: 'text-brand-600 dark:text-brand-400' },
            { icon: TrendingUp, label: 'Rate (30d)', value: `${stats.rate30}%`, color: 'text-violet-500' },
            { icon: Flame, label: 'Streak', value: `${stats.currentStreak}d`, color: 'text-amber-500' },
            { icon: Flame, label: 'Best', value: `${stats.bestStreak}d`, color: 'text-orange-500' },
            { icon: Calendar, label: 'Best Day', value: stats.bestDay, color: 'text-blue-500' },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              className="bg-gray-50 dark:bg-slate-800/50 rounded-xl p-2.5 text-center"
            >
              <s.icon className={`w-4 h-4 ${s.color} mx-auto mb-1`} />
              <p className={`text-base font-bold ${s.color}`}>{s.value}</p>
              <p className="text-[10px] text-gray-500 dark:text-gray-400">{s.label}</p>
            </motion.div>
          ))}
        </div>
      )}
    </Card>
  )
}

export { HabitStatsCard }
