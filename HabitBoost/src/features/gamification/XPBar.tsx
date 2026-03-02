import { motion } from 'framer-motion'
import { Zap } from 'lucide-react'
import { Card } from '../../components/ui/Card'
import { useDerivedStats } from '../../hooks/useDerivedStats'
import { getXPProgressInLevel } from '../../lib/constants'

function XPBar() {
  const stats = useDerivedStats()
  const xp = getXPProgressInLevel(stats.xp)

  return (
    <Card className="bg-gradient-to-r from-brand-50 to-brand-100/50 dark:from-brand-900/20 dark:to-brand-900/10 border-brand-100 dark:border-brand-800/30">
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 bg-gradient-to-br from-brand-500 to-brand-600 rounded-2xl flex items-center justify-center text-white text-xl font-bold shadow-lg shadow-brand-500/20">
          {stats.level}
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">Level {stats.level}</span>
            <span className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
              <Zap className="w-3 h-3" />
              {xp.current} / {xp.needed} XP
            </span>
          </div>
          <div className="h-3 bg-brand-200/50 dark:bg-brand-900/40 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-brand-500 to-brand-400 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${xp.percent}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            />
          </div>
          <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-1">
            {stats.xp} total XP earned
          </p>
        </div>
      </div>
    </Card>
  )
}

export { XPBar }
