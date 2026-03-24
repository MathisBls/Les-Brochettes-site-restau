'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { fadeIn, fadeInUp, staggerContainer, staggerItem } from '@/lib/animations'
import { getYearsSinceOpening } from '@/lib/data'

export function Hero() {
  const years = getYearsSinceOpening()

  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden">
      {/* Photo du restaurant en fond */}
      <Image
        src="/images/herobanner.png"
        alt="La terrasse d'Aux Brochettes, un soir dans le quartier Pernety"
        fill
        priority
        className="object-cover"
        sizes="100vw"
        quality={85}
      />

      {/* Overlay sombre pour lisibilité du texte */}
      <div className="absolute inset-0 bg-black/55" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/20 to-transparent" />

      <Container className="relative z-10 py-24">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-2xl"
        >
          {/* Decorative line */}
          <motion.div variants={fadeIn} className="mb-6 flex items-center gap-4">
            <div className="h-px w-12 bg-terracotta-light/60" />
            <p className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-terracotta-light">
              Couscous & Grillades depuis {years} ans
            </p>
          </motion.div>

          {/* Titre */}
          <motion.h1
            variants={fadeInUp}
            className="font-display text-5xl font-bold leading-[1.05] text-cream md:text-7xl lg:text-8xl"
          >
            Aux
            <br />
            <span className="italic">Brochettes</span>
          </motion.h1>

          {/* Sous-titre */}
          <motion.p
            variants={staggerItem}
            className="mt-8 max-w-md font-body text-base leading-relaxed text-cream/75 md:text-lg"
          >
            Une adresse de quartier qu&apos;on se refile entre connaisseurs.
            Semoule roulée à la main, viandes grillées minute,
            et un patron qui vous accueille comme à la maison.
          </motion.p>

          {/* Adresse */}
          <motion.p
            variants={staggerItem}
            className="mt-3 flex items-center gap-2 font-body text-sm text-cream/45"
          >
            <MapPinSmall />
            82 Rue du Moulin Vert, Paris 14e — Métro Pernety
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={staggerItem}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Button href="/carte" variant="primary" size="lg">
              Découvrir la Carte
            </Button>
            <Button
              href="tel:+33145421344"
              variant="phone"
              size="lg"
              ariaLabel="Appeler Aux Brochettes au 01 45 42 13 44"
            >
              <PhoneIcon />
              Nous Appeler
            </Button>
          </motion.div>

          {/* Rating */}
          <motion.div
            variants={fadeIn}
            className="mt-10 flex items-center gap-4"
          >
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <StarIcon key={i} filled={i < 5} />
              ))}
            </div>
            <div className="h-4 w-px bg-cream/20" />
            <span className="text-sm text-cream/50">
              4.7/5 sur Google — 100+ avis
            </span>
          </motion.div>
        </motion.div>
      </Container>

      {/* Bottom edge — clean geometric cut */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="block w-full h-[40px] md:h-[60px]">
          <path d="M0 60H1440V20L720 0L0 20V60Z" fill="#F5F0E8" />
        </svg>
      </div>
    </section>
  )
}

function MapPinSmall() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0" aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  )
}

function StarIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill={filled ? '#C4724E' : 'none'}
      stroke="#C4724E"
      strokeWidth="2"
      aria-hidden="true"
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  )
}
