import type { DailyReflection, MoodScore } from '../types'
import {
  addDoc,
  collection,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore'
import { db } from '../lib/firebase'
import { logError, logFirestoreError } from '../lib/logger'
import { todayStr } from '../lib/dateUtils'

export type ReflectionsListener = (reflections: DailyReflection[]) => void

export function subscribeToReflections(userId: string, onData: ReflectionsListener): () => void {
  const q = query(collection(db, 'reflections'), where('userId', '==', userId), orderBy('createdAt', 'desc'), limit(90))
  return onSnapshot(
    q,
    (snapshot) => {
      const reflections = snapshot.docs.map((d) => ({ id: d.id, ...(d.data() as object) } as DailyReflection))
      onData(reflections)
    },
    (err) => {
      logError(err, { feature: 'reflection', action: 'subscribe_reflections', userId })
      onData([])
    },
  )
}

export async function upsertTodayReflection(params: {
  userId: string
  existingId?: string
  data: { mood: MoodScore; note: string; wins: string[]; gratitude?: string }
}): Promise<void> {
  const today = todayStr()
  const { userId, existingId, data } = params
  try {
    if (existingId) {
      await updateDoc(doc(db, 'reflections', existingId), {
        mood: data.mood,
        note: data.note,
        wins: data.wins,
        gratitude: data.gratitude || '',
      })
    } else {
      await addDoc(collection(db, 'reflections'), {
        userId,
        date: today,
        mood: data.mood,
        note: data.note,
        wins: data.wins,
        gratitude: data.gratitude || '',
        createdAt: serverTimestamp(),
      })
    }
  } catch (err) {
    logFirestoreError(err, {
      path: existingId ? `reflections/${existingId}` : 'reflections',
      action: 'save_reflection',
      userId,
      extra: { date: today },
    })
    throw err
  }
}

