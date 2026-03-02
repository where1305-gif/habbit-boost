import { toast } from 'sonner'
import type { Habit, HabitCompletion } from '../types'
import { todayStr } from './dateUtils'

let scheduledTimers: ReturnType<typeof setTimeout>[] = []

export function isNotificationSupported(): boolean {
  return typeof window !== 'undefined' && 'Notification' in window
}

export async function requestNotificationPermission(): Promise<boolean> {
  if (!isNotificationSupported()) return false
  if (Notification.permission === 'granted') return true
  if (Notification.permission === 'denied') return false
  const result = await Notification.requestPermission()
  return result === 'granted'
}

export function getNotificationPermission(): NotificationPermission | 'unsupported' {
  if (!isNotificationSupported()) return 'unsupported'
  return Notification.permission
}

function showNotification(title: string, body: string) {
  if (isNotificationSupported() && Notification.permission === 'granted') {
    try {
      new Notification(title, {
        body,
        icon: '/icons/icon-192.png',
        badge: '/icons/icon-192.png',
        tag: 'habitboost-reminder',
      })
    } catch {
      toast.info(`${title}: ${body}`, { duration: 8000 })
    }
  } else {
    toast.info(`${title}: ${body}`, { duration: 8000 })
  }
}

function getNextOccurrenceMs(timeStr: string): number {
  const [hours, minutes] = timeStr.split(':').map(Number)
  const now = new Date()
  const target = new Date()
  target.setHours(hours, minutes, 0, 0)

  if (target <= now) {
    return -1
  }
  return target.getTime() - now.getTime()
}

export function scheduleReminders(
  habits: Habit[],
  completions: HabitCompletion[],
) {
  clearScheduledReminders()

  const today = todayStr()
  const todayDow = new Date().getDay()
  const completedHabitIds = new Set(
    completions.filter((c) => c.date === today && c.completed).map((c) => c.habitId),
  )

  for (const habit of habits) {
    if (!habit.reminders || habit.reminders.length === 0) continue

    for (const reminder of habit.reminders) {
      if (!reminder.enabled) continue

      const appliesToday =
        reminder.days.length === 0 || reminder.days.includes(todayDow)
      if (!appliesToday) continue

      if (completedHabitIds.has(habit.id) && !reminder.persistent) continue

      const delayMs = getNextOccurrenceMs(reminder.time)
      if (delayMs < 0) continue

      const timer = setTimeout(() => {
        if (completedHabitIds.has(habit.id)) return
        showNotification(
          'HabitBoost Reminder',
          `Time for: ${habit.title}`,
        )
      }, delayMs)

      scheduledTimers.push(timer)
    }
  }
}

export function checkMissedReminders(
  habits: Habit[],
  completions: HabitCompletion[],
) {
  const today = todayStr()
  const completedIds = new Set(
    completions.filter((c) => c.date === today && c.completed).map((c) => c.habitId),
  )

  const now = new Date()
  const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`

  const missed: Habit[] = []
  for (const habit of habits) {
    if (completedIds.has(habit.id)) continue
    if (!habit.reminders || habit.reminders.length === 0) continue

    for (const reminder of habit.reminders) {
      if (!reminder.enabled || !reminder.persistent) continue
      if (reminder.time < currentTime) {
        missed.push(habit)
        break
      }
    }
  }

  if (missed.length > 0) {
    const names = missed.slice(0, 3).map((h) => h.title).join(', ')
    const extra = missed.length > 3 ? ` and ${missed.length - 3} more` : ''
    showNotification('Habits waiting', `${names}${extra}`)
  }
}

export function clearScheduledReminders() {
  for (const t of scheduledTimers) clearTimeout(t)
  scheduledTimers = []
}
