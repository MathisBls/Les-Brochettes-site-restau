import type { Variants, Transition } from 'framer-motion'

/* ── Spring presets ── */
export const springs = {
  gentle: { type: 'spring' as const, stiffness: 100, damping: 20, mass: 1 },
  slow: { type: 'spring' as const, stiffness: 60, damping: 25, mass: 1.5 },
  snappy: { type: 'spring' as const, stiffness: 300, damping: 25, mass: 0.8 },
} satisfies Record<string, Transition>

/* ── Fade in from bottom ── */
export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: springs.gentle,
  },
}

/* ── Fade in simple ── */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
}

/* ── Stagger container ── */
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
}

/* ── Stagger children item ── */
export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: springs.gentle,
  },
}

/* ── Menu item hover ── */
export const menuItemHover: Variants = {
  rest: {
    scale: 1,
    boxShadow: '0 2px 8px rgba(140, 80, 40, 0.08)',
  },
  hover: {
    scale: 1.02,
    boxShadow: '0 8px 32px rgba(140, 80, 40, 0.18)',
    transition: springs.snappy,
  },
}

/* ── Header scroll ── */
export const headerVariants: Variants = {
  top: {
    backgroundColor: 'rgba(245, 240, 232, 0)',
    backdropFilter: 'blur(0px)',
  },
  scrolled: {
    backgroundColor: 'rgba(245, 240, 232, 0.95)',
    backdropFilter: 'blur(12px)',
  },
}

/* ── Scale on hover (for buttons, cards) ── */
export const scaleOnHover: Variants = {
  rest: { scale: 1 },
  hover: { scale: 1.05, transition: springs.snappy },
  tap: { scale: 0.98 },
}
