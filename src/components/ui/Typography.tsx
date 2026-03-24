import { type ReactNode } from 'react'

interface TypographyProps {
  children: ReactNode
  className?: string
  id?: string
}

export function H1({ children, className = '', id }: TypographyProps) {
  return (
    <h1
      id={id}
      className={`font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.15] tracking-tight text-brown ${className}`}
    >
      {children}
    </h1>
  )
}

export function H2({ children, className = '', id }: TypographyProps) {
  return (
    <h2
      id={id}
      className={`font-display text-3xl md:text-4xl font-bold leading-[1.2] tracking-tight text-brown ${className}`}
    >
      {children}
    </h2>
  )
}

export function H3({ children, className = '', id }: TypographyProps) {
  return (
    <h3
      id={id}
      className={`font-display text-2xl md:text-3xl font-semibold leading-snug text-brown ${className}`}
    >
      {children}
    </h3>
  )
}

export function H4({ children, className = '', id }: TypographyProps) {
  return (
    <h4
      id={id}
      className={`font-display text-xl md:text-2xl font-semibold leading-snug text-brown ${className}`}
    >
      {children}
    </h4>
  )
}

export function Body({ children, className = '' }: TypographyProps) {
  return (
    <p className={`font-body text-base leading-relaxed text-brown-muted ${className}`}>
      {children}
    </p>
  )
}

export function Caption({ children, className = '' }: TypographyProps) {
  return (
    <span className={`font-body text-sm leading-normal text-brown-muted ${className}`}>
      {children}
    </span>
  )
}

export function Price({ children, className = '' }: TypographyProps) {
  return (
    <span
      className={`font-display text-lg font-medium tabular-nums whitespace-nowrap text-terracotta ${className}`}
    >
      {children}
    </span>
  )
}
