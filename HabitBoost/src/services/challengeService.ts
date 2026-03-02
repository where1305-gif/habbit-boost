import type { Challenge, ChallengeDuration } from '../types'
import { addDoc, collection, doc, onSnapshot, query, serverTimestamp, updateDoc, where } from 'firebase/firestore'
import { db } from '../lib/firebase'
import { logError, logFirestoreError } from '../lib/logger'
import { addDaysToDateStr, todayStr } from '../lib/dateUtils'

export type ChallengesListener = (challenges: Challenge[]) => void

export function subscribeToChallenges(userId: string, onData: ChallengesListener): () => void {
  const q = query(collection(db, 'challenges'), where('userId', '==', userId))
  return onSnapshot(
    q,
    (snapshot) => {
      const challenges = snapshot.docs.map((d) => ({ id: d.id, ...(d.data() as object) } as Challenge))
      onData(challenges)
    },
    (err) => {
      logError(err, { feature: 'challenges', action: 'subscribe_challenges', userId })
      onData([])
    },
  )
}

export async function createChallenge(params: {
  userId: string
  title: string
  description: string
  habitIds: string[]
  duration: ChallengeDuration
}): Promise<void> {
  const start = todayStr()
  const end = addDaysToDateStr(start, params.duration)
  const payload = {
    userId: params.userId,
    title: params.title,
    description: params.description,
    habitIds: params.habitIds,
    duration: params.duration,
    startDate: start,
    endDate: end,
    status: 'active',
    completedDays: 0,
    createdAt: serverTimestamp(),
  }
  try {
    await addDoc(collection(db, 'challenges'), payload)
  } catch (err) {
    logFirestoreError(err, { path: 'challenges', action: 'create_challenge', userId: params.userId })
    throw err
  }
}

export async function updateChallenge(challengeId: string, patch: Record<string, unknown>): Promise<void> {
  await updateDoc(doc(db, 'challenges', challengeId), patch)
}

