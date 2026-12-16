import type { Metadata } from 'next'
import './globals.css'
import FirebaseAnalytics from '@/components/FirebaseAnalytics'
import { AuthProvider } from '@/components/AuthProvider'

export const metadata: Metadata = {
  title: 'pitchstone',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>{children}</AuthProvider>
        <FirebaseAnalytics />
      </body>
    </html>
  )
}
