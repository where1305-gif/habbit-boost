import { motion } from 'framer-motion'
import { Flame, Zap, Target, TrendingUp } from 'lucide-react'
import { Card } from '../../components/ui/Card'
import { useDerivedStats } from '../../hooks/useDerivedStats'
import { getXPProgressInLevel } from '../../lib/constants'

interface StatsRowProps {
  completedToday: number
  totalToday: number
}

function StatsRow({ completedToday, totalToday }: StatsRowProps) {
  const stats = useDerivedStats()
  const xp = getXPProgressInLevel(stats.xp)

  const cards = [
    {
      icon: Flame,
      label: 'Current Streak',
      value: `${stats.currentStreak}`,
      unit: stats.currentStreak === 1 ? 'day' : 'days',
      color: 'text-amber-500',
      bg: 'bg-amber-50 dark:bg-amber-900/20',
      iconBg: 'bg-amber-100 dark:bg-amber-900/40',
    },
    {
      icon: Zap,
      label: 'Level',
      value: `${stats.level}`,
      unit: `${xp.current}/${xp.needed} XP`,
      color: 'text-brand-600 dark:text-brand-400',
      bg: 'bg-brand-50 dark:bg-brand-900/20',
      iconBg: 'bg-brand-100 dark:bg-brand-900/40',
      progress: xp.percent,
    },
    {
      icon: Target,
      label: "Today's Score",
      value: `${completedToday}/${totalToday}`,
      unit: 'completed',
      color: 'text-violet-600 dark:text-violet-400',
      bg: 'bg-violet-50 dark:bg-violet-900/20',
      iconBg: 'bg-violet-100 dark:bg-violet-900/40',
      progress: totalToday > 0 ? (completedToday / totalToday) * 100 : 0,
    },
    {
      icon: TrendingUp,
      label: 'Momentum',
      value: `${stats.momentumScore || 0}%`,
      unit: '7-day avg',
      color: 'text-emerald-600 dark:text-emerald-400',
      bg: 'bg-emerald-50 dark:bg-emerald-900/20',
      iconBg: 'bg-emerald-100 dark:bg-emerald-900/40',
      progress: stats.momentumScore || 0,
    },
  ]

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {cards.map((card, i) => (
        <motion.div
          key={card.label}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.08 }}
        >
          <Card className={card.bg} padding="md">
            <div className="flex items-start gap-3">
              <div className={`w-10 h-10 ${card.iconBg} rounded-xl flex items-center justify-center shrink-0`}>
                <card.icon className={`w-5 h-5 ${card.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-0.5">{card.label}</p>
                <div className="flex items-baseline gap-1.5">
                  <span className={`text-xl font-bold ${card.color}`}>{card.value}</span>
                  <span className="text-[10px] text-gray-400 dark:text-gray-500 hidden sm:inline">{card.unit}</span>
                </div>
                {card.progress !== undefined && (
                  <div className="mt-2 h-1.5 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-brand-500 to-brand-400 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${card.progress}%` }}
                      transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
                    />
                  </div>
                )}
              </div>
            </div>
          </Card>
        </motion.div>
      ))}
    </div>
  )
}

export { StatsRow }
