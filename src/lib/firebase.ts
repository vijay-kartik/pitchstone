import { getApp, getApps, initializeApp } from 'firebase/app'
import { getAnalytics, isSupported, type Analytics } from 'firebase/analytics'
import { getAuth, GoogleAuthProvider } from 'firebase/auth'

// Firebase web config is public by design: it identifies the project, it does not grant access.
// Access is controlled by Firebase Security Rules and API key restrictions in the console.
const firebaseConfig = {
  apiKey: 'AIzaSyAjG3iqQ2JKMNBau8fXu1BMbBnbaMZxA9U',
  authDomain: 'pitchstone-4ec32.firebaseapp.com',
  projectId: 'pitchstone-4ec32',
  storageBucket: 'pitchstone-4ec32.firebasestorage.app',
  messagingSenderId: '1064312301382',
  appId: '1:1064312301382:web:1b93d79f7b1a12d0fe6747',
  measurementId: 'G-BVVXCEYMXW',
}

// Reuse the existing app across hot reloads and server/client module instances.
export const app = getApps().length ? getApp() : initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const googleProvider = new GoogleAuthProvider()

let analyticsPromise: Promise<Analytics | null> | null = null

// Analytics only works in the browser, so it is created lazily on the client.
export function getFirebaseAnalytics(): Promise<Analytics | null> {
  if (typeof window === 'undefined') return Promise.resolve(null)
  analyticsPromise ??= isSupported().then((ok) => (ok ? getAnalytics(app) : null))
  return analyticsPromise
}
