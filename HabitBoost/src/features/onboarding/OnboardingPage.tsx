import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { doc, setDoc, serverTimestamp, collection, writeBatch } from 'firebase/firestore'
import { motion, AnimatePresence } from 'framer-motion'
import { toast } from 'sonner'
import { db } from '../../lib/firebase'
import { logError, logFirestoreError } from '../../lib/logger'
import { useAuthStore } from '../../stores/authStore'
import { FocusAreaStep } from './FocusAreaStep'
import { HabitSuggestionsStep } from './HabitSuggestionsStep'
import { DailyTargetStep } from './DailyTargetStep'

function OnboardingPage() {
  const navigate = useNavigate()
  const user = useAuthStore((s) => s.user)
  const [step, setStep] = useState(0)
  const [focusAreas, setFocusAreas] = useState<string[]>([])
  const [selectedHabits, setSelectedHabits] = useState<{ title: string; category: string }[]>([])
  const [dailyTarget, setDailyTarget] = useState(3)
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleComplete() {
    if (!user || isSubmitting) return
    setIsSubmitting(true)

    try {
      try {
        await setDoc(doc(db, 'users', user.uid), {
          focusAreas,
          dailyTarget,
          onboardingComplete: true,
        }, { merge: true })
      } catch (err) {
        logFirestoreError(err, { path: 'users/' + user.uid, action: 'onboarding_users', userId: user.uid })
        throw err
      }

      if (selectedHabits.length > 0) {
        try {
          const batch = writeBatch(db)
          for (const habit of selectedHabits) {
            const ref = doc(collection(db, 'habits'))
            batch.set(ref, {
            userId: user.uid,
            title: habit.title,
            description: '',
            icon: '',
            color: '#0D9488',
            habitType: 'boolean',
            frequencyType: 'daily',
            daysOfWeek: [0, 1, 2, 3, 4, 5, 6],
            goal: 1,
            goalUnit: 'times',
            category: habit.category,
            tags: [habit.category],
            priority: 'should-do',
            status: 'active',
            isActive: true,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          })
          }
          await batch.commit()
        } catch (err) {
          logFirestoreError(err, { path: 'habits', action: 'onboarding_habits_batch', userId: user.uid })
          throw err
        }
      }

      navigate('/app', { replace: true })
    } catch (err) {
      logError(err, { action: 'onboarding_complete', feature: 'onboarding', userId: user?.uid })
      toast.error("We couldn't save. Taking you to the dashboard.")
      navigate('/app', { replace: true })
    } finally {
      setIsSubmitting(false)
    }
  }

  const steps = [
    <FocusAreaStep key="focus" selected={focusAreas} onSelect={setFocusAreas} onNext={() => setStep(1)} />,
    <HabitSuggestionsStep
      key="habits"
      focusAreas={focusAreas}
      selected={selectedHabits}
      onSelect={setSelectedHabits}
      onNext={() => setStep(2)}
      onBack={() => setStep(0)}
    />,
    <DailyTargetStep
      key="target"
      value={dailyTarget}
      onChange={setDailyTarget}
      onComplete={handleComplete}
      onBack={() => setStep(1)}
      isSubmitting={isSubmitting}
    />,
  ]

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-br from-gray-50 via-white to-brand-50/30 dark:from-slate-950 dark:via-slate-900 dark:to-slate-900">
      <div className="w-full max-w-lg">
        <div className="flex items-center gap-2 mb-8 px-4">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex-1 h-1.5 rounded-full overflow-hidden bg-gray-200 dark:bg-slate-700">
              <motion.div
                className="h-full bg-gradient-to-r from-brand-500 to-brand-400 rounded-full"
                initial={{ width: '0%' }}
                animate={{ width: step >= i ? '100%' : '0%' }}
                transition={{ duration: 0.3 }}
              />
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
          >
            {steps[step]}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

export default OnboardingPage
