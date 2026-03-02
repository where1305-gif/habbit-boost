import { useState, useEffect } from 'react'
import { toast } from 'sonner'
import { Modal } from '../../components/ui/Modal'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { cn } from '../../lib/cn'
import { logError, withSubmitTimeoutLog } from '../../lib/logger'
import { HABIT_TYPES, DIFFICULTY_OPTIONS, TIME_OF_DAY_OPTIONS, CATEGORIES } from '../../lib/constants'
import { useHabitStore } from '../../stores/habitStore'
import { IconPicker } from './IconPicker'
import { ColorPicker } from './ColorPicker'
import { ReminderPicker } from './ReminderPicker'
import type { Habit, HabitType, FrequencyType, DifficultyLevel, TimeOfDay, HabitReminder } from '../../types'

const FREQUENCY_OPTIONS: { value: FrequencyType; label: string }[] = [
  { value: 'daily', label: 'Daily' },
  { value: 'weekly', label: 'Weekdays' },
  { value: 'monthly', label: 'Monthly' },
  { value: 'custom', label: 'Custom' },
]

const WEEKDAY_LABELS = ['S', 'M', 'T', 'W', 'T', 'F', 'S']

interface HabitFormProps {
  open: boolean
  onClose: () => void
  userId: string
  habit?: Habit
}

