import { motion } from 'framer-motion'
import { Trophy, Flame, Target, CheckCircle2, Sparkles, TrendingUp } from 'lucide-react'
import { PageContainer } from '../../components/layout/PageContainer'
import { Card } from '../../components/ui/Card'
import { XPBar } from './XPBar'
import { BadgeGrid } from './BadgeGrid'
import { useDerivedStats } from '../../hooks/useDerivedStats'

function AchievementsPage() {
  const stats = useDerivedStats()

  const statCards = [
    { icon: CheckCircle2, label: 'Completions', value: stats.totalCompletions, color: 'text-brand-600 dark:text-brand-400' },
    { icon: Flame, label: 'Current Streak', value: `${stats.currentStreak}d`, color: 'text-amber-500' },
    { icon: Trophy, label: 'Best Streak', value: `${stats.longestStreak}d`, color: 'text-violet-500' },
    { icon: Sparkles, label: 'Perfect Days', value: stats.perfectDays || 0, color: 'text-emerald-500' },
    { icon: TrendingUp, label: 'Momentum', value: `${stats.momentumScore || 0}%`, color: 'text-blue-500' },
    { icon: Target, label: 'Freezes', value: stats.freezesAvailable, color: 'text-orange-500' },
  ]

  return (
    <PageContainer>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="space-y-6"
      >
        <XPBar />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {statCards.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card padding="md" className="text-center">
                <stat.icon className={`w-5 h-5 ${stat.color} mx-auto mb-2`} />
                <p className={`text-xl font-bold ${stat.color}`}>{stat.value}</p>
                <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">{stat.label}</p>
              </Card>
            </motion.div>
          ))}
        </div>

        <div>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Badges</h2>
          <BadgeGrid />
        </div>
      </motion.div>
    </PageContainer>
  )
}

export default AchievementsPage
