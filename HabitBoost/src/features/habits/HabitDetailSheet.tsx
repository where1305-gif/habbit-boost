import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { Pause, Play, Archive, Trash2, Pencil, Flame, CheckCircle2, Calendar } from 'lucide-react'
import { toast } from 'sonner'
import { Modal } from '../../components/ui/Modal'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { cn } from '../../lib/cn'
import { TAG_COLORS, HABIT_TYPES } from '../../lib/constants'
import { useHabitStore } from '../../stores/habitStore'
import { logError } from '../../lib/logger'
import { getLast30Days } from '../../lib/dateUtils'
import type { Habit } from '../../types'

interface HabitDetailSheetProps {
  habit: Habit | null
  open: boolean
  onClose: () => void
  onEdit: (habit: Habit) => void
}

function HabitDetailSheet({ habit, open, onClose, onEdit }: HabitDetailSheetProps) {
  const completions = useHabitStore((s) => s.completions)
  const pauseHabit = useHabitStore((s) => s.pauseHabit)
  const resumeHabit = useHabitStore((s) => s.resumeHabit)
  const archiveHabit = useHabitStore((s) => s.archiveHabit)
  const deleteHabit = useHabitStore((s) => s.deleteHabit)

  const stats = useMemo(() => {
    if (!habit) return { total: 0, streak: 0, rate: 0, last30: [] as boolean[] }
    const habitCompletions = completions.filter((c) => c.habitId === habit.id && c.completed)
    const days = getLast30Days()
    const completedDates = new Set(habitCompletions.map((c) => c.date))
    const last30 = days.map((d) => completedDates.has(d))

    let streak = 0
    for (let i = last30.length - 1; i >= 0; i--) {
      if (last30[i]) streak++
      else break
    }

    const rate = days.length > 0 ? Math.round((last30.filter(Boolean).length / days.length) * 100) : 0

    return { total: habitCompletions.length, streak, rate, last30 }
  }, [habit, completions])

  if (!habit) return null

  const typeInfo = HABIT_TYPES.find((t) => t.value === (habit.habitType || 'boolean'))
  const isPaused = habit.status === 'paused'

  async function handlePauseToggle() {
    try {
      if (isPaused) {
        await resumeHabit(habit!.id)
        toast.success('Habit resumed')
      } else {
        await pauseHabit(habit!.id)
        toast.success('Habit paused')
      }
      onClose()
    } catch (err) {
      logError(err, { action: isPaused ? 'resume_habit' : 'pause_habit', feature: 'habits', extra: { habitId: habit?.id } })
      toast.error('Failed to update habit')
    }
  }

  async function handleArchive() {
    try {
      await archiveHabit(habit!.id)
      toast.success('Habit archived')
      onClose()
    } catch (err) {
      logError(err, { action: 'archive_habit', feature: 'habits', extra: { habitId: habit?.id } })
      toast.error('Failed to archive')
    }
  }

  async function handleDelete() {
    try {
      await deleteHabit(habit!.id)
      toast.success('Habit deleted')
      onClose()
    } catch (err) {
      logError(err, { action: 'delete_habit_detail', feature: 'habits', extra: { habitId: habit?.id } })
      toast.error('Failed to delete')
    }
  }

  return (
    <Modal open={open} onClose={onClose} title={habit.title} size="md">
      <div className="space-y-5">
        {/* Type + Category row */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-2xl">{habit.icon || typeInfo?.icon}</span>
          <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-400">
            {typeInfo?.label}
          </span>
          {habit.tags?.map((tag) => (
            <span
              key={tag}
              className={cn(
                'text-[10px] px-2 py-0.5 rounded-full border font-medium',
                TAG_COLORS[tag] || 'bg-gray-100 text-gray-600 border-gray-200 dark:bg-slate-800 dark:text-gray-400 dark:border-slate-700',
              )}
            >
              {tag}
            </span>
          ))}
        </div>

        {habit.description && (
          <p className="text-sm text-gray-500 dark:text-gray-400">{habit.description}</p>
        )}

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { icon: CheckCircle2, label: 'Completions', value: stats.total, color: 'text-brand-600 dark:text-brand-400' },
            { icon: Flame, label: 'Streak', value: `${stats.streak}d`, color: 'text-amber-500' },
            { icon: Calendar, label: 'Rate (30d)', value: `${stats.rate}%`, color: 'text-violet-500' },
          ].map((s) => (
            <Card key={s.label} padding="sm" className="text-center">
              <s.icon className={`w-4 h-4 ${s.color} mx-auto mb-1`} />
              <p className={`text-lg font-bold ${s.color}`}>{s.value}</p>
              <p className="text-[10px] text-gray-400">{s.label}</p>
            </Card>
          ))}
        </div>

        {/* Mini heatmap (last 30 days) */}
        <div>
          <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">Last 30 days</p>
          <div className="flex gap-0.5 flex-wrap">
            {stats.last30.map((done, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: i * 0.01 }}
                className={cn(
                  'w-3.5 h-3.5 rounded-sm',
                  done ? 'bg-brand-500' : 'bg-gray-100 dark:bg-slate-800',
                )}
              />
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-100 dark:border-slate-800">
          <Button variant="secondary" size="sm" onClick={() => { onClose(); setTimeout(() => onEdit(habit), 200) }}>
            <Pencil className="w-3.5 h-3.5" /> Edit
          </Button>
          <Button variant="secondary" size="sm" onClick={handlePauseToggle}>
            {isPaused ? <><Play className="w-3.5 h-3.5" /> Resume</> : <><Pause className="w-3.5 h-3.5" /> Pause</>}
          </Button>
          <Button variant="secondary" size="sm" onClick={handleArchive}>
            <Archive className="w-3.5 h-3.5" /> Archive
          </Button>
          <Button variant="danger" size="sm" onClick={handleDelete}>
            <Trash2 className="w-3.5 h-3.5" /> Delete
          </Button>
        </div>
      </div>
    </Modal>
  )
}

export { HabitDetailSheet }
