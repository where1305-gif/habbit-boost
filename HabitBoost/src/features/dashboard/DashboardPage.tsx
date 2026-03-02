import { useState, useMemo, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Plus, Target } from 'lucide-react'
import { PageContainer } from '../../components/layout/PageContainer'
import { Button } from '../../components/ui/Button'
import { EmptyState } from '../../components/feedback/EmptyState'
import { Confetti } from '../../components/feedback/Confetti'
import { SkeletonCard } from '../../components/ui/Skeleton'
import { StatsRow } from './StatsRow'
import { DailyProgress } from './DailyProgress'
import { MotivationCard } from './MotivationCard'
import { WeeklyMiniChart } from './WeeklyMiniChart'
import { HabitList } from '../habits/HabitList'
import { HabitForm } from '../habits/HabitForm'
import { ReflectionPrompt } from '../reflection/ReflectionPrompt'
import { WeeklyReviewCard } from '../reflection/WeeklyReviewCard'
import { useHabitStore } from '../../stores/habitStore'
import { useAuthStore } from '../../stores/authStore'

function DashboardPage() {
  const user = useAuthStore((s) => s.user)
  const habits = useHabitStore((s) => s.habits)
  const isLoading = useHabitStore((s) => s.isLoading)
  const getTodayHabits = useHabitStore((s) => s.getTodayHabits)
  const getHabitProgress = useHabitStore((s) => s.getHabitProgress)
  const [showAddModal, setShowAddModal] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)
  const prevCompletedRef = useRef(0)

  const todayHabits = useMemo(() => getTodayHabits(), [habits, getTodayHabits])
  const completedToday = todayHabits.filter((h) => getHabitProgress(h.id).isCompleted).length

  useEffect(() => {
    const prev = prevCompletedRef.current
    const allDone = todayHabits.length > 0 && completedToday === todayHabits.length
    if (allDone && prev < todayHabits.length && prev > 0) {
      setShowConfetti(true)
    }
    prevCompletedRef.current = completedToday
  }, [completedToday, todayHabits.length])

  return (
    <PageContainer>
      <Confetti fire={showConfetti} onComplete={() => setShowConfetti(false)} />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="space-y-6"
      >
        <StatsRow completedToday={completedToday} totalToday={todayHabits.length} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-5">
            <DailyProgress completedToday={completedToday} totalToday={todayHabits.length} />

            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Today's Habits</h2>
              <Button size="sm" onClick={() => setShowAddModal(true)}>
                <Plus className="w-4 h-4" /> Add Habit
              </Button>
            </div>

            {isLoading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => <SkeletonCard key={i} />)}
              </div>
            ) : todayHabits.length === 0 ? (
              <EmptyState
                icon={Target}
                title="No habits yet"
                description="Start building your perfect routine by adding your first habit."
                action={{ label: 'Add Your First Habit', onClick: () => setShowAddModal(true) }}
              />
            ) : (
              <HabitList habits={todayHabits} userId={user?.uid || ''} />
            )}
          </div>

          <div className="space-y-4">
            <ReflectionPrompt />
            <WeeklyReviewCard />
            <WeeklyMiniChart />
            <MotivationCard />
          </div>
        </div>
      </motion.div>

      {/* FAB for mobile - sits above bottom tab bar with safe-area offset */}
      <button
        onClick={() => setShowAddModal(true)}
        className="lg:hidden fixed z-30 w-14 h-14 bg-brand-600 text-white rounded-full shadow-xl shadow-brand-600/30 flex items-center justify-center hover:bg-brand-700 active:scale-95 transition-all right-4"
        style={{ bottom: 'calc(4.5rem + env(safe-area-inset-bottom, 0px) + 0.75rem)' }}
      >
        <Plus className="w-7 h-7" />
      </button>

      <HabitForm
        open={showAddModal}
        onClose={() => setShowAddModal(false)}
        userId={user?.uid || ''}
      />
    </PageContainer>
  )
}

export default DashboardPage
