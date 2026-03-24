'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { AnimatedHeader } from '@/components/motion/AnimatedHeader'

const navigation = [
  { name: 'Accueil', href: '/' },
  { name: 'La Carte', href: '/carte' },
  { name: 'Notre Histoire', href: '/histoire' },
  { name: 'Contact', href: '/contact' },
]

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()

  return (
    <AnimatedHeader>
      <nav className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-4 md:px-8" aria-label="Navigation principale">
        {/* Logo / Nom */}
        <Link href="/" className="font-display text-xl font-bold text-brown md:text-2xl">
          Aux Brochettes
        </Link>

        {/* Navigation desktop */}
        <ul className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`font-body text-sm font-medium transition-colors duration-200 ${
                  pathname === item.href
                    ? 'text-terracotta'
                    : 'text-brown-muted hover:text-terracotta'
                }`}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA Téléphone — toujours visible */}
        <a
          href="tel:+33145421344"
          className="hidden items-center gap-2 rounded-lg bg-olive px-4 py-2.5 text-sm font-semibold text-cream shadow-md transition-all hover:bg-olive-dark hover:shadow-lg sm:inline-flex"
          aria-label="Appeler Aux Brochettes au 01 45 42 13 44"
        >
          <PhoneIcon />
          <span className="hidden lg:inline">01 45 42 13 44</span>
          <span className="lg:hidden">Appeler</span>
        </a>

        {/* Burger mobile */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="relative z-50 flex h-10 w-10 items-center justify-center rounded-lg text-brown hover:bg-sand md:hidden"
          aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={mobileOpen}
        >
          <div className="flex w-5 flex-col gap-1.5">
            <span
              className={`block h-0.5 w-full rounded bg-current transition-transform duration-300 ${
                mobileOpen ? 'translate-y-[4px] rotate-45' : ''
              }`}
            />
            <span
              className={`block h-0.5 w-full rounded bg-current transition-opacity duration-300 ${
                mobileOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block h-0.5 w-full rounded bg-current transition-transform duration-300 ${
                mobileOpen ? '-translate-y-[4px] -rotate-45' : ''
              }`}
            />
          </div>
        </button>
      </nav>

      {/* Menu mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 border-b border-sand-dark bg-cream/98 backdrop-blur-lg md:hidden"
          >
            <ul className="flex flex-col gap-1 px-6 py-4">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-lg px-4 py-3 text-base font-medium transition-colors ${
                      pathname === item.href
                        ? 'bg-terracotta/10 text-terracotta'
                        : 'text-brown-muted hover:bg-sand hover:text-brown'
                    }`}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
              <li className="mt-2">
                <a
                  href="tel:+33145421344"
                  className="flex items-center justify-center gap-2 rounded-lg bg-olive px-4 py-3 text-base font-semibold text-cream"
                  aria-label="Appeler Aux Brochettes au 01 45 42 13 44"
                >
                  <PhoneIcon />
                  01 45 42 13 44
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </AnimatedHeader>
  )
}

function PhoneIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  )
}
