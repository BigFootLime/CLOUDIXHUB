// app/(frontend)/_components/header.tsx
'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'

const navItems = [
  { href: '/', label: 'Accueil' },
  { href: '/services', label: 'Services' },
  { href: '/services/sites-web', label: 'Sites web' },
  { href: '/services/pc-sur-mesure', label: 'PC sur mesure' },
  { href: '/services/aide-informatique', label: 'Aide informatique' },
  { href: '/a-propos', label: 'À propos' },
  { href: '/contact', label: 'Contact' },
]

export function Header() {
  const pathname = usePathname()

  return (
    <header className="border-b border-slate-800 bg-slate-950/70 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          {/* Tu mettras ton logo Cloudix ici */}
          <span className="text-lg font-semibold tracking-tight">
            Cloudix
          </span>
        </Link>

        <nav className="hidden gap-4 text-sm md:flex">
          {navItems.map((item) => {
            const active =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href)

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3 py-1 transition ${
                  active
                    ? 'bg-slate-800 text-white'
                    : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        {/* Tu peux plus tard mettre ici un bouton shadcn/ui "Demander un devis" */}
      </div>
    </header>
  )
}
