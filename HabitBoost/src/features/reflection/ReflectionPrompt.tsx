import { useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { Card } from '../../components/ui/Card'
import { MoodSelector } from './MoodSelector'
import { DailyReflectionModal } from './DailyReflectionModal'
import { useReflectionStore } from '../../stores/reflectionStore'
import { MOOD_OPTIONS } from '../../lib/constants'
import type { MoodScore } from '../../types'

function ReflectionPrompt() {
  const [showModal, setShowModal] = useState(false)
  const [initialMood, setInitialMood] = useState<MoodScore | null>(null)
  const getTodayReflection = useReflectionStore((s) => s.getTodayReflection)
  const todayReflection = getTodayReflection()

  function handleMoodTap(mood: MoodScore) {
    setInitialMood(mood)
    setShowModal(true)
  }

  if (todayReflection) {
    const moodInfo = MOOD_OPTIONS.find((m) => m.value === todayReflection.mood)
    return (
      <>
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card
            variant="interactive"
            padding="md"
            className="cursor-pointer"
            onClick={() => { setInitialMood(null); setShowModal(true) }}
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">{moodInfo?.emoji || '😐'}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-800 dark:text-gray-200">
                  Feeling {moodInfo?.label?.toLowerCase() || 'okay'} today
                </p>
                {todayReflection.wins.length > 0 && (
                  <p className="text-xs text-gray-400 dark:text-gray-500 truncate">
                    {todayReflection.wins.length} win{todayReflection.wins.length > 1 ? 's' : ''} logged
                  </p>
                )}
              </div>
              <span className="text-xs text-brand-500 font-medium">Edit</span>
            </div>
          </Card>
        </motion.div>
        <DailyReflectionModal
          open={showModal}
          onClose={() => setShowModal(false)}
          initialMood={initialMood}
        />
      </>
    )
  }

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card padding="md" className="bg-gradient-to-r from-brand-50 to-violet-50 dark:from-brand-900/10 dark:to-violet-900/10 border-brand-100 dark:border-brand-800/30">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-brand-600 dark:text-brand-400" />
            <p className="text-sm font-medium text-gray-800 dark:text-gray-200">How are you feeling today?</p>
          </div>
          <MoodSelector value={null} onChange={handleMoodTap} size="sm" />
        </Card>
      </motion.div>
      <DailyReflectionModal
        open={showModal}
        onClose={() => setShowModal(false)}
        initialMood={initialMood}
      />
    </>
  )
}

export { ReflectionPrompt }
