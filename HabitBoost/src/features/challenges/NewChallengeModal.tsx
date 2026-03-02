import { useState } from 'react'
import { toast } from 'sonner'
import { Modal } from '../../components/ui/Modal'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Card } from '../../components/ui/Card'
import { cn } from '../../lib/cn'
import { todayStr, addDaysToDateStr } from '../../lib/dateUtils'
import { logError } from '../../lib/logger'
import { CHALLENGE_TEMPLATES } from '../../lib/constants'
import { useChallengeStore } from '../../stores/challengeStore'
import { useHabitStore } from '../../stores/habitStore'
import { useAuthStore } from '../../stores/authStore'
import type { ChallengeDuration, ChallengeTemplate } from '../../types'

export interface OptimisticChallengePayload {
  title: string
  description: string
  duration: ChallengeDuration
  habitIds: string[]
  startDate: string
  endDate: string
}

interface NewChallengeModalProps {
  open: boolean
  onClose: () => void
  onOptimisticStart?: (payload: OptimisticChallengePayload) => void
  onOptimisticFailed?: () => void
}

type Mode = 'pick' | 'custom'

const DURATION_OPTIONS: { value: ChallengeDuration; label: string }[] = [
  { value: 7, label: '7 days' },
  { value: 14, label: '14 days' },
  { value: 21, label: '21 days' },
  { value: 30, label: '30 days' },
]

function NewChallengeModal({ open, onClose, onOptimisticStart, onOptimisticFailed }: NewChallengeModalProps) {
  const user = useAuthStore((s) => s.user)
  const habits = useHabitStore((s) => s.habits)
  const createChallenge = useChallengeStore((s) => s.createChallenge)

  const [mode, setMode] = useState<Mode>('pick')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [duration, setDuration] = useState<ChallengeDuration>(7)
  const [selectedHabitIds, setSelectedHabitIds] = useState<string[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)

  function handlePickTemplate(template: ChallengeTemplate) {
    setTitle(template.title)
    setDescription(template.description)
    setDuration(template.duration)
    setMode('custom')
  }

  function toggleHabit(id: string) {
    setSelectedHabitIds((prev) =>
      prev.includes(id) ? prev.filter((h) => h !== id) : [...prev, id],
    )
  }

  function resetForm() {
    setMode('pick')
    setTitle('')
    setDescription('')
    setSelectedHabitIds([])
    setDuration(7)
  }

  function handleCreate() {
    if (!user || !title.trim() || isSubmitting) return
    setIsSubmitting(true)

    const payload = {
      title: title.trim(),
      description: description.trim(),
      habitIds: selectedHabitIds,
      duration,
    }
    const startDate = todayStr()
    const endDate = addDaysToDateStr(startDate, duration)

    // Optimistic: show success and close immediately; sync to Firestore in background
    onOptimisticStart?.({ ...payload, startDate, endDate })
    onClose()
    resetForm()
    toast.success('Challenge started!')
    setIsSubmitting(false)

    createChallenge(user.uid, payload).catch((err) => {
      onOptimisticFailed?.()
      logError(err, { action: 'create_challenge', feature: 'challenges', userId: user?.uid })
      const msg = err instanceof Error ? err.message : ''
      if (msg.includes('permission') || msg.includes('PERMISSION_DENIED')) {
        toast.error('Permission denied. Try signing in again.')
      } else if (msg.includes('unavailable') || msg.includes('network')) {
        toast.error('Could not save. Check your connection and try again.')
      } else {
        toast.error('Failed to create challenge. Try again.')
      }
    })
  }

  function handleClose() {
    if (isSubmitting) return
    onClose()
    resetForm()
  }

  return (
    <Modal open={open} onClose={handleClose} title="New Challenge" size="lg">
      {mode === 'pick' ? (
        <div className="space-y-4">
          <p className="text-sm text-gray-500 dark:text-gray-400">Pick a template or create your own</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[50vh] overflow-y-auto">
            {CHALLENGE_TEMPLATES.map((t) => (
              <Card
                key={t.id}
                variant="interactive"
                padding="md"
                className="cursor-pointer"
                onClick={() => handlePickTemplate(t)}
              >
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{t.icon}</span>
                  <div>
                    <p className="font-semibold text-gray-800 dark:text-gray-100 text-sm">{t.title}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{t.description}</p>
                    <p className="text-[10px] text-brand-600 dark:text-brand-400 font-medium mt-1">{t.duration} days</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="pt-2 border-t border-gray-100 dark:border-slate-800">
            <Button variant="secondary" className="w-full" onClick={() => setMode('custom')}>
              Create Custom Challenge
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-1">
          <Input label="Challenge name" value={title} onChange={(e) => setTitle(e.target.value)} autoFocus />
          <Input label="Description (optional)" value={description} onChange={(e) => setDescription(e.target.value)} />

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Duration</label>
            <div className="flex gap-2">
              {DURATION_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setDuration(opt.value)}
                  className={cn(
                    'flex-1 py-2.5 rounded-xl text-sm font-medium transition-all',
                    duration === opt.value
                      ? 'bg-brand-600 text-white shadow-sm'
                      : 'bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-400',
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {habits.length > 0 && (
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Link habits (optional)
              </label>
              <div className="space-y-1.5 max-h-[200px] overflow-y-auto">
                {habits.map((h) => (
                  <button
                    key={h.id}
                    type="button"
                    onClick={() => toggleHabit(h.id)}
                    className={cn(
                      'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all text-left',
                      selectedHabitIds.includes(h.id)
                        ? 'bg-brand-50 dark:bg-brand-900/20 border border-brand-200 dark:border-brand-700'
                        : 'bg-gray-50 dark:bg-slate-800 hover:bg-gray-100 dark:hover:bg-slate-700',
                    )}
                  >
                    <span>{h.icon || '🎯'}</span>
                    <span className="flex-1 truncate text-gray-700 dark:text-gray-300">{h.title}</span>
                    {selectedHabitIds.includes(h.id) && (
                      <span className="text-brand-600 dark:text-brand-400 text-xs font-medium">Linked</span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex gap-3 pt-4 border-t border-gray-100 dark:border-slate-800">
            <Button variant="secondary" className="flex-1" onClick={() => setMode('pick')} disabled={isSubmitting}>
              Back
            </Button>
            <Button className="flex-1" onClick={handleCreate} disabled={!title.trim()} isLoading={isSubmitting}>
              Start Challenge
            </Button>
          </div>
        </div>
      )}
    </Modal>
  )
}

export { NewChallengeModal }
