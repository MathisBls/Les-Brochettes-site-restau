import { type ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  hover?: boolean
  padding?: 'sm' | 'md' | 'lg'
}

const paddingStyles = {
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
} as const

export function Card({ children, className = '', hover = false, padding = 'md' }: CardProps) {
  return (
    <div
      className={`
        rounded-xl bg-cream-light border border-sand/60
        shadow-[0_2px_8px_rgba(140,80,40,0.08)]
        ${hover ? 'transition-shadow duration-250 hover:shadow-[0_8px_32px_rgba(140,80,40,0.18)]' : ''}
        ${paddingStyles[padding]}
        ${className}
      `}
    >
      {children}
    </div>
  )
}
