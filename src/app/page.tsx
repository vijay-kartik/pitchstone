import Logo from '@/components/Logo'
import LoginPanel from '@/components/LoginPanel'

export default function Home() {
  return (
    <main style={{ minHeight: '100dvh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
      <Logo size={96} />
      <h1 style={{ fontSize: 28, fontWeight: 600, margin: 0 }}>pitchstone</h1>
      <LoginPanel />
    </main>
  )
}
