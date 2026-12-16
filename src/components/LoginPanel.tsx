'use client'

import { useState } from 'react'
import { FirebaseError } from 'firebase/app'
import { useAuth } from './AuthProvider'

const buttonStyle: React.CSSProperties = {
  padding: '10px 18px',
  borderRadius: 10,
  border: '1px solid #3a3a3f',
  background: '#2c2c30',
  color: 'var(--text)',
  fontSize: 15,
  fontWeight: 500,
  cursor: 'pointer',
}

// Closing the popup is the user's choice, not an error worth showing.
const SILENT_ERRORS = new Set(['auth/popup-closed-by-user', 'auth/cancelled-popup-request'])

export default function LoginPanel() {
  const { user, loading, signInWithGoogle, signOut } = useAuth()
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  if (loading) return <div style={{ height: 42 }} aria-busy="true" />

  if (user) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        {user.photoURL && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={user.photoURL} alt="" width={32} height={32} style={{ borderRadius: '50%' }} referrerPolicy="no-referrer" />
        )}
        <span style={{ fontSize: 15 }}>{user.displayName ?? user.email}</span>
        <button type="button" style={buttonStyle} onClick={() => signOut()}>
          Sign out
        </button>
      </div>
    )
  }

  async function handleSignIn() {
    setError(null)
    setBusy(true)
    try {
      await signInWithGoogle()
    } catch (e) {
      if (!(e instanceof FirebaseError && SILENT_ERRORS.has(e.code))) {
        setError(e instanceof FirebaseError ? `Sign-in failed (${e.code})` : 'Sign-in failed')
      }
    } finally {
      setBusy(false)
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
      <button type="button" style={buttonStyle} onClick={handleSignIn} disabled={busy}>
        {busy ? 'Signing in…' : 'Sign in with Google'}
      </button>
      {error && <p style={{ margin: 0, fontSize: 13, color: '#ff8a80' }}>{error}</p>}
    </div>
  )
}
