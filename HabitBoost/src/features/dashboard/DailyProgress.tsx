import { motion } from 'framer-motion'
import { ProgressRing } from '../../components/ui/ProgressRing'
import { Card } from '../../components/ui/Card'
import { getProgressStory } from '../../lib/constants'
import { formatDate } from '../../lib/dateUtils'

interface DailyProgressProps {
  completedToday: number
  totalToday: number
}

function DailyProgress({ completedToday, totalToday }: DailyProgressProps) {
  const story = getProgressStory(completedToday, totalToday)
  const percent = totalToday > 0 ? Math.round((completedToday / totalToday) * 100) : 0

  return (
    <Card padding="lg">
      <div className="flex items-start gap-5">
        <ProgressRing
          value={completedToday}
          max={Math.max(totalToday, 1)}
          size={100}
          strokeWidth={8}
          label={`${percent}%`}
          sublabel="done"
        />
        <div className="flex-1 min-w-0 pt-1">
          <p className="text-xs font-medium text-gray-400 dark:text-gray-500 mb-1">
            {formatDate(new Date(), 'EEEE, MMMM d')}
          </p>
          <motion.h2
            key={story.text}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className={`text-xl font-bold mb-1 ${
              story.mood === 'celebration'
                ? 'text-brand-600 dark:text-brand-400'
                : story.mood === 'great'
                  ? 'text-brand-600 dark:text-brand-400'
                  : 'text-gray-900 dark:text-white'
            }`}
          >
            {story.text} {story.mood === 'celebration' && '🎉'}
          </motion.h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">{story.subtext}</p>

          {totalToday > 0 && (
            <div className="mt-3">
              <div className="h-2 bg-gray-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-brand-600 to-brand-400 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${percent}%` }}
                  transition={{ duration: 0.7, ease: 'easeOut' }}
                />
              </div>
              <div className="flex justify-between mt-1.5 text-xs font-medium">
                <span className="text-brand-600 dark:text-brand-400">{completedToday} done</span>
                <span className="text-gray-400 dark:text-gray-500">{totalToday - completedToday} remaining</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </Card>
  )
}

export { DailyProgress }
