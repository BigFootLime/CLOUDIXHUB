// app/(frontend)/_components/footer.tsx
import React from 'react'
import Link from 'next/link'

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} Cloudix – Tous droits réservés.</p>
        <div className="flex gap-4">
          <Link href="/mentions-legales" className="hover:text-slate-200">
            Mentions légales
          </Link>
          <Link href="/contact" className="hover:text-slate-200">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  )
}
