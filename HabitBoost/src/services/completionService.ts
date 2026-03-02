import type { HabitCompletion } from '../types'
import { addDoc, collection, deleteDoc, doc, onSnapshot, query, serverTimestamp, updateDoc, where } from 'firebase/firestore'
import { db } from '../lib/firebase'
import { logError, logFirestoreError } from '../lib/logger'

export type CompletionsListener = (completions: HabitCompletion[]) => void
export type CompletionCreateInput = Omit<HabitCompletion, 'id' | 'createdAt'> & { createdAt?: unknown }

export function subscribeToCompletions(userId: string, cutoffDate: string, onData: CompletionsListener): () => void {
  const q = query(collection(db, 'completions'), where('userId', '==', userId), where('date', '>=', cutoffDate))
  return onSnapshot(
    q,
    (snapshot) => {
      const completions = snapshot.docs.map((d) => ({ id: d.id, ...(d.data() as object) } as HabitCompletion))
      onData(completions)
    },
    (err) => {
      logError(err, { feature: 'habits', action: 'subscribe_completions', userId })
      onData([])
    },
  )
}

export async function createCompletion(payload: CompletionCreateInput): Promise<void> {
  const { userId } = payload
  const { id: _discarded, ...rest } = payload as CompletionCreateInput & { id?: string }
  const toWrite: Record<string, unknown> = { ...rest, createdAt: serverTimestamp() }
  try {
    await addDoc(collection(db, 'completions'), toWrite)
  } catch (err) {
    logFirestoreError(err, { path: 'completions', action: 'create_completion', userId, extra: { habitId: payload.habitId, date: payload.date } })
    throw err
  }
}

export async function updateCompletion(completionId: string, patch: Partial<HabitCompletion>): Promise<void> {
  await updateDoc(doc(db, 'completions', completionId), patch as Record<string, unknown>)
}

export async function deleteCompletion(completionId: string, userIdForLog?: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'completions', completionId))
  } catch (err) {
    logFirestoreError(err, { path: `completions/${completionId}`, action: 'delete_completion', userId: userIdForLog })
    throw err
  }
}

