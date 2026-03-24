'use client'

import { useState, useEffect } from 'react'
import { isCurrentlyOpen } from '@/lib/data'

interface OpenClosedBadgeProps {
  className?: string
}

export function OpenClosedBadge({ className = '' }: OpenClosedBadgeProps) {
  const [open, setOpen] = useState<boolean | null>(null)

  useEffect(() => {
    setOpen(isCurrentlyOpen())

    const interval = setInterval(() => {
      setOpen(isCurrentlyOpen())
    }, 60_000)

    return () => clearInterval(interval)
  }, [])

  if (open === null) return null

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium ${
        open
          ? 'bg-olive/15 text-olive-dark'
          : 'bg-harissa/10 text-harissa'
      } ${className}`}
    >
      <span
        className={`h-2 w-2 rounded-full ${open ? 'bg-olive animate-pulse' : 'bg-harissa'}`}
        aria-hidden="true"
      />
      {open ? 'Ouvert' : 'Fermé'}
    </span>
  )
}
