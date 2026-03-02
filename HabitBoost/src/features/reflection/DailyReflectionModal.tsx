import { useState, useEffect, useRef } from 'react'
import { toast } from 'sonner'
import { Plus, X } from 'lucide-react'
import { Modal } from '../../components/ui/Modal'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { MoodSelector } from './MoodSelector'
import { useReflectionStore } from '../../stores/reflectionStore'
import { useAuthStore } from '../../stores/authStore'
import { logError } from '../../lib/logger'
import type { MoodScore } from '../../types'

interface DailyReflectionModalProps {
  open: boolean
  onClose: () => void
  initialMood?: MoodScore | null
}

function DailyReflectionModal({ open, onClose, initialMood }: DailyReflectionModalProps) {
  const user = useAuthStore((s) => s.user)
  const saveReflection = useReflectionStore((s) => s.saveReflection)
  const getTodayReflection = useReflectionStore((s) => s.getTodayReflection)
  const getTodayRef = useRef(getTodayReflection)
  getTodayRef.current = getTodayReflection

  const [mood, setMood] = useState<MoodScore | null>(null)
  const [note, setNote] = useState('')
  const [wins, setWins] = useState<string[]>([])
  const [winInput, setWinInput] = useState('')
  const [gratitude, setGratitude] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (open) {
      const existing = getTodayRef.current()
      if (existing) {
        setMood(existing.mood)
        setNote(existing.note)
        setWins(existing.wins || [])
        setGratitude(existing.gratitude || '')
      } else {
        setMood(initialMood ?? null)
        setNote('')
        setWins([])
        setWinInput('')
        setGratitude('')
      }
    }
  }, [open, initialMood])

  function addWin() {
    if (winInput.trim() && wins.length < 5) {
      setWins([...wins, winInput.trim()])
      setWinInput('')
    }
  }

  function removeWin(index: number) {
    setWins(wins.filter((_, i) => i !== index))
  }

  async function handleSave() {
    if (!user || !mood || isSubmitting) return
    setIsSubmitting(true)
    try {
      await saveReflection(user.uid, { mood, note, wins, gratitude })
      toast.success('Reflection saved')
      onClose()
    } catch (err) {
      logError(err, { action: 'save_reflection', feature: 'reflection', userId: user?.uid })
      toast.error('Failed to save reflection')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Modal open={open} onClose={onClose} title="Daily Reflection" size="md">
      <div className="space-y-5">
        <div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 text-center">How are you feeling today?</p>
          <MoodSelector value={mood} onChange={setMood} />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            What went well today?
          </label>
          <div className="space-y-2">
            {wins.map((win, i) => (
              <div key={i} className="flex items-center gap-2 bg-brand-50 dark:bg-brand-900/10 rounded-lg px-3 py-2">
                <span className="text-sm text-brand-700 dark:text-brand-300 flex-1">{win}</span>
                <button onClick={() => removeWin(i)} className="text-gray-400 hover:text-gray-600">
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
            {wins.length < 5 && (
              <div className="flex gap-2">
                <Input
                  placeholder="A small win..."
                  value={winInput}
                  onChange={(e) => setWinInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addWin() } }}
                />
                <Button variant="ghost" size="sm" onClick={addWin} disabled={!winInput.trim()}>
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            )}
          </div>
        </div>

        <Input
          label="Gratitude (optional)"
          placeholder="What are you grateful for?"
          value={gratitude}
          onChange={(e) => setGratitude(e.target.value)}
        />

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Notes (optional)
          </label>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Any thoughts, feelings, or plans..."
            rows={3}
            className="w-full bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none resize-none"
          />
        </div>
      </div>

      <div className="flex gap-3 mt-6 pt-4 border-t border-gray-100 dark:border-slate-800">
        <Button variant="secondary" className="flex-1" onClick={onClose}>
          Cancel
        </Button>
        <Button className="flex-1" onClick={handleSave} disabled={!mood} isLoading={isSubmitting}>
          Save Reflection
        </Button>
      </div>
    </Modal>
  )
}

export { DailyReflectionModal }
