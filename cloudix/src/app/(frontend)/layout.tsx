// app/(frontend)/layout.tsx
import React, { ReactNode } from 'react'
import './styles.css'
import './globals.css'
import { Header } from './_components/header'
import { Footer } from './_components/footer'

export const metadata = {
  description: 'Cloudix – Création de sites web, aide informatique et PC sur mesure à Lyon.',
  title: 'Cloudix – Solutions informatiques sur mesure',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body className="min-h-screen bg-slate-950 text-slate-50">
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  )
}
