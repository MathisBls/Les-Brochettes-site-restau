interface BadgeProps {
  label: string
  variant?: 'default' | 'signature' | 'popular' | 'homemade'
  className?: string
}

const variantStyles = {
  default: 'bg-sand text-brown-muted',
  signature: 'bg-terracotta/15 text-terracotta-dark',
  popular: 'bg-olive/15 text-olive-dark',
  homemade: 'bg-copper/10 text-copper',
} as const

const tagToVariant: Record<string, keyof typeof variantStyles> = {
  signature: 'signature',
  'best-seller': 'popular',
  populaire: 'popular',
  'fait maison': 'homemade',
  'spécialité maison': 'signature',
  premium: 'signature',
  classique: 'default',
  généreux: 'popular',
}

export function Badge({ label, variant, className = '' }: BadgeProps) {
  const resolvedVariant = variant ?? tagToVariant[label.toLowerCase()] ?? 'default'

  return (
    <span
      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium tracking-wide capitalize ${variantStyles[resolvedVariant]} ${className}`}
    >
      {label}
    </span>
  )
}
