// app/layout.tsx
import type { Metadata } from 'next'
import { ClerkProvider } from '@clerk/nextjs'
import './globals.css'

export const metadata: Metadata = {
  title: 'VocaHub',
  description: 'Play, Create, & Share Games',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#09090b] text-zinc-50 min-h-screen">
        <ClerkProvider>
          
          {children}
        </ClerkProvider>
      </body>
    </html>
  )
}