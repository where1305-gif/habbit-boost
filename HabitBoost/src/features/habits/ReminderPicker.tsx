import { useState } from 'react'
import { Plus, Trash2, Bell } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { cn } from '../../lib/cn'
import type { HabitReminder } from '../../types'

interface ReminderPickerProps {
  value: HabitReminder[]
  onChange: (reminders: HabitReminder[]) => void
}

const DAY_LABELS = ['S', 'M', 'T', 'W', 'T', 'F', 'S']

function ReminderPicker({ value, onChange }: ReminderPickerProps) {
  const [collapsed, setCollapsed] = useState(value.length === 0)

  function addReminder() {
    const newReminder: HabitReminder = {
      id: crypto.randomUUID(),
      time: '09:00',
      days: [],
      enabled: true,
      persistent: false,
    }
    onChange([...value, newReminder])
    setCollapsed(false)
  }

  function updateReminder(id: string, patch: Partial<HabitReminder>) {
    onChange(value.map((r) => (r.id === id ? { ...r, ...patch } : r)))
  }

  function removeReminder(id: string) {
    const next = value.filter((r) => r.id !== id)
    onChange(next)
    if (next.length === 0) setCollapsed(true)
  }

  function toggleDay(reminderId: string, day: number) {
    const reminder = value.find((r) => r.id === reminderId)
    if (!reminder) return
    const days = reminder.days.includes(day)
      ? reminder.days.filter((d) => d !== day)
      : [...reminder.days, day].sort()
    updateReminder(reminderId, { days })
  }

  if (collapsed) {
    return (
      <button
        type="button"
        onClick={addReminder}
        className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
      >
        <Bell className="w-4 h-4" />
        Add reminder
      </button>
    )
  }

  return (
    <div className="space-y-3">
      {value.map((reminder) => (
        <div key={reminder.id} className="bg-gray-50 dark:bg-slate-800/50 rounded-xl p-3 space-y-2.5">
          <div className="flex items-center gap-2">
            <input
              type="time"
              value={reminder.time}
              onChange={(e) => updateReminder(reminder.id, { time: e.target.value })}
              className="flex-1 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg px-3 py-1.5 text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none"
            />
            <button
              type="button"
              onClick={() => removeReminder(reminder.id)}
              className="p-1.5 text-gray-400 hover:text-red-500 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          <div className="flex gap-1">
            {DAY_LABELS.map((label, i) => (
              <button
                key={i}
                type="button"
                onClick={() => toggleDay(reminder.id, i)}
                className={cn(
                  'w-7 h-7 rounded-lg text-xs font-medium transition-all',
                  reminder.days.includes(i)
                    ? 'bg-brand-600 text-white'
                    : 'bg-white dark:bg-slate-800 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 border border-gray-200 dark:border-slate-700',
                )}
              >
                {label}
              </button>
            ))}
            <span className="text-[10px] text-gray-400 self-center ml-1">
              {reminder.days.length === 0 ? 'Every day' : ''}
            </span>
          </div>

          <label className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 cursor-pointer">
            <input
              type="checkbox"
              checked={reminder.persistent}
              onChange={(e) => updateReminder(reminder.id, { persistent: e.target.checked })}
              className="rounded border-gray-300 text-brand-600 focus:ring-brand-500"
            />
            Repeat until completed
          </label>
        </div>
      ))}

      <Button type="button" variant="ghost" size="sm" onClick={addReminder}>
        <Plus className="w-4 h-4" /> Add another
      </Button>
    </div>
  )
}

export { ReminderPicker }
