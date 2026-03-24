'use client'

import { motion } from 'framer-motion'
import { type ReactNode } from 'react'
import { staggerContainer, staggerItem } from '@/lib/animations'

interface StaggerListProps {
  children: ReactNode
  className?: string
}

export function StaggerList({ children, className = '' }: StaggerListProps) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

interface StaggerItemProps {
  children: ReactNode
  className?: string
}

export function StaggerItem({ children, className = '' }: StaggerItemProps) {
  return (
    <motion.div variants={staggerItem} className={className}>
      {children}
    </motion.div>
  )
}
