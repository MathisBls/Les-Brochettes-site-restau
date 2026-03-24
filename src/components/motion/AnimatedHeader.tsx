'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { type ReactNode } from 'react'

interface AnimatedHeaderProps {
  children: ReactNode
  className?: string
}

export function AnimatedHeader({ children, className = '' }: AnimatedHeaderProps) {
  const { scrollY } = useScroll()
  const backgroundColor = useTransform(
    scrollY,
    [0, 100],
    ['rgba(245, 240, 232, 0)', 'rgba(245, 240, 232, 0.97)']
  )
  const backdropBlur = useTransform(
    scrollY,
    [0, 100],
    ['blur(0px)', 'blur(12px)']
  )
  const borderOpacity = useTransform(scrollY, [0, 100], [0, 1])
  const shadow = useTransform(
    scrollY,
    [0, 100],
    ['0 0 0 rgba(140,80,40,0)', '0 2px 8px rgba(140,80,40,0.08)']
  )

  return (
    <motion.header
      style={{
        backgroundColor,
        backdropFilter: backdropBlur,
        WebkitBackdropFilter: backdropBlur,
        boxShadow: shadow,
      }}
      className={`fixed top-0 left-0 right-0 z-50 ${className}`}
    >
      <motion.div
        style={{ opacity: borderOpacity }}
        className="absolute bottom-0 left-0 right-0 h-px bg-sand-dark"
      />
      {children}
    </motion.header>
  )
}
