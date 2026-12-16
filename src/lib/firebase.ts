import { getApp, getApps, initializeApp } from 'firebase/app'
import { getAnalytics, isSupported, type Analytics } from 'firebase/analytics'
import { getAuth, GoogleAuthProvider } from 'firebase/auth'

// Values come from NEXT_PUBLIC_FIREBASE_* env vars (.env.local locally, Vercel project settings in
// production). Next.js inlines them into the browser bundle at build time, so each must be read as
// a literal `process.env.NEXT_PUBLIC_...` expression. They still reach the browser: Firebase web
// config is public by design, and access is controlled by Security Rules and API key restrictions.
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
}

const missing = Object.entries(firebaseConfig)
  .filter(([, v]) => !v)
  .map(([k]) => k)
if (missing.length) {
  throw new Error(`Missing Firebase config: ${missing.join(', ')}. Set the NEXT_PUBLIC_FIREBASE_* env vars.`)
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
