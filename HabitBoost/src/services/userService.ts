import { doc, setDoc } from 'firebase/firestore'
import { db } from '../lib/firebase'
import { logFirestoreError } from '../lib/logger'

export async function upsertUserProfile(userId: string, data: Record<string, unknown>, options?: { merge?: boolean }): Promise<void> {
  try {
    await setDoc(doc(db, 'users', userId), data, { merge: options?.merge ?? true })
  } catch (err) {
    logFirestoreError(err, { path: 'users/' + userId, action: 'upsert_user_profile', userId })
    throw err
  }
}

