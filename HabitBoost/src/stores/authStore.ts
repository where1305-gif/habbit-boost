import { create } from 'zustand'
import type { User } from 'firebase/auth'
import type { UserProfile } from '../types'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { doc, getDoc } from 'firebase/firestore'
import { auth, db } from '../lib/firebase'
import { logError } from '../lib/logger'

interface AuthStore {
  user: User | null
  profile: UserProfile | null
  isLoading: boolean
  isInitialized: boolean
  setUser: (user: User | null) => void
  setProfile: (profile: UserProfile | null) => void
  signOutUser: () => Promise<void>
  initialize: () => () => void
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  profile: null,
  isLoading: true,
  isInitialized: false,

  setUser: (user) => set({ user }),
  setProfile: (profile) => set({ profile }),

  signOutUser: async () => {
    await signOut(auth)
    set({ user: null, profile: null })
  },

  initialize: () => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        set({ user, profile: null, isLoading: false, isInitialized: true })
        try {
          const profileDoc = await getDoc(doc(db, 'users', user.uid))
          if (auth.currentUser?.uid === user.uid && profileDoc.exists()) {
            set({ profile: profileDoc.data() as UserProfile })
          }
        } catch (err) {
          logError(err, { action: 'load_profile', feature: 'auth', userId: user.uid })
        }
      } else {
        set({ user: null, profile: null, isLoading: false, isInitialized: true })
      }
    })
    return unsubscribe
  },
}))
