import type { Metadata } from 'next'
import './globals.css'
import FirebaseAnalytics from '@/components/FirebaseAnalytics'

export const metadata: Metadata = {
  title: 'pitchstone',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <FirebaseAnalytics />
      </body>
    </html>
  )
}
