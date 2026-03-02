import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { BarChart3 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { PageContainer } from '../../components/layout/PageContainer'
import { EmptyState } from '../../components/feedback/EmptyState'
import { CompletionHeatmap } from './CompletionHeatmap'
import { TrendChart } from './TrendChart'
import { InsightCards } from './InsightCards'
import { HabitStatsCard } from './HabitStatsCard'
import { CategoryBreakdown } from './CategoryBreakdown'
import { SmartInsights } from './SmartInsights'
import { useHabitStore } from '../../stores/habitStore'
import { getLast7Days, getLast30Days, getLast90Days } from '../../lib/dateUtils'
import { cn } from '../../lib/cn'

type Period = '7d' | '30d' | '90d'

function AnalyticsPage() {
  const completions = useHabitStore((s) => s.completions)
  const habits = useHabitStore((s) => s.habits)
  const [period, setPeriod] = useState<Period>('7d')
  const navigate = useNavigate()

  const days = useMemo(() => {
    if (period === '7d') return getLast7Days()
    if (period === '30d') return getLast30Days()
    return getLast90Days()
  }, [period])

  const chartLabel = period === '7d' ? 'Last 7 Days' : period === '30d' ? 'Last 30 Days' : 'Last 90 Days'
  const hasData = completions.some((c) => c.completed)

  return (
    <PageContainer>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="space-y-6"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Overview</h2>
          <div className="flex bg-gray-100 dark:bg-slate-800 rounded-xl p-1">
            {(['7d', '30d', '90d'] as Period[]).map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={cn(
                  'px-3 py-1.5 rounded-lg text-sm font-medium transition-all',
                  period === p
                    ? 'bg-white dark:bg-slate-700 text-gray-900 dark:text-white shadow-sm'
                    : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300',
                )}
              >
                {p === '7d' ? '7D' : p === '30d' ? '30D' : '90D'}
              </button>
            ))}
          </div>
        </div>

        {!hasData ? (
          <EmptyState
            icon={BarChart3}
            title="No analytics yet"
            description="Complete some habits first to see your trends, streaks, and insights here."
            action={{ label: 'Go to Dashboard', onClick: () => navigate('/app') }}
          />
        ) : (
          <>
            <InsightCards completions={completions} habitCount={habits.length} />

            <SmartInsights completions={completions} days={days} />

            <TrendChart completions={completions} days={days} label={chartLabel} />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <CategoryBreakdown completions={completions} days={days} />
              <HabitStatsCard />
            </div>

            <CompletionHeatmap completions={completions} habitCount={habits.length} />
          </>
        )}
      </motion.div>
    </PageContainer>
  )
}

export default AnalyticsPage
