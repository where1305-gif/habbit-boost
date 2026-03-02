import { motion } from 'framer-motion'
import { Calendar, Flag, Trash2 } from 'lucide-react'
import { Card } from '../../components/ui/Card'
import { ProgressRing } from '../../components/ui/ProgressRing'
import { cn } from '../../lib/cn'
import { getDaysSinceDate } from '../../lib/dateUtils'
import type { Challenge } from '../../types'

interface ChallengeCardProps {
  challenge: Challenge
  onAbandon?: (id: string) => void
  isPending?: boolean
}

function ChallengeCard({ challenge, onAbandon, isPending }: ChallengeCardProps) {
  const progress = Math.round((challenge.completedDays / challenge.duration) * 100)
  const daysRemaining = Math.max(0, challenge.duration - getDaysSinceDate(challenge.startDate))
  const isCompleted = challenge.status === 'completed'
  const isAbandoned = challenge.status === 'abandoned'

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <Card
        className={cn(
          'transition-all',
          isCompleted && 'bg-brand-50/40 dark:bg-brand-900/10 border-brand-200 dark:border-brand-800/30',
          isAbandoned && 'opacity-50',
        )}
        padding="md"
      >
        <div className="flex items-center gap-4">
          <ProgressRing
            value={progress}
            size={56}
            strokeWidth={4}
            label={`${progress}%`}
          />

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-0.5">
              {isCompleted && <span className="text-sm">🏅</span>}
              {isPending && (
                <span className="text-[10px] font-medium text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 px-1.5 py-0.5 rounded">
                  Saving…
                </span>
              )}
              <p className={cn(
                'font-semibold truncate',
                isCompleted ? 'text-brand-700 dark:text-brand-300' : 'text-gray-800 dark:text-gray-100',
                isAbandoned && 'line-through text-gray-400',
              )}>
                {challenge.title}
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400">
              <span className="flex items-center gap-1">
                <Flag className="w-3 h-3" />
                {challenge.completedDays}/{challenge.duration} days
              </span>
              {!isCompleted && !isAbandoned && (
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {daysRemaining}d left
                </span>
              )}
              {isCompleted && (
                <span className="text-brand-600 dark:text-brand-400 font-medium">Completed!</span>
              )}
            </div>
          </div>

          {!isCompleted && !isAbandoned && onAbandon && (
            <button
              onClick={() => onAbandon(challenge.id)}
              className="p-2 text-gray-300 dark:text-gray-600 hover:text-red-500 dark:hover:text-red-400 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>

        {challenge.description && (
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 pl-[72px]">
            {challenge.description}
          </p>
        )}
      </Card>
    </motion.div>
  )
}

export { ChallengeCard }
