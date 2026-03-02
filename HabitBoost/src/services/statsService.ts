import type { UserStats } from '../types'
import { doc, getDoc, increment, onSnapshot, setDoc, updateDoc } from 'firebase/firestore'
import { db } from '../lib/firebase'
import { logError, logFirestoreError } from '../lib/logger'

export type UserStatsListener = (stats: UserStats | null) => void

export function subscribeToUserStats(userId: string, onData: UserStatsListener): () => void {
  return onSnapshot(
    doc(db, 'userStats', userId),
    (snap) => {
      onData(snap.exists() ? (snap.data() as UserStats) : null)
    },
    (err) => {
      logError(err, { feature: 'gamification', action: 'subscribe_userStats', userId })
      onData(null)
    },
  )
}

export async function ensureUserStatsExists(userId: string, defaults: UserStats): Promise<void> {
  const ref = doc(db, 'userStats', userId)
  try {
    const snap = await getDoc(ref)
    if (!snap.exists()) {
      await setDoc(ref, { ...defaults, userId } as unknown as Record<string, unknown>)
    }
  } catch (err) {
    logFirestoreError(err, { path: 'userStats/' + userId, action: 'ensureStatsExist', userId })
  }
}

export async function applyCompletionReward(params: { userId: string; xpEarned: number; date: string; habitId: string }): Promise<void> {
  const { userId, xpEarned, date, habitId } = params
  try {
    await updateDoc(doc(db, 'userStats', userId), {
      xp: increment(xpEarned),
      totalCompletions: increment(1),
      lastActiveDate: date,
    })
  } catch (err) {
    logFirestoreError(err, {
      path: 'userStats/' + userId,
      action: 'update_userStats_after_completion',
      userId,
      extra: { habitId },
    })
  }
}

