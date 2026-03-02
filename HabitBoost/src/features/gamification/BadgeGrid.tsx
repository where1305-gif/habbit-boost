import { motion } from 'framer-motion'
import { Lock } from 'lucide-react'
import { Card } from '../../components/ui/Card'
import { BADGES } from '../../lib/constants'
import { useDerivedStats } from '../../hooks/useDerivedStats'
import { cn } from '../../lib/cn'

function BadgeGrid() {
  const stats = useDerivedStats()

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
      {BADGES.map((badge, i) => {
        const earned = badge.requirement({
          totalCompletions: stats.totalCompletions,
          currentStreak: stats.currentStreak,
          longestStreak: stats.longestStreak,
          level: stats.level,
          perfectDays: stats.perfectDays,
        })

        return (
          <motion.div
            key={badge.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card
              className={cn(
                'text-center transition-all',
                earned
                  ? 'border-brand-200 dark:border-brand-800 bg-brand-50/50 dark:bg-brand-900/10'
                  : 'opacity-50',
              )}
              padding="md"
            >
              <div className="relative">
                <span className={cn('text-3xl block mb-2', !earned && 'grayscale')}>
                  {badge.icon}
                </span>
                {!earned && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Lock className="w-4 h-4 text-gray-400 dark:text-gray-600" />
                  </div>
                )}
              </div>
              <p className="text-xs font-semibold text-gray-800 dark:text-gray-200 mb-0.5">{badge.name}</p>
              <p className="text-[10px] text-gray-500 dark:text-gray-400 leading-tight">{badge.description}</p>
            </Card>
          </motion.div>
        )
      })}
    </div>
  )
}

export { BadgeGrid }
