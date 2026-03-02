import { initializeApp, getApps, getApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY ?? 'AIzaSyA1fljWy_sD_--nBppm6qEa7YWiFhDHxYs',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN ?? 'myhabbit-36e20.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID ?? 'myhabbit-36e20',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET ?? 'myhabbit-36e20.appspot.com',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID ?? '76610279248',
  appId: import.meta.env.VITE_FIREBASE_APP_ID ?? '1:76610279248:web:cc2302c2998380be76fe55',
}

export const firebaseApp = getApps().length ? getApp() : initializeApp(firebaseConfig)
export const auth = getAuth(firebaseApp)
export const db = getFirestore(firebaseApp)
