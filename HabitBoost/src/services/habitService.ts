import type { Habit } from '../types'
import { addDoc, collection, deleteDoc, deleteField, doc, onSnapshot, query, serverTimestamp, updateDoc, where } from 'firebase/firestore'
import { db } from '../lib/firebase'
import { logError, logFirestoreError } from '../lib/logger'

export type HabitsListener = (habits: Habit[]) => void

export function subscribeToActiveHabits(userId: string, onData: HabitsListener): () => void {
  const q = query(collection(db, 'habits'), where('userId', '==', userId), where('isActive', '==', true))
  return onSnapshot(
    q,
    (snapshot) => {
      const habits = snapshot.docs.map((d) => ({ id: d.id, ...(d.data() as object) } as Habit))
      onData(habits)
    },
    (err) => {
      logError(err, { feature: 'habits', action: 'subscribe_habits', userId })
      onData([])
    },
  )
}

export async function createHabit(userId: string, data: Partial<Habit>): Promise<void> {
  const payload: Record<string, unknown> = {
    userId,
    title: data.title?.trim() || '',
    description: data.description?.trim() || '',
    icon: data.icon || '🎯',
    color: data.color || '#0D9488',
    habitType: data.habitType || 'boolean',
    frequencyType: data.frequencyType || 'daily',
    daysOfWeek:
      data.daysOfWeek ??
      (data.frequencyType === 'daily' ? [0, 1, 2, 3, 4, 5, 6] : [1, 2, 3, 4, 5]),
    goal: data.goal || 1,
    goalUnit: data.goalUnit || 'times',
    category: data.category || '',
    tags: data.tags || [],
    priority: data.priority || 'should-do',
    status: 'active',
    isActive: true,
    reminders: data.reminders ?? [],
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  }

  if (data.monthDays != null) payload.monthDays = data.monthDays
  if (data.customIntervalDays != null) payload.customIntervalDays = data.customIntervalDays
  if (data.targetQuantity != null) payload.targetQuantity = data.targetQuantity
  if (data.targetUnit != null) payload.targetUnit = data.targetUnit
  if (data.targetDuration != null) payload.targetDuration = data.targetDuration
  if (data.difficulty != null) payload.difficulty = data.difficulty
  if (data.timeOfDay != null) payload.timeOfDay = data.timeOfDay
  if (data.startDate != null) payload.startDate = data.startDate

  try {
    await addDoc(collection(db, 'habits'), payload)
  } catch (err) {
    logFirestoreError(err, { path: 'habits', action: 'add_habit', userId, extra: { payloadKeys: Object.keys(payload) } })
    throw err
  }
}

export async function updateHabit(habitId: string, data: Partial<Habit>): Promise<void> {
  const cleaned: Record<string, unknown> = { updatedAt: serverTimestamp() }
  for (const [k, v] of Object.entries(data)) {
    if (v !== undefined) cleaned[k] = v
  }
  await updateDoc(doc(db, 'habits', habitId), cleaned)
}

export async function pauseHabit(habitId: string): Promise<void> {
  await updateDoc(doc(db, 'habits', habitId), {
    status: 'paused',
    isActive: false,
    pausedAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })
}

export async function resumeHabit(habitId: string): Promise<void> {
  await updateDoc(doc(db, 'habits', habitId), {
    status: 'active',
    isActive: true,
    pausedAt: deleteField(),
    updatedAt: serverTimestamp(),
  })
}

export async function archiveHabit(habitId: string): Promise<void> {
  await updateDoc(doc(db, 'habits', habitId), {
    status: 'archived',
    isActive: false,
    updatedAt: serverTimestamp(),
  })
}

export async function deleteHabit(habitId: string): Promise<void> {
  await deleteDoc(doc(db, 'habits', habitId))
}

