import './globals.css'
import React from 'react'

export const metadata = {
  title: 'PrimeTrade Dashboard',
  description: 'Auth + Dashboard'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <div className="mx-auto max-w-5xl p-4">{children}</div>
      </body>
    </html>
  )
}