function HabitForm({ open, onClose, userId, habit }: HabitFormProps) {
  const addHabit = useHabitStore((s) => s.addHabit)
  const updateHabit = useHabitStore((s) => s.updateHabit)
  const isEditing = !!habit

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [habitType, setHabitType] = useState<HabitType>('boolean')
  const [frequencyType, setFrequencyType] = useState<FrequencyType>('daily')
  const [daysOfWeek, setDaysOfWeek] = useState<number[]>([0, 1, 2, 3, 4, 5, 6])
  const [monthDays, setMonthDays] = useState<number[]>([1])
  const [customIntervalDays, setCustomIntervalDays] = useState(2)
  const [goal, setGoal] = useState(1)
  const [targetQuantity, setTargetQuantity] = useState(8)
  const [targetUnit, setTargetUnit] = useState('glasses')
  const [targetDuration, setTargetDuration] = useState(600)
  const [icon, setIcon] = useState('🎯')
  const [color, setColor] = useState('#0D9488')
  const [tags, setTags] = useState<string[]>([])
  const [priority, setPriority] = useState<'must-do' | 'should-do' | 'bonus'>('should-do')
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('easy')
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>('anytime')
  const [reminders, setReminders] = useState<HabitReminder[]>([])
  const [startDate, setStartDate] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showAdvanced, setShowAdvanced] = useState(false)

  useEffect(() => {
    if (habit) {
      setTitle(habit.title)
      setDescription(habit.description || '')
      setHabitType(habit.habitType || 'boolean')
      setFrequencyType(habit.frequencyType)
      setDaysOfWeek(habit.daysOfWeek || [0, 1, 2, 3, 4, 5, 6])
      setMonthDays(habit.monthDays || [1])
      setCustomIntervalDays(habit.customIntervalDays || 2)
      setGoal(habit.goal)
      setTargetQuantity(habit.targetQuantity || 8)
      setTargetUnit(habit.targetUnit || 'glasses')
      setTargetDuration(habit.targetDuration || 600)
      setIcon(habit.icon || '🎯')
      setColor(habit.color || '#0D9488')
      setTags(habit.tags || [])
      setPriority(habit.priority || 'should-do')
      setDifficulty(habit.difficulty || 'easy')
      setTimeOfDay(habit.timeOfDay || 'anytime')
      setReminders(habit.reminders || [])
      setStartDate(habit.startDate || '')
      setShowAdvanced(true)
    } else {
      setTitle('')
      setDescription('')
      setHabitType('boolean')
      setFrequencyType('daily')
      setDaysOfWeek([0, 1, 2, 3, 4, 5, 6])
      setMonthDays([1])
      setCustomIntervalDays(2)
      setGoal(1)
      setTargetQuantity(8)
      setTargetUnit('glasses')
      setTargetDuration(600)
      setIcon('🎯')
      setColor('#0D9488')
      setTags([])
      setPriority('should-do')
      setDifficulty('easy')
      setTimeOfDay('anytime')
      setReminders([])
      setStartDate('')
      setShowAdvanced(false)
    }
  }, [habit, open])

  function toggleTag(tag: string) {
    setTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]))
  }

  function toggleWeekday(day: number) {
    setDaysOfWeek((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day].sort(),
    )
  }

  function toggleMonthDay(day: number) {
    setMonthDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day].sort(),
    )
  }

  async function handleSubmit() {
    const trimmed = title.trim()
    if (!trimmed) {
      toast.error('Habit name is required')
      return
    }
    if (!userId) {
      toast.error('You must be signed in to create a habit')
      return
    }
    if (frequencyType === 'weekly' && daysOfWeek.length === 0) {
      toast.error('Select at least one day of the week')
      return
    }
    if (frequencyType === 'monthly' && monthDays.length === 0) {
      toast.error('Select at least one day of the month')
      return
    }
    if (isSubmitting) return
    setIsSubmitting(true)

    const data: Partial<Habit> = {
      title: trimmed,
      description: description.trim(),
      habitType,
      frequencyType,
      daysOfWeek: frequencyType === 'daily' ? [0, 1, 2, 3, 4, 5, 6] : daysOfWeek,
      goal: habitType === 'boolean' || habitType === 'negative' ? 1 : goal,
      goalUnit: habitType === 'timer' ? 'minutes' : 'times',
      icon,
      color,
      category: tags[0] || '',
      tags,
      priority,
      difficulty,
      timeOfDay,
      reminders,
    }

    if (frequencyType === 'monthly') data.monthDays = monthDays
    if (frequencyType === 'custom') data.customIntervalDays = customIntervalDays
    if (habitType === 'quantity') {
      data.targetQuantity = targetQuantity
      data.targetUnit = targetUnit
    }
    if (habitType === 'timer') data.targetDuration = targetDuration
    if (startDate) data.startDate = startDate

    try {
      if (isEditing && habit) {
        await withSubmitTimeoutLog(updateHabit(habit.id, data), 'habit_update', 'habits')
        toast.success('Habit updated')
      } else {
        await withSubmitTimeoutLog(addHabit(userId, data), 'habit_save', 'habits')
        toast.success('Habit created!')
      }
      onClose()
    } catch (err) {
      logError(err, { action: 'habit_save', feature: 'habits', userId, extra: { isEdit: isEditing } })
      const msg = err instanceof Error ? err.message : ''
      if (msg.includes('permission') || msg.includes('PERMISSION_DENIED')) {
        toast.error('Permission denied while saving habit')
      } else if (msg.includes('not-found')) {
        toast.error('Could not find your account. Try signing in again.')
      } else if (msg.includes('unavailable') || msg.includes('network')) {
        toast.error('Could not save habit. Check your connection and try again.')
      } else {
        toast.error('Failed to save habit. Please try again.')
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Modal open={open} onClose={onClose} title={isEditing ? 'Edit Habit' : 'New Habit'} size="lg">
      <div className="space-y-5">
        {/* Section 1: Basics */}
        <div className="space-y-3">
          <Input
            label="What habit?"
            placeholder="e.g., Read 20 minutes, Gym workout..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            autoFocus
          />
          <Input
            label="Description (optional)"
            placeholder="Add a note or reminder..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        {/* Section 2: Habit Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Habit type</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {HABIT_TYPES.map((ht) => (
              <button
                key={ht.value}
                type="button"
                onClick={() => setHabitType(ht.value)}
                className={cn(
                  'flex flex-col items-center gap-1 p-3 rounded-xl border-2 transition-all text-center',
                  habitType === ht.value
                    ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20 dark:border-brand-400'
                    : 'border-gray-100 dark:border-slate-700 hover:border-gray-200 dark:hover:border-slate-600',
                )}
              >
                <span className="text-xl">{ht.icon}</span>
                <span className="text-xs font-medium text-gray-700 dark:text-gray-300">{ht.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Section 3: Goal (type-specific) */}
        {habitType === 'quantity' && (
          <div className="bg-gray-50 dark:bg-slate-800/50 rounded-xl p-4 space-y-3">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Quantity goal</label>
            <div className="flex items-center gap-3">
              <input
                type="number"
                min={1}
                max={999}
                value={targetQuantity}
                onChange={(e) => setTargetQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-20 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg px-3 py-2 text-center text-lg font-bold text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none"
              />
              <input
                type="text"
                value={targetUnit}
                onChange={(e) => setTargetUnit(e.target.value)}
                placeholder="unit (glasses, pages...)"
                className="flex-1 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none"
              />
            </div>
          </div>
        )}

        {habitType === 'timer' && (
          <div className="bg-gray-50 dark:bg-slate-800/50 rounded-xl p-4 space-y-3">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Duration goal</label>
            <div className="flex items-center gap-3">
              <input
                type="number"
                min={1}
                max={180}
                value={Math.floor(targetDuration / 60)}
                onChange={(e) => setTargetDuration(Math.max(60, (parseInt(e.target.value) || 1) * 60))}
                className="w-20 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg px-3 py-2 text-center text-lg font-bold text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none"
              />
              <span className="text-sm text-gray-500 dark:text-gray-400">minutes</span>
            </div>
          </div>
        )}

        {habitType === 'negative' && (
          <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-800/30 rounded-xl p-4">
            <p className="text-sm text-amber-700 dark:text-amber-300">
              Track days you successfully <strong>avoid</strong> this behavior. You'll mark each day you stay clean.
            </p>
          </div>
        )}

        {/* Section 4: Frequency */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">How often?</label>
          <div className="flex gap-2">
            {FREQUENCY_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setFrequencyType(opt.value)}
                className={cn(
                  'flex-1 py-2.5 rounded-xl text-sm font-medium transition-all',
                  frequencyType === opt.value
                    ? 'bg-brand-600 text-white shadow-sm'
                    : 'bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-slate-700',
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {frequencyType === 'weekly' && (
            <div className="flex gap-1.5 mt-3">
              {WEEKDAY_LABELS.map((label, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => toggleWeekday(i)}
                  className={cn(
                    'w-9 h-9 rounded-lg text-xs font-medium transition-all',
                    daysOfWeek.includes(i)
                      ? 'bg-brand-600 text-white'
                      : 'bg-gray-100 dark:bg-slate-800 text-gray-400 hover:bg-gray-200 dark:hover:bg-slate-700',
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          )}

          {frequencyType === 'monthly' && (
            <div className="mt-3 space-y-2">
              <p className="text-xs text-gray-500 dark:text-gray-400">Select days of the month</p>
              <div className="flex flex-wrap gap-1">
                {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
                  <button
                    key={day}
                    type="button"
                    onClick={() => toggleMonthDay(day)}
                    className={cn(
                      'w-8 h-8 rounded-lg text-xs font-medium transition-all',
                      monthDays.includes(day)
                        ? 'bg-brand-600 text-white'
                        : 'bg-gray-100 dark:bg-slate-800 text-gray-400 hover:bg-gray-200 dark:hover:bg-slate-700',
                    )}
                  >
                    {day}
                  </button>
                ))}
              </div>
            </div>
          )}

          {frequencyType === 'custom' && (
            <div className="flex items-center gap-2 mt-3">
              <span className="text-sm text-gray-500 dark:text-gray-400">Every</span>
              <input
                type="number"
                min={2}
                max={90}
                value={customIntervalDays}
                onChange={(e) => setCustomIntervalDays(Math.max(2, parseInt(e.target.value) || 2))}
                className="w-16 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg px-3 py-1.5 text-center text-sm font-bold text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none"
              />
              <span className="text-sm text-gray-500 dark:text-gray-400">days</span>
            </div>
          )}
        </div>

        {/* Section 5: Icon + Color */}
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Icon</label>
            <IconPicker value={icon} onChange={setIcon} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Color</label>
            <ColorPicker value={color} onChange={setColor} />
          </div>
        </div>

        {/* Section 6: Category */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Category</label>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => toggleTag(cat)}
                className={cn(
                  'px-3.5 py-2 rounded-xl text-sm font-medium transition-all',
                  tags.includes(cat)
                    ? 'bg-brand-600 text-white shadow-sm'
                    : 'bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-slate-700',
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Section 7: Advanced */}
        <button
          type="button"
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="text-sm text-brand-600 dark:text-brand-400 hover:underline"
        >
          {showAdvanced ? 'Hide advanced options' : 'Show advanced options'}
        </button>

        {showAdvanced && (
          <div className="space-y-4 pt-1">
            {/* Priority */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Priority</label>
              <div className="flex gap-2">
                {(['must-do', 'should-do', 'bonus'] as const).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPriority(p)}
                    className={cn(
                      'flex-1 py-2 rounded-xl text-sm font-medium capitalize transition-all',
                      priority === p
                        ? 'bg-brand-600 text-white shadow-sm'
                        : 'bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-slate-700',
                    )}
                  >
                    {p.replace('-', ' ')}
                  </button>
                ))}
              </div>
            </div>

            {/* Difficulty */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Difficulty</label>
              <div className="flex gap-2">
                {DIFFICULTY_OPTIONS.map((d) => (
                  <button
                    key={d.value}
                    type="button"
                    onClick={() => setDifficulty(d.value)}
                    className={cn(
                      'flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-sm font-medium transition-all',
                      difficulty === d.value
                        ? 'bg-brand-600 text-white shadow-sm'
                        : 'bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-slate-700',
                    )}
                  >
                    {d.icon} {d.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Time of Day */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Best time</label>
              <div className="flex gap-2">
                {TIME_OF_DAY_OPTIONS.map((t) => (
                  <button
                    key={t.value}
                    type="button"
                    onClick={() => setTimeOfDay(t.value)}
                    className={cn(
                      'flex-1 flex items-center justify-center gap-1 py-2 rounded-xl text-xs font-medium transition-all',
                      timeOfDay === t.value
                        ? 'bg-brand-600 text-white shadow-sm'
                        : 'bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-slate-700',
                    )}
                  >
                    {t.icon} {t.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Reminders */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Reminders</label>
              <ReminderPicker value={reminders} onChange={setReminders} />
            </div>

            {/* Start Date */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Start date (optional)</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none w-full"
              />
            </div>
          </div>
        )}
      </div>

      <div className="flex gap-3 mt-6 pt-4 border-t border-gray-100 dark:border-slate-800 sticky bottom-0 bg-white dark:bg-slate-900 -mx-1 px-1 pb-1">
        <Button variant="secondary" className="flex-1 min-h-[44px]" onClick={onClose}>
          Cancel
        </Button>
        <Button
          className="flex-1 min-h-[44px]"
          onClick={handleSubmit}
          disabled={!title.trim()}
          isLoading={isSubmitting}
        >
          {isEditing ? 'Save Changes' : 'Create Habit'}
        </Button>
      </div>
    </Modal>
  )
}

export { HabitForm }
