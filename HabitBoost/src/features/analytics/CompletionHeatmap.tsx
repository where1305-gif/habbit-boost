import { useMemo } from 'react'
import { Card } from '../../components/ui/Card'
import { cn } from '../../lib/cn'
import { getLast90Days, formatDate } from '../../lib/dateUtils'
import type { HabitCompletion } from '../../types'

interface CompletionHeatmapProps {
  completions: HabitCompletion[]
  habitCount: number
}

function CompletionHeatmap({ completions, habitCount }: CompletionHeatmapProps) {
  const days = useMemo(() => getLast90Days(), [])
  const max = Math.max(habitCount, 1)

  const dayMap = useMemo(() => {
    const map: Record<string, number> = {}
    for (const c of completions) {
      if (c.completed) {
        map[c.date] = (map[c.date] || 0) + 1
      }
    }
    return map
  }, [completions])

  function getIntensity(count: number): string {
    if (count === 0) return 'bg-gray-100 dark:bg-slate-800'
    const ratio = count / max
    if (ratio >= 0.9) return 'bg-brand-600 dark:bg-brand-500'
    if (ratio >= 0.6) return 'bg-brand-400 dark:bg-brand-600'
    if (ratio >= 0.3) return 'bg-brand-200 dark:bg-brand-800'
    return 'bg-brand-100 dark:bg-brand-900'
  }

  const weeks: string[][] = []
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7))
  }

  return (
    <Card>
      <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200 mb-4">Activity (Last 90 Days)</h3>
      <div className="flex gap-1 overflow-x-auto scrollbar-hide pb-1">
        {weeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-1">
            {week.map((day) => {
              const count = dayMap[day] || 0
              return (
                <div
                  key={day}
                  className={cn('w-3 h-3 rounded-sm transition-colors', getIntensity(count))}
                  title={`${formatDate(day, 'MMM d')}: ${count} completions`}
                />
              )
            })}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 mt-3 text-[10px] text-gray-400 dark:text-gray-500">
        <span>Less</span>
        <div className="flex gap-0.5">
          <div className="w-3 h-3 rounded-sm bg-gray-100 dark:bg-slate-800" />
          <div className="w-3 h-3 rounded-sm bg-brand-100 dark:bg-brand-900" />
          <div className="w-3 h-3 rounded-sm bg-brand-200 dark:bg-brand-800" />
          <div className="w-3 h-3 rounded-sm bg-brand-400 dark:bg-brand-600" />
          <div className="w-3 h-3 rounded-sm bg-brand-600 dark:bg-brand-500" />
        </div>
        <span>More</span>
      </div>
    </Card>
  )
}

export { CompletionHeatmap }
