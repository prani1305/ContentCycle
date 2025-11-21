// app/layout.tsx
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'ContentCycle - Turn Long Content into Weeks of Social Media',
  description: 'AI-powered content repurposing engine that extracts multiple themes and generates platform-optimized content.',
  icons: {
    icon: '/favicon.png', // or '/logo.png'
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}