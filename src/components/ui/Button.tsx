import Link from 'next/link'
import { type ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'phone'
type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonBaseProps {
  children: ReactNode
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
}

interface ButtonAsButton extends ButtonBaseProps {
  href?: undefined
  onClick?: () => void
  type?: 'button' | 'submit'
  ariaLabel?: string
}

interface ButtonAsLink extends ButtonBaseProps {
  href: string
  onClick?: undefined
  type?: undefined
  ariaLabel?: string
}

type ButtonProps = ButtonAsButton | ButtonAsLink

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-terracotta text-cream hover:bg-terracotta-dark active:bg-terracotta-dark/90 shadow-md hover:shadow-lg',
  secondary:
    'bg-cream-dark text-brown border border-sand-dark hover:bg-sand hover:border-terracotta/30',
  ghost:
    'text-terracotta hover:bg-terracotta/10 active:bg-terracotta/15',
  phone:
    'bg-olive text-cream hover:bg-olive-dark active:bg-olive-dark/90 shadow-md hover:shadow-lg',
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm gap-1.5',
  md: 'px-6 py-3 text-base gap-2',
  lg: 'px-8 py-4 text-lg gap-2.5',
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  href,
  ariaLabel,
  ...rest
}: ButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-250 cursor-pointer'

  const classes = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`

  if (href) {
    const isExternal = href.startsWith('http') || href.startsWith('tel:') || href.startsWith('mailto:')

    if (isExternal) {
      return (
        <a
          href={href}
          className={classes}
          aria-label={ariaLabel}
          {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {children}
        </a>
      )
    }

    return (
      <Link href={href} className={classes} aria-label={ariaLabel}>
        {children}
      </Link>
    )
  }

  return (
    <button className={classes} aria-label={ariaLabel} {...rest}>
      {children}
    </button>
  )
}
